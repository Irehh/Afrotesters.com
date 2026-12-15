# Afrotesters website

Static-first marketing website for Afrotesters, an independent mobile app testing coordination service. Built with Next.js App Router, TypeScript and Tailwind CSS. The production build exports a static site to `out/` for cPanel shared hosting.

## Local development

1. Install Node.js 20.9 or newer and npm.
2. Copy `.env.example` to `.env.local` and fill in the public site/contact values.
3. Install dependencies with `npm ci`.
4. Start the development server with `npm run dev`.

## Production build

Set the production environment values before building. Run `npm run build`. The static site is generated in `out/`, and the build script copies the Apache rules into `out/.htaccess` for cPanel. Upload the **contents** of `out/` to the domain's document root, usually `public_html/`. See [CPANEL_DEPLOYMENT.md](./CPANEL_DEPLOYMENT.md) for the full upload and domain checklist.

## Environment configuration

See `.env.example`. `NEXT_PUBLIC_*` values are public, included in the built website and should never contain passwords, access tokens or private credentials. Contact links degrade gracefully when a value is left blank. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain before the production build so canonical metadata, sitemap and robots sitemap URLs use the correct origin. `ALLOW_GPTBOT` and `ALLOW_GOOGLE_EXTENDED` independently control model-training crawlers and default to `false`; search and retrieval bots have separate access rules in `app/robots.ts`.

The app uses static export and does not require Node.js at runtime on the hosting account. Resource articles live as Markdown in `.v0-cms/resources/`; locally, run `npm exec -- v0-cms start` to edit them in the CMS dashboard. Commit the changed Markdown, rebuild, and re-upload `out/` after changing content or public environment values. The CMS dashboard is an authoring tool, not part of the public cPanel deployment. The closed-testing questions PDF is not included; configure its eventual public URL only after supplying the real PDF.

## Public routes

- `/`
- `/google-play-closed-testing/`
- `/custom-app-testing/`
- `/become-a-tester/`
- `/how-it-works/`
- `/about/`
- `/contact/`
- `/resources/` — article library, with content in `.v0-cms/resources/`
- `/resources/<article-slug>/` — published CMS articles
- `/llms.txt`
- `/sitemap.xml` and `/robots.txt` (generated during the build)
