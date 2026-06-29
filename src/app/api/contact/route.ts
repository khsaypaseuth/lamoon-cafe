import { NextResponse } from 'next/server';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { deliver } from '@/lib/notify';

const MAX = 2000; // max length per field

function clean(v: unknown, max = MAX): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/**
 * Contact form endpoint.
 * Validates input, rate-limits per IP, rejects bots via a honeypot, then
 * delivers via the channel configured in src/lib/notify.ts (env vars).
 */
export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`, { limit: 5, windowMs: 60_000 });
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

  // Honeypot: bots fill hidden fields; humans never see them.
  if (clean(body.company)) {
    return NextResponse.json({ ok: true }); // silently accept & drop
  }

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const message = clean(body.message);

  if (!name || !phone || !message) {
    return NextResponse.json(
      { ok: false, error: 'Missing required fields' },
      { status: 400 }
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 });
  }

  await deliver('contact', { name, phone, email, message });
  return NextResponse.json({ ok: true });
}
