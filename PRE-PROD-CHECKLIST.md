# Pre-Production Launch Checklist (Afrotesters)

Run through this checklist before pushing `out/` to cPanel `public_html/`.

## 1. Environment & Contact Links
- [ ] `NEXT_PUBLIC_SITE_URL` matches your live HTTPS domain (e.g. `https://afrotesters.com`, no trailing slash).
- [ ] `NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER` is set in international digits without `+`.
- [ ] `NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL` points to the active tester community invite link.
- [ ] `NEXT_PUBLIC_BUSINESS_EMAIL` and `NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL` are configured.
- [ ] `AI_TRAINING_CRAWL_POLICY` is set intentionally (`disallow` by default, or `allow`).

## 2. Build & Assets
- [ ] `npm run lint` passes with zero TypeScript errors.
- [ ] `npm run build:cpanel` completes cleanly and outputs `./out`.
- [ ] `out/.htaccess` is present.
- [ ] `public/resources/closed-testing-questions-blueprint.pdf` (or custom `NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL`) is uploaded if live.

## 3. Post-Deploy Live Verification
- [ ] Visit `https://your-domain.com/` and test mobile + desktop layout.
- [ ] Click **"Coordinate My App Testing"** and confirm WhatsApp opens with the prefilled developer message.
- [ ] Click **"Join the Tester Community"** on `/become-a-tester` and confirm the WhatsApp group invite opens.
- [ ] Test extensionless routes (`/google-play-closed-testing`, `/custom-app-testing`, `/how-it-works`, `/about`, `/contact`, `/resources/google-play-closed-testing-guide`).
- [ ] Verify `https://your-domain.com/sitemap.xml`, `https://your-domain.com/robots.txt`, `https://your-domain.com/llms.txt`, and `https://your-domain.com/llms-full.txt` return `200 OK` with your live domain URLs.
- [ ] Submit `https://your-domain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
