export type ContactMessage = {
  name: string;
  business: string | null;
  email: string;
  message: string;
};

export type ContactParseResult =
  | { ok: true; contact: ContactMessage }
  | { ok: false; error: 'Invalid form submission' | 'Invalid email address' };

export type ContactNotificationConfig = {
  apiKey: string;
  from: string;
  fromName: string;
  to: string;
};

const requiredFields = ['name', 'email', 'message'] as const;

function isBoundedText(value: unknown, max: number): value is string {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    value.trim().length <= max
  );
}

export function parseContactMessage(body: unknown): ContactParseResult {
  if (!body || typeof body !== 'object')
    return { ok: false, error: 'Invalid form submission' };
  const fields = body as Record<string, unknown>;
  const requiredValid = requiredFields.every((key) =>
    isBoundedText(fields[key], 4000),
  );
  const businessValid =
    fields.business === undefined ||
    (typeof fields.business === 'string' && fields.business.length <= 200);
  if (!requiredValid || !businessValid)
    return { ok: false, error: 'Invalid form submission' };

  const email = (fields.email as string).trim();
  if (!/^\S+@\S+\.\S+$/.test(email))
    return { ok: false, error: 'Invalid email address' };

  const business =
    typeof fields.business === 'string' ? fields.business.trim() : '';
  return {
    ok: true,
    contact: {
      name: (fields.name as string).trim(),
      business: business.length > 0 ? business : null,
      email,
      message: (fields.message as string).trim(),
    },
  };
}

export function resolveContactNotificationConfig(
  env: Record<string, string | undefined>,
): ContactNotificationConfig | null {
  const apiKey = env.BREVO_API_KEY;
  const from = env.BREVO_FROM_EMAIL;
  const to = env.CONTACT_NOTIFICATION_EMAIL;
  if (!apiKey || !from || !to) return null;
  return { apiKey, from, fromName: env.BREVO_FROM_NAME || 'Nomadicode', to };
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
      })[character] ?? character,
  );
}

export function buildNotificationEmail(
  contact: ContactMessage,
  config: ContactNotificationConfig,
) {
  const businessText = contact.business
    ? `\nBusiness: ${contact.business}`
    : '';
  const businessHtml = contact.business
    ? `<strong>Business:</strong> ${escapeHtml(contact.business)}<br>`
    : '';
  return {
    sender: { email: config.from, name: config.fromName },
    to: [{ email: config.to }],
    // Replying to the notification answers the person who wrote in.
    replyTo: { email: contact.email, name: contact.name },
    subject: `New contact message: ${contact.name}`,
    textContent: `New contact form submission\n\nName: ${contact.name}${businessText}\nEmail: ${contact.email}\n\nMessage:\n${contact.message}`,
    htmlContent: `<h1>New contact form submission</h1><p><strong>Name:</strong> ${escapeHtml(contact.name)}<br>${businessHtml}<strong>Email:</strong> ${escapeHtml(contact.email)}</p><p>${escapeHtml(contact.message).replace(/\n/g, '<br>')}</p>`,
    tags: ['contact-notification'],
  };
}

// The email is the only record of a submission, so the caller must report a
// failure to the visitor rather than claim the message was received.
export async function sendContactNotification(
  contact: ContactMessage,
  config: ContactNotificationConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  const response = await fetchImpl('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'api-key': config.apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildNotificationEmail(contact, config)),
  }).catch(() => null);
  if (response?.ok) return true;
  console.error(
    `Contact notification delivery failed: ${response ? `Brevo responded ${response.status}` : 'network error'}`,
  );
  return false;
}
