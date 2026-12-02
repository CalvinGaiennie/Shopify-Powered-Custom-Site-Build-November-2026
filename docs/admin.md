# MSB admin backend

Hidden content admin for the public homepage. Integrations (Shopify, Mailchimp) stay as-is; Supabase holds editable Shows, Music, Merch, and optional newsletter emails.

## Access

1. On the public site, click the **MSB logo in the header five times** within about two seconds.
2. You are sent to `/admin/login`.
3. Sign in with a Supabase Auth user (email + password).

Admin routes are not linked from public navigation.

## Environment

Set in `.env.local` (see `.env.example`):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Never commit real keys or passwords.

## Database setup

1. Create a Supabase project.
2. Run the SQL in `supabase/migrations/001_admin_content.sql` in the Supabase SQL editor (or via CLI).
3. Confirm **Row Level Security** is enabled on all four tables.

### RLS summary

| Table | Anonymous | Authenticated |
| --- | --- | --- |
| `admin_shows`, `admin_music`, `admin_merch` | `SELECT` rows where `published = true` | Full CRUD (including unpublished) |
| `newsletter_subscribers` | No access | `SELECT`, `INSERT`, `DELETE` |

The app uses the publishable key in the browser only for auth session refresh; admin mutations run as the signed-in user via server actions, so RLS must allow `authenticated` writes.

## Create the first admin user

Supabase does not auto-create an admin from this repo.

1. Open Supabase Dashboard → **Authentication** → **Users**.
2. **Add user** → email + password (or invite).
3. Use that email/password at `/admin/login`.

No seed passwords or service-role keys belong in git.

## Public site behavior

- **Shows / Music / Merch**: If Supabase is configured and there are **published** rows, the homepage uses the database. Otherwise the site keeps `data/site.ts` mocks and existing Shopify/Mailchimp fallbacks.
- **Merch**: Shopify Storefront still wins when configured; DB merch is the fallback before static mocks.
- **Newsletter**: Contact signup still uses Mailchimp when configured; the admin tab lists `newsletter_subscribers` only.

## Admin tabs

- **Shows** — tour dates (venue, city, date, ticket URL, sort, published)
- **Music** — Spotify embed path, caption, height, sort, published
- **Merch** — title, price display, image URL, link, sort, published
- **Newsletter** — list/remove Supabase-stored emails