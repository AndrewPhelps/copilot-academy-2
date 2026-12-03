import { NextResponse } from 'next/server';
import { sql, isDatabaseConfigured } from '@/lib/db';

// In-memory email storage for local development
const localEmails: Map<string, { email: string; is_active: boolean }> = new Map([
  ['default', { email: 'support@incentivepilot.com', is_active: true }]
]);

export async function GET() {
  try {
    if (isDatabaseConfigured() && sql) {
      const emails = await sql`
        SELECT id, email, is_active, created_at
        FROM email_recipients
        ORDER BY created_at DESC
      `;

      return NextResponse.json({ emails });
    } else {
      // Local development
      const emails = Array.from(localEmails.entries()).map(([id, data]) => ({
        id,
        ...data
      }));
      return NextResponse.json({ emails });
    }
  } catch (error) {
    console.error('Error fetching emails:', error);
    return NextResponse.json(
      { error: 'Failed to fetch emails' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    if (isDatabaseConfigured() && sql) {
      const result = await sql`
        INSERT INTO email_recipients (email, is_active)
        VALUES (${email}, true)
        ON CONFLICT (email) DO UPDATE SET is_active = true
        RETURNING id, email, is_active
      `;

      return NextResponse.json({ success: true, email: result[0] });
    } else {
      // Local development
      const id = `email_${Date.now()}`;
      localEmails.set(id, { email, is_active: true });
      return NextResponse.json({ success: true, email: { id, email, is_active: true } });
    }
  } catch (error) {
    console.error('Error adding email:', error);
    return NextResponse.json(
      { error: 'Failed to add email' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const emailId = searchParams.get('id');

    if (!emailId) {
      return NextResponse.json(
        { error: 'Email ID is required' },
        { status: 400 }
      );
    }

    if (isDatabaseConfigured() && sql) {
      await sql`
        DELETE FROM email_recipients WHERE id = ${emailId}
      `;

      return NextResponse.json({ success: true, deleted: emailId });
    } else {
      // Local development
      const deleted = localEmails.delete(emailId);
      if (!deleted) {
        return NextResponse.json(
          { error: 'Email not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, deleted: emailId });
    }
  } catch (error) {
    console.error('Error deleting email:', error);
    return NextResponse.json(
      { error: 'Failed to delete email' },
      { status: 500 }
    );
  }
}
