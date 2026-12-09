# Nomadicode marketing site

Next.js 14 (App Router) marketing site for Nomadicode, with English/Spanish
locale routing and a contact form that emails each submission through Brevo.
The site has no database: case studies live in `app/data/case-studies.ts`.

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in Brevo values
npm run dev
```

Runs at http://localhost:3000. The default locale (`en`) is served at `/`;
Spanish is served at `/es`.

## Environment variables

See `.env.example`. `BREVO_API_KEY`, `BREVO_FROM_EMAIL`, and
`CONTACT_NOTIFICATION_EMAIL` are required for the contact form; without them
`/api/contact` answers 503. `BREVO_FROM_EMAIL` must be a verified Brevo sender.

## Case studies

"Where we've gone" entries are static data in `app/data/case-studies.ts`,
shown in array order on the home page and `/work`. Each entry holds its text
in English (`en`) and Spanish (`es`). To add one, append an entry with both and
push to `main`; the deploy workflow rebuilds and publishes the site. `npm test`
checks slugs, text lengths, HTTPS links, that local images exist in `public/`,
and that both languages fill in the same fields.

## Contact form data flow

The form submits to the same-origin `POST /api/contact` route. The route
validates the fields and the email address, then sends a notification email
through Brevo with the visitor's address as Reply-To. The email is the only
record of a submission, so the route answers 502 when Brevo rejects the
message and the visitor sees an error instead of a false success.

## Scripts

- `npm run dev`: start the dev server
- `npm run build` / `npm run start`: production build and serve
- `npm run lint`: ESLint
- `npm run typecheck`: TypeScript, no emit
- `npm run format:check`: Prettier check
- `npm test`: Node's built in test runner

## Project structure

- `app/[locale]/`: routed pages (`en` default at `/`, `es` under `/es`)
- `app/components/layout/`: header, footer, nav, section chrome
- `app/components/sections/`: page level section blocks (hero/intro, CTA banner)
- `app/components/cards/`: reusable content cards
- `app/components/forms/`: the contact form
- `app/data/`: static content, such as case studies
- `app/services/`: contact email and analytics logic
- `app/lib/`: site config, i18n message loader, metadata helper
- `messages/en.json`, `messages/es.json`: all page copy

## Deployment

The site runs on Cloudflare Workers through OpenNext. Every push to `main`
validates the revision and deploys it. See
[`docs/deployment.md`](docs/deployment.md) for the required configuration.
