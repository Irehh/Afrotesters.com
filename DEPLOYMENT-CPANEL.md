# Pushing Afrotesters to Production on Shared Hosting (cPanel)

This guide walks through deploying **Afrotesters** to standard cPanel shared hosting.

Because Afrotesters is a static-first marketing website, **Method 1 (Static Export into `public_html/`)** works on **every** cPanel shared hosting plan—no Node.js runtime required on the server—while preserving fast load times, full initial HTML for SEO/AI crawlers, `/sitemap.xml`, `/robots.txt`, and `/llms.txt`.

If your cPanel host includes **"Setup Node.js App"**, you can optionally use **Method 2**.

---

## Before You Build: Configure Production Environment Variables

In static exports, `NEXT_PUBLIC_*` environment variables are embedded into the generated HTML/JS during `npm run build:cpanel`. Configure them **before** building.

1. Create a `.env.production` file in the project root (never commit real secrets, though these are public contact links):

```env
NEXT_PUBLIC_SITE_URL=https://afrotesters.com
NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER=2348012345678
NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL=https://chat.whatsapp.com/YOUR_GROUP_INVITE
NEXT_PUBLIC_BUSINESS_EMAIL=hello@afrotesters.com
NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL=testers@afrotesters.com
NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL=/resources/closed-testing-questions-blueprint.pdf
AI_TRAINING_CRAWL_POLICY=disallow
```

2. Important checks:
   - `NEXT_PUBLIC_SITE_URL` must match your live HTTPS domain with **no trailing slash** (used for canonical tags, OpenGraph URLs, `sitemap.xml`, and `robots.txt`).
   - `NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER` must contain digits only with country code (no `+`, spaces, or dashes).
   - If you have the Blueprint PDF ready, place it at:
     `public/resources/closed-testing-questions-blueprint.pdf` before running the build (or upload it directly into `public_html/resources/` on cPanel).

---

## Method 1: Standard cPanel Shared Hosting (`public_html/`) — Recommended

### Step 1: Build the Static Production Bundle Locally

Run on your local machine:

```bash
npm install
npm run lint
npm run build:cpanel
```

This runs Next.js static export into the `./out` directory and copies `public/.htaccess` to `out/.htaccess`.

Verify that `./out` contains:
- `index.html`, `404.html`
- `google-play-closed-testing.html`, `custom-app-testing.html`, `become-a-tester.html`, `how-it-works.html`, `about.html`, `contact.html`
- `resources/google-play-closed-testing-guide.html`
- `_next/` (CSS, JS, bundled fonts)
- `images/` (all site images)
- `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `icon.svg`
- `.htaccess` (hidden file!)

### Step 2: Zip the Contents of `out/`

Important: Zip the **contents inside** `out/`—not the `out` folder itself—and include hidden dotfiles (`.htaccess`).

On macOS / Linux:

```bash
cd out && zip -r ../afrotesters-prod.zip . && cd ..
```

On Windows PowerShell (note: `Compress-Archive` can skip hidden files, so either upload `.htaccess` separately in File Manager or use 7-Zip / `tar -a -c -f afrotesters-prod.zip -C out .`):

```powershell
tar -a -c -f afrotesters-prod.zip -C out .
```

### Step 3: Upload and Extract in cPanel

1. Log into **cPanel** -> **File Manager**.
2. Open **Settings** (top right in File Manager) and check **"Show Hidden Files (dotfiles)"** -> Save.
3. Navigate to `public_html/` (or the document root for your addon domain/subdomain).
4. Back up or remove any old placeholder files (`default.html`, old `index.html`).
5. Click **Upload**, select `afrotesters-prod.zip`, and wait for 100%.
6. Return to `public_html/`, right-click `afrotesters-prod.zip` -> **Extract**, then delete `afrotesters-prod.zip` after extraction.
7. Confirm `.htaccess` is directly inside `public_html/.htaccess`.

### Step 4: Enable HTTPS Redirect in `.htaccess`

Once your cPanel AutoSSL / Let's Encrypt SSL certificate is active:
1. Edit `public_html/.htaccess` in cPanel File Manager.
2. Uncomment lines 6–7:
   ```apache
   RewriteCond %{HTTPS} !=on
   RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   ```
3. Save changes.

### Step 5: Upload Your Blueprint PDF (When Ready)

Upload your PDF file to:
`public_html/resources/closed-testing-questions-blueprint.pdf`

---

## Method 2: cPanel With "Setup Node.js App" (Optional)

If your cPanel plan includes **Setup Node.js App** (Node 20+ or 22):

1. Upload your project source files (excluding `node_modules/`, `.next/`, `.next-dev/`, `.next-export/`, and `out/`).
2. In cPanel -> **Setup Node.js App** -> **Create Application**:
   - **Node.js version**: `20.x` or `22.x`
   - **Application mode**: `Production`
   - **Application root**: path to your uploaded folder (e.g. `afrotesters-app`)
   - **Application URL**: your domain
   - **Application startup file**: `node_modules/next/dist/bin/next` (or create a small `server.cjs` wrapper calling `next`)
3. Add all environment variables from `.env.example` in the cPanel Node.js Environment Variables section.
4. Click **Run NPM Install**, then connect via cPanel **Terminal** (or SSH) inside the virtual environment and run:
   ```bash
   npm run build
   ```
5. Click **Restart** in Setup Node.js App.

---

## Troubleshooting cPanel Issues

- **Inner routes return 404 (`/google-play-closed-testing`)**: Verify `public_html/.htaccess` exists and hidden dotfiles were included when uploading.
- **WhatsApp or email links redirect to `/contact`**: `NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER` or `NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL` was empty when `npm run build:cpanel` ran. Add them to `.env.production` and rebuild.
- **Images or styles missing**: Confirm `_next/` and `images/` extracted directly into `public_html/_next/` and `public_html/images/` rather than `public_html/out/`.
