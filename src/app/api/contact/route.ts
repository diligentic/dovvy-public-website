import { NextResponse } from 'next/server';
import {
  CONTACT_EMAIL_PATTERN,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_TOPICS,
} from '@/constants/contact';
const requests = new Map<
  string,
  {
    count: number;
    until: number;
  }
>();
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const requestURL = new URL(request.url);
  const expectedOrigin = `${requestURL.protocol}//${request.headers.get('host') || requestURL.host}`;
  if (origin && origin !== expectedOrigin)
    return NextResponse.json(
      {
        message: 'Please submit the form from this website.',
      },
      {
        status: 403,
      },
    );
  if (Number(request.headers.get('content-length') || 0) > 12000)
    return NextResponse.json(
      {
        message: 'Your message is too long.',
      },
      {
        status: 413,
      },
    );
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const now = Date.now();
  for (const [key, value] of requests)
    if (value.until < now) requests.delete(key);
  const recent = requests.get(ip);
  if (recent && recent.count >= 5)
    return NextResponse.json(
      {
        message: 'Too many enquiries. Please try again in 15 minutes.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': '900',
        },
      },
    );
  let parsed: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 12000) throw new Error('size');
    parsed = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      {
        message: 'Please check the form and try again.',
      },
      {
        status: 400,
      },
    );
  }
  if (!parsed || typeof parsed !== 'object')
    return NextResponse.json(
      {
        message: 'Invalid form.',
      },
      {
        status: 400,
      },
    );
  const data = parsed as Record<string, unknown>;
  if (data.website)
    return NextResponse.json(
      {
        message: 'Unable to submit this enquiry.',
      },
      {
        status: 400,
      },
    );
  if (
    typeof data.name !== 'string' ||
    !data.name.trim() ||
    data.name.length > 100 ||
    typeof data.email !== 'string' ||
    data.email.length > 254 ||
    !CONTACT_EMAIL_PATTERN.test(data.email) ||
    typeof data.topic !== 'string' ||
    !CONTACT_TOPICS.includes(data.topic) ||
    typeof data.message !== 'string' ||
    data.message.trim().length < 10 ||
    data.consent !== 'on'
  )
    return NextResponse.json(
      {
        message:
          'Please complete all fields with a valid email, a message of at least 10 characters, and the privacy acknowledgement.',
      },
      {
        status: 400,
      },
    );
  if (data.message.length > CONTACT_MESSAGE_MAX_LENGTH)
    return NextResponse.json(
      {
        message: `Your message must be ${CONTACT_MESSAGE_MAX_LENGTH} characters or fewer.`,
      },
      { status: 400 },
    );
  requests.set(ip, {
    count: (recent?.count || 0) + 1,
    until: recent?.until || now + 900000,
  });
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  if (!apiKey || !senderEmail)
    return NextResponse.json(
      {
        message: 'Your message was not sent. Please email support@dovvy.ca.',
      },
      {
        status: 503,
      },
    );
  try {
    const name = data.name.trim();
    const email = data.email.trim();
    const message = data.message.trim();
    const esc = (v: string) =>
      v
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const result = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: {
          name: process.env.BREVO_SENDER_NAME || 'Dovvy',
          email: senderEmail,
        },
        to: [{ email: 'support@dovvy.ca' }],
        replyTo: { email, name },
        subject: `[Dovvy contact] ${data.topic} - ${name}`.replace(
          /[\r\n]+/g,
          ' ',
        ),
        textContent: `Name: ${name}\nEmail: ${email}\nTopic: ${data.topic}\nPrivacy acknowledged: yes\n\nMessage:\n${message}`,
        htmlContent: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Topic:</b> ${esc(String(data.topic))}<br><b>Privacy acknowledged:</b> yes</p><p><b>Message:</b></p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) throw new Error('Delivery failed');
    return NextResponse.json({
      message:
        'Your enquiry has been submitted. Thank you for getting in touch.',
    });
  } catch {
    return NextResponse.json(
      {
        message: 'Your enquiry could not be delivered. Please try again later.',
      },
      {
        status: 502,
      },
    );
  }
}
