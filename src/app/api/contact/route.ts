import { NextResponse } from 'next/server';

/**
 * Contact form endpoint (stub).
 * TODO: connect to email (Resend/Nodemailer), Google Sheets, or Telegram.
 * For now it validates input and logs the submission server-side.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, message } = body ?? {};

    if (!name || !phone || !message) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // TODO: forward this submission to your inbox / CRM.
    console.log('[contact] new message:', body);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
}
