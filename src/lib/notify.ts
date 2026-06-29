/**
 * Delivery for form submissions.
 *
 * Configure ONE (or more) of these via environment variables and submissions
 * will be delivered there. If none are set, the submission is accepted but only
 * a redacted, non-PII line is logged (so nothing sensitive lands in host logs).
 *
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  → sends a Telegram message
 *   CONTACT_WEBHOOK_URL                     → POSTs the JSON payload (Slack/Make/Zapier/etc.)
 *
 * On Replit, add these under "Secrets". See README for details.
 */
export async function deliver(
  kind: 'contact' | 'reservation',
  payload: Record<string, unknown>
): Promise<{ delivered: boolean }> {
  const tasks: Promise<unknown>[] = [];

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (botToken && chatId) {
    const lines = [
      `🍃 New ${kind} — Lamoon 1950`,
      ...Object.entries(payload).map(([k, v]) => `• ${k}: ${v}`),
    ].join('\n');
    tasks.push(
      fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: lines }),
      })
    );
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    tasks.push(
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, ...payload }),
      })
    );
  }

  if (tasks.length === 0) {
    // No delivery channel configured — accept but do not log PII.
    console.log(`[${kind}] submission received (no delivery channel configured)`);
    return { delivered: false };
  }

  try {
    await Promise.all(tasks);
    console.log(`[${kind}] submission delivered`);
    return { delivered: true };
  } catch (err) {
    console.error(`[${kind}] delivery failed:`, err);
    return { delivered: false };
  }
}
