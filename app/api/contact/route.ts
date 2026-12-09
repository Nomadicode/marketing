import { NextResponse } from 'next/server';
import {
  parseContactMessage,
  resolveContactNotificationConfig,
  sendContactNotification,
} from '@/app/services/contact.service';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = parseContactMessage(body);
  if (!parsed.ok)
    return NextResponse.json({ error: parsed.error }, { status: 400 });

  const config = resolveContactNotificationConfig(process.env);
  if (!config) {
    console.error('Contact form is missing its Brevo configuration');
    return NextResponse.json(
      { error: 'Contact service is not configured' },
      { status: 503 },
    );
  }

  const sent = await sendContactNotification(parsed.contact, config);
  if (!sent)
    return NextResponse.json(
      { error: 'Contact service unavailable' },
      { status: 502 },
    );

  return NextResponse.json({ ok: true }, { status: 201 });
}
