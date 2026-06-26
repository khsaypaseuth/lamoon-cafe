import { NextResponse } from 'next/server';

/**
 * Reservation form endpoint (stub).
 * TODO: connect to email / booking system / Telegram notification.
 * For now it validates input and logs the reservation server-side.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, branch, date, time, guests } = body ?? {};

    if (!fullName || !phone || !branch || !date || !time || !guests) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // TODO: forward this reservation to the branch / booking system.
    console.log('[reservation] new booking:', body);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
}
