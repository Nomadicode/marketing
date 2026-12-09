# CI/CD and production deployment

`Validate` runs on every pull request and every push to `main`. It installs
from the lockfile, checks formatting, lint, types, tests, and creates a
production build. Pull requests do not receive production secrets and never
deploy.

`Deploy production` runs after every push to `main`, or manually from the
Actions tab. It repeats validation, loads the production configuration,
builds the site with OpenNext, and deploys it to the `nomadicode-site`
Cloudflare Worker, which serves `nomadicode.com`. The job uses the protected
GitHub `production` Environment and a single concurrency group, so a newer
push cancels an older run.

Content that lives in the repository, such as `app/data/case-studies.ts`,
goes live through this same path: commit it to `main` and the deploy picks
it up.

## Production configuration

The site's settings live in Infisical under **Nomadicode - Marketing › Prod ›
/site**. The workflow signs in with GitHub's OIDC token and turns every key in
that folder into an environment variable.

| Key                          | Purpose                                                        |
| ---------------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`       | Canonical public origin, for example `https://nomadicode.com`. |
| `BREVO_API_KEY`              | Brevo API key used to send contact form email.                 |
| `BREVO_FROM_EMAIL`           | Sender address. It must be a verified Brevo sender.            |
| `BREVO_FROM_NAME`            | Optional sender name. Defaults to `Nomadicode`.                |
| `CONTACT_NOTIFICATION_EMAIL` | Inbox that receives each contact form submission.              |

`NEXT_PUBLIC_*` values are inlined into the bundle at build time. The Brevo
values are server-only: the workflow writes them to the Worker as secrets with
`wrangler secret bulk`, and the contact route reads them at request time.

The deploy stops before building if `NEXT_PUBLIC_SITE_URL` or any required
Brevo value is empty. The contact email is the only record of a submission,
so the site must not ship without it.

The GitHub `production` Environment also holds `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID`, which allow the workflow to deploy the Worker and set
its secrets.
