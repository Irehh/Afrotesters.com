# Afrotesters

**Coordinated App Testing. Real Tester Participation. Meaningful Feedback.**

Afrotesters is a static-first, SEO-optimized, AI-discoverable Next.js App Router marketing website for an independent mobile application testing service.

## Stack

- **Framework**: Next.js (App Router, Server Components by default)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Fonts**: Local bundled `@fontsource/plus-jakarta-sans`, `@fontsource/dm-sans`, `@fontsource/jetbrains-mono`

## Environment Configuration

Copy `.env.example` to `.env.local` (or configure in Vercel / hosting environment variables):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER=2348012345678
NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL=https://chat.whatsapp.com/your-invite-code
NEXT_PUBLIC_BUSINESS_EMAIL=hello@your-domain.com
NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL=testers@your-domain.com
NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL=/resources/closed-testing-questions-blueprint.pdf
AI_TRAINING_CRAWL_POLICY=disallow
```

### Configuration Notes
- **Missing variables do not crash the site**: `lib/siteConfig.ts` validates environment values and provides safe UI fallbacks to `/contact` or `/become-a-tester`.
- **Blueprint PDF**: Place your actual PDF file at `public/resources/closed-testing-questions-blueprint.pdf` or set `NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL` to a hosted PDF URL.
- **Crawler Policies (`app/robots.ts`)**: Search and retrieval crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `ClaudeBot`) are allowed by default. Model-training crawlers (`GPTBot`, `Google-Extended`) are controlled independently via `AI_TRAINING_CRAWL_POLICY` (`disallow` by default, or `allow`).

## Public Routes

- `/` — Conversion-focused homepage
- `/google-play-closed-testing` — Google Play 14-day closed testing service & free blueprint details
- `/custom-app-testing` — Custom app testing scope and consultation
- `/how-it-works` — 6-step developer coordination workflow & illustrative report preview
- `/become-a-tester` — Tester community onboarding pathway
- `/resources/google-play-closed-testing-guide` — Educational closed-testing guide & resources hub
- `/about` — Company mission, three pillars, and independence statement
- `/contact` — Separated Developer & Tester contact channels
- `/sitemap.xml` — Dynamic XML sitemap
- `/robots.txt` — Search & AI crawler directives
- `/llms.txt` & `/llms-full.txt` — Machine-readable Markdown overview for AI search systems

## Local Development & Production Build

```bash
npm install
npm run dev          # Starts development server on http://localhost:3000
npm run lint         # Runs TypeScript type-checking (tsc --noEmit)
npm run build        # Builds production Next.js bundle
npm run build:cpanel # Exports static bundle into ./out for cPanel public_html/
npm run start        # Serves production build on port 3000
```

## Deployment

- **cPanel Shared Hosting (Static Export or Node.js App)**: See [`DEPLOYMENT-CPANEL.md`](./DEPLOYMENT-CPANEL.md) and [`PRE-PROD-CHECKLIST.md`](./PRE-PROD-CHECKLIST.md).
- **Vercel / Node.js Hosting**: Import the repository, configure the environment variables from `.env.example`, and deploy.
