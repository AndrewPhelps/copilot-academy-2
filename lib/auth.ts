import bcrypt from 'bcryptjs';
import { sql, isDatabaseConfigured } from './db';

// In-memory admin storage for local development
const localAdmins: Map<string, string> = new Map([
  ['admin', '$2a$10$rOvHPKCGLqxSHV7.1MZM8.AYqZyLqfQrqS8kPzgNVdqVPO8.qPUvS'] // "admin123"
]);

export async function verifyAdmin(username: string, password: string): Promise<boolean> {
  if (isDatabaseConfigured() && sql) {
    try {
      const users = await sql`
        SELECT password_hash FROM admin_users WHERE username = ${username}
      `;

      if (users.length === 0) {
        return false;
      }

      return bcrypt.compare(password, users[0].password_hash);
    } catch (error) {
      console.error('Error verifying admin:', error);
      return false;
    }
  } else {
    // Local development fallback
    const storedHash = localAdmins.get(username);
    if (!storedHash) {
      return false;
    }
    return bcrypt.compare(password, storedHash);
  }
}

// Generate a simple session token
export function generateToken(): string {
  return `token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}
