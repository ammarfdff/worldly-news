# Worldly News

A full-stack international news platform starter built with Next.js, Supabase and Cloudflare Pages.

## Included

- Responsive newspaper-style public website
- Public article pages and category sections
- International RSS headlines page (Guardian World, NPR World, Al Jazeera)
- Supabase email/password authentication
- Reader, journalist, editor and admin roles
- Journalist story submission workflow
- Pending / published / rejected moderation states
- Row Level Security policies for article visibility and moderation
- English, Hindi and Gujarati navigation labels
- Cloudflare Pages deployment configuration

## Important reality check

This repository is a deployable application starter, not an already-hosted public website. You must create/connect your own Supabase and Cloudflare accounts and deploy it. The preferred address `worldlynews.pages.dev` is subject to availability; Cloudflare may assign a different free `*.pages.dev` address.

RSS sources are external and can change or block requests. The live page displays headlines/excerpts and links to publishers; it does not copy full articles. Confirm publisher terms before using feeds commercially. The current language support translates the navigation/interface labels; article translation workflows are not included.

## 1. Create Supabase project

1. Create a project at https://supabase.com/dashboard.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Authentication → URL Configuration**, set the Site URL to your eventual Cloudflare Pages URL.
4. Add redirect URL: `https://YOUR-SITE.pages.dev/auth/callback`.
5. In **Project Settings → API**, copy Project URL and anon/public key. Never put the `service_role` key in browser code.

## 2. Configure local environment

```bash
cp .env.example .env.local
```

Fill in:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

Install and run:

```bash
npm install
npm run dev
```

## 3. Create the first administrator

1. Sign up on your running site.
2. Confirm the email and sign in once, so the profile row is created.
3. In Supabase SQL Editor, run the promotion query from the bottom of `supabase/schema.sql`, replacing `YOUR_EMAIL` with your own account email.
4. Sign out and back in, then open `/admin`.

Promote contributors to journalist using the second SQL example. Only journalist/editor/admin roles can submit; editor/admin can approve or reject.

## 4. Deploy to Cloudflare Pages

This project uses the OpenNext Cloudflare adapter.

1. Push this project to a GitHub repository.
2. In Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
3. Set build command to `npx @opennextjs/cloudflare build`.
4. Set build output directory to `.open-next/assets`.
5. Add environment variables in Cloudflare:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
6. Deploy. If using Wrangler/OpenNext directly, authenticate with `npx wrangler login` and run `npm run deploy`.
7. In Supabase Auth URL Configuration, update Site URL and redirect URL to the deployed `*.pages.dev` domain.

Cloudflare's Next.js/OpenNext support and build settings can evolve. Follow the current adapter guide: https://opennext.js.org/cloudflare and Cloudflare Pages docs: https://developers.cloudflare.com/pages/.

## 5. Claim your preferred address

Cloudflare Pages assigns a `*.pages.dev` subdomain. If `worldlynews.pages.dev` is available, use it as the Pages project name. If it is taken, choose another free subdomain such as `worldly-news-global.pages.dev`. Availability is checked by Cloudflare during project creation; this project cannot reserve it in advance.

## Security checklist before launch

- Keep Supabase service-role keys and other secrets out of `NEXT_PUBLIC_*` variables.
- Enable email confirmation and configure SMTP for production delivery.
- Use a strong password and enable MFA on hosting/database accounts.
- Review RLS policies and test reader, journalist, editor and admin access with separate accounts.
- Add rate limiting, spam controls, audit logs, image upload moderation, backups and abuse reporting before broad public launch.
- Add a privacy policy, terms, corrections policy and editorial standards.
- Configure trusted RSS sources and verify licensing/attribution requirements.
- For a production newsroom, add human fact-checking and legal review; RSS headlines are not a substitute for original reporting.

## Routes

- `/` homepage
- `/category/world` (and other categories)
- `/article/[slug]`
- `/live` external RSS headlines
- `/signup`, `/login`
- `/submit` journalist submission form
- `/admin` editorial moderation dashboard

## Current scope / next engineering work

This starter provides the core publishing flow. Before calling it a fully mature news CMS, add password reset, profile management, article editing/version history, image storage with moderation, role-management UI, audit log, scheduled RSS ingestion with deduplication, translation of article content, pagination, SEO sitemap, analytics and tests.
