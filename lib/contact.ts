import { createHash } from 'node:crypto';

const inbox = 'hello@seniorlivingplus.com';
const limit = 24_000;
// Best-effort per-instance throttling; Vercel firewall rules can add global limits.
const attempts = new Map<string, { count: number; expires: number }>();
type Message = { from: { name: string; address: string }; to: string; replyTo: { name: string; address: string }; subject: string; text: string };
const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function handleContact(request: Request, send: (message: Message) => Promise<void>) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, 'Please send your message from our website.');
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return reply(415, 'Please use the contact form.');
  if (Number(request.headers.get('content-length')) > limit) return reply(413, 'Your message is too long.');

  let data: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400, 'Please complete all required fields.');
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel(); return reply(413, 'Your message is too long.'); }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400, 'Please complete all required fields.');
  } catch { return reply(400, 'Please complete all required fields.'); }
  if (typeof data.website === 'string' && data.website.trim()) return reply(200);

  const fields = ['name', 'community', 'email', 'message'] as const;
  if (fields.some(key => typeof data[key] !== 'string')) return reply(400, 'Please complete all required fields.');
  const [name, community, email, message] = fields.map(key => (data[key] as string).trim());
  if (!name || name.length > 120 || !community || community.length > 180 || !message || message.length > 5000 || email.length > 254 ||
      /[\r\n\x00-\x1f\x7f]/.test(name + community + email) || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(email)) {
    return reply(400, 'Please check your name, community, email and message (up to 5,000 characters).');
  }
  const now = Date.now();
  for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const key = createHash('sha256').update(ip).digest('hex');
  const bucket = attempts.get(key) || { count: 0, expires: now + 10 * 60_000 };
  if (bucket.count >= 5 || attempts.size >= 10_000) return reply(429, 'Please wait a few minutes before sending another message, or email us directly.');
  bucket.count += 1;
  attempts.set(key, bucket);
  try {
    await send({
      from: { name: 'Senior Living Plus website', address: inbox }, to: inbox,
      replyTo: { name, address: email }, subject: `Website inquiry: ${community}`,
      text: `New website inquiry\n\nName: ${name}\nCommunity: ${community}\nEmail: ${email}\n\n${message}\n\nSent from the Senior Living Plus contact form.`,
    });
    return reply(200);
  } catch {
    // Never log form contents, SMTP credentials, or raw provider errors.
    return reply(503, 'Your message could not be sent. Please try again or email hello@seniorlivingplus.com directly.');
  }
}
