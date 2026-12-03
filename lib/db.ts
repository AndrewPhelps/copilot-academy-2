import { neon, NeonQueryFunction } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

// Check if database is configured
const isDatabaseConfigured = () => {
  return !!(process.env.DATABASE_URL || process.env.POSTGRES_URL);
};

// Get database URL from environment variable
const getDatabaseUrl = () => {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    return null;
  }
  return url;
};

// Create SQL query function (or null if not configured)
let sql: NeonQueryFunction<false, false> | null = null;
const dbUrl = getDatabaseUrl();
if (dbUrl) {
  sql = neon(dbUrl);
}

export { sql, isDatabaseConfigured };

// In-memory storage for local development
interface Session {
  id: string;
  team_name: string;
  team_members: string;
  started_at: Date;
  completed_at?: Date;
  total_time_seconds?: number;
  status: string;
}

const inMemorySessions: Map<string, Session> = new Map();

export function createLocalSession(team_name: string, team_members: string): Session {
  const id = `local_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  const session: Session = {
    id,
    team_name,
    team_members,
    started_at: new Date(),
    status: 'in_progress'
  };
  inMemorySessions.set(id, session);
  return session;
}

export function getLocalSession(id: string): Session | undefined {
  return inMemorySessions.get(id);
}

export function completeLocalSession(id: string): Session | undefined {
  const session = inMemorySessions.get(id);
  if (session) {
    session.completed_at = new Date();
    session.total_time_seconds = Math.floor(
      (session.completed_at.getTime() - session.started_at.getTime()) / 1000
    );
    session.status = 'completed';
    return session;
  }
  return undefined;
}

export function getAllLocalSessions(): Session[] {
  return Array.from(inMemorySessions.values());
}

export function deleteLocalSession(id: string): boolean {
  return inMemorySessions.delete(id);
}

// Database initialization function
export async function initDatabase() {
  if (!sql) {
    console.log('Database not configured - skipping initialization');
    return false;
  }

  try {
    // Create sessions table
    await sql`
      CREATE TABLE IF NOT EXISTS sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        team_name TEXT NOT NULL,
        team_members TEXT NOT NULL,
        started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        completed_at TIMESTAMPTZ,
        total_time_seconds INTEGER,
        status TEXT DEFAULT 'in_progress',
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    // Create email recipients table
    await sql`
      CREATE TABLE IF NOT EXISTS email_recipients (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    // Create admin users table
    await sql`
      CREATE TABLE IF NOT EXISTS admin_users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    // Insert default email recipient
    await sql`
      INSERT INTO email_recipients (email, is_active)
      VALUES ('support@incentivepilot.com', true)
      ON CONFLICT (email) DO NOTHING
    `;

    // Create default admin user (from environment variables)
    const defaultUsername = process.env.DEFAULT_ADMIN_USERNAME || 'admin';
    const defaultPassword = process.env.DEFAULT_ADMIN_PASSWORD || 'admin123';
    const passwordHash = await bcrypt.hash(defaultPassword, 10);

    await sql`
      INSERT INTO admin_users (username, password_hash)
      VALUES (${defaultUsername}, ${passwordHash})
      ON CONFLICT (username) DO UPDATE SET password_hash = ${passwordHash}
    `;

    console.log('Database initialized successfully');
    console.log(`Default admin user: ${defaultUsername}`);
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}
