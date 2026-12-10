# Mailchimp newsletter setup

The homepage newsletter form posts to `POST /api/newsletter`, which subscribes the address to your Mailchimp audience via `lib/mailchimp.ts`.

## Required environment variables

| Variable | Description |
| --- | --- |
| `MAILCHIMP_API_KEY` | Mailchimp API key (format `xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-usXX`) |
| `MAILCHIMP_AUDIENCE_ID` | Audience (list) ID subscribers are added to |

Both must be set for live signups. Copy names from [`.env.example`](../.env.example).

### API key

1. Log in to [Mailchimp](https://mailchimp.com/).
2. Open **Account** (profile menu) → **Extras** → **API keys**.
3. Create a key or use an existing one. The value looks like `xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-us21` (the `-usXX` suffix is the data-center code).

The app reads the server prefix from that suffix automatically in `lib/env.ts` (`apiKey.split("-")[1]`), so you do **not** set a separate `MAILCHIMP_SERVER` variable.

### Audience ID

1. In Mailchimp, go to **Audience**.
2. Open **Settings** → **Audience name and defaults**.
3. Copy **Audience ID** (sometimes labeled List ID).

## Local development

1. Copy `.env.example` to `.env.local`.
2. Set `MAILCHIMP_API_KEY` and `MAILCHIMP_AUDIENCE_ID` with real values (never commit them).
3. Restart `npm run dev` after changing env vars.

## Netlify

1. In the Netlify dashboard, open **Site configuration** → **Environment variables**.
2. Add `MAILCHIMP_API_KEY` and `MAILCHIMP_AUDIENCE_ID` for the contexts you deploy (e.g. Production).
3. Trigger a **new deploy** so the runtime picks up the values.

## How to test

1. With both variables set, open the site homepage and submit a test email in the newsletter section.
2. In Mailchimp, open your audience → **All contacts** and confirm the address appears (or is updated if it already existed).
3. Success responses from the API look like `{ "ok": true, "message": "...", "code": "subscribed" }` or `"already_subscribed"`.

### Without credentials

If either variable is missing or the API key has no `-usXX` suffix, the API returns **503** with:

```json
{
  "ok": false,
  "message": "Newsletter signup is not configured yet. Add Mailchimp environment variables to enable subscriptions.",
  "code": "not_configured"
}
```

The form may still render with a preview notice until configuration is complete.

## Related docs

- **Supabase / admin**: [`docs/admin.md`](admin.md)
- **Shopify merch** (optional, future integration): see README environment table — not required for newsletter.