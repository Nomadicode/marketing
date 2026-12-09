import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNotificationEmail,
  parseContactMessage,
  resolveContactNotificationConfig,
  sendContactNotification,
} from '../app/services/contact.service.ts';

const config = {
  apiKey: 'key',
  from: 'site@example.com',
  fromName: 'Nomadicode',
  to: 'inbox@example.com',
};

const contact = {
  name: 'Ana',
  business: null,
  email: 'ana@example.com',
  message: 'Hello',
};

test('valid submissions are trimmed and an empty business becomes null', () => {
  assert.deepEqual(
    parseContactMessage({
      name: ' Ana ',
      email: ' ana@example.com ',
      message: ' Hello ',
      business: '  ',
    }),
    { ok: true, contact },
  );
});

test('invalid submissions are rejected', () => {
  const invalidForm = { ok: false, error: 'Invalid form submission' };
  assert.deepEqual(parseContactMessage(null), invalidForm);
  assert.deepEqual(
    parseContactMessage({ name: 'Ana', email: 'a@b.co', message: '  ' }),
    invalidForm,
  );
  assert.deepEqual(
    parseContactMessage({
      name: 'Ana',
      email: 'a@b.co',
      message: 'x'.repeat(4001),
    }),
    invalidForm,
  );
  assert.deepEqual(
    parseContactMessage({
      name: 'Ana',
      email: 'a@b.co',
      message: 'Hi',
      business: 'x'.repeat(201),
    }),
    invalidForm,
  );
  assert.deepEqual(
    parseContactMessage({ name: 'Ana', email: 'not-an-email', message: 'Hi' }),
    { ok: false, error: 'Invalid email address' },
  );
});

test('notification config requires key, sender, and recipient', () => {
  assert.equal(resolveContactNotificationConfig({}), null);
  assert.equal(
    resolveContactNotificationConfig({
      BREVO_API_KEY: 'key',
      BREVO_FROM_EMAIL: 'site@example.com',
    }),
    null,
  );
  assert.deepEqual(
    resolveContactNotificationConfig({
      BREVO_API_KEY: 'key',
      BREVO_FROM_EMAIL: 'site@example.com',
      CONTACT_NOTIFICATION_EMAIL: 'inbox@example.com',
      BREVO_FROM_NAME: '',
    }),
    config,
  );
});

test('notification email escapes HTML and replies to the sender', () => {
  const email = buildNotificationEmail(
    { ...contact, business: '<Acme>', message: 'a & b\nnext' },
    config,
  );
  assert.deepEqual(email.replyTo, { email: 'ana@example.com', name: 'Ana' });
  assert.match(email.htmlContent, /&lt;Acme&gt;/);
  assert.match(email.htmlContent, /a &amp; b<br>next/);
  assert.match(email.textContent, /Business: <Acme>/);
});

test('sending posts to Brevo and reports success', async () => {
  let request;
  const fetchImpl = async (url, init) => {
    request = { url, init };
    return new Response('{}', { status: 201 });
  };
  assert.equal(await sendContactNotification(contact, config, fetchImpl), true);
  assert.equal(request.url, 'https://api.brevo.com/v3/smtp/email');
  assert.equal(request.init.headers['api-key'], 'key');
  assert.equal(JSON.parse(request.init.body).to[0].email, 'inbox@example.com');
});

test('sending reports failure on an error response or network error', async (t) => {
  t.mock.method(console, 'error', () => {});
  const rejected = async () => new Response('{}', { status: 401 });
  const offline = async () => {
    throw new Error('offline');
  };
  assert.equal(await sendContactNotification(contact, config, rejected), false);
  assert.equal(await sendContactNotification(contact, config, offline), false);
  assert.equal(console.error.mock.callCount(), 2);
});
