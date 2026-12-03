import { NextResponse } from 'next/server';
import { sql, isDatabaseConfigured, getAllLocalSessions, deleteLocalSession } from '@/lib/db';

export async function GET() {
  try {
    if (isDatabaseConfigured() && sql) {
      const sessions = await sql`
        SELECT id, team_name, team_members, started_at, completed_at, total_time_seconds, status, created_at
        FROM sessions
        ORDER BY created_at DESC
      `;

      return NextResponse.json({ sessions });
    } else {
      // Local development
      const sessions = getAllLocalSessions();
      return NextResponse.json({ sessions });
    }
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sessions' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('id');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    if (isDatabaseConfigured() && sql) {
      await sql`
        DELETE FROM sessions WHERE id = ${sessionId}
      `;

      return NextResponse.json({ success: true, deleted: sessionId });
    } else {
      // Local development
      const deleted = deleteLocalSession(sessionId);
      if (!deleted) {
        return NextResponse.json(
          { error: 'Session not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, deleted: sessionId });
    }
  } catch (error) {
    console.error('Error deleting session:', error);
    return NextResponse.json(
      { error: 'Failed to delete session' },
      { status: 500 }
    );
  }
}
