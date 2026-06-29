import { NextResponse } from 'next/server';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { deliver } from '@/lib/notify';

const MAX = 1000;

function clean(v: unknown, max = MAX): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/**
 * Reservation form endpoint.
 * Validates input, rate-limits per IP, rejects bots via a honeypot, then
 * delivers via the channel configured in src/lib/notify.ts (env vars).
 */
export async function POST(request: Request) {
  const limit = rateLimit(`reservation:${clientIp(request)}`, { limit: 5, windowMs: 60_000 });
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot
  if (clean(body.company)) {
    return NextResponse.json({ ok: true });
  }

  const fullName = clean(body.fullName, 120);
  const phone = clean(body.phone, 40);
  const branch = clean(body.branch, 160);
  const date = clean(body.date, 40);
  const time = clean(body.time, 40);
  const guests = clean(body.guests, 10);
  const requestText = clean(body.request);

  if (!fullName || !phone || !branch || !date || !time || !guests) {
    return NextResponse.json(
      { ok: false, error: 'Missing required fields' },
      { status: 400 }
    );
  }

  await deliver('reservation', {
    fullName,
    phone,
    branch,
    date,
    time,
    guests,
    request: requestText,
  });
  return NextResponse.json({ ok: true });
}
