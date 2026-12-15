# Afrotesters production deployment to Namecheap

This project is a static Next.js export. On every push to `main`, GitHub Actions builds the site and copies the contents of `out/` to the Namecheap cPanel document root over SSH. The server does not need Node.js or Laravel/Artisan.

The supplied hosting details indicate the SSH host is `176.9.30.198` and the home directory is `/home/afrotest`. The usual document root is `/home/afrotest/public_html`; confirm the exact document root for the Afrotesters domain in cPanel before enabling deployment.

## One-time setup

### 1. Enable SSH access and create a deployment key

1. In Namecheap cPanel, enable SSH access if it is not already enabled. Confirm the SSH username and port with Namecheap; shared-hosting SSH ports are not always `22`.
2. On Windows PowerShell, generate a dedicated Ed25519 key pair. Keep the private key secure:

   ```sh
   $sshDir = Join-Path $HOME ".ssh"
   New-Item -ItemType Directory -Force $sshDir | Out-Null
   ssh-keygen -t ed25519 -C "github-actions-afrotesters" -f (Join-Path $sshDir "afrotesters_deploy")
   ```

3. In cPanel **Manage SSH Keys**, import the contents of `$HOME\.ssh\afrotesters_deploy.pub` and authorize it.
4. Verify that the private key can connect using the account username, host and port provided by Namecheap. Do not paste the private key into chat, commit it, or add it to the website.

### 2. Add GitHub Actions secrets and variables

In the GitHub repository, open **Settings → Secrets and variables → Actions**. Add these **repository secrets**:

| Secret | Value |
| --- | --- |
| `SSH_PRIVATE_KEY` | Full contents of the private key file `afrotesters_deploy` |
| `SSH_KNOWN_HOSTS` | Verified SSH host-key line(s) for the Namecheap server |

From Git Bash or WSL, obtain the server host key using the port confirmed by Namecheap (for example, `ssh-keyscan -p 22 176.9.30.198`), then verify its fingerprint with Namecheap before saving it. The known-host entry must match the configured host and port; for non-default ports, the entry normally uses `[host]:port`.

Add these **repository variables**:

| Variable | Value |
| --- | --- |
| `SSH_HOST` | `176.9.30.198` |
| `SSH_USERNAME` | Your Namecheap cPanel SSH username |
| `SSH_PORT` | The SSH port confirmed by Namecheap, or omit it to use `22` |
| `SSH_TARGET_DIR` | The confirmed Afrotesters document root, usually `/home/afrotest/public_html` |
| `NEXT_PUBLIC_SITE_URL` | The production HTTPS origin, with no trailing slash |

Optional public build variables can also be added using the names in `.env.example`: `NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER`, `NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL`, `NEXT_PUBLIC_BUSINESS_EMAIL`, `NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL`, and `NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL`. `ALLOW_GPTBOT` and `ALLOW_GOOGLE_EXTENDED` default to `false`. These are public site settings, not credentials; never put passwords, tokens or private keys in `NEXT_PUBLIC_*` values.

### 3. Check the target before the first deployment

- Confirm the domain's document root in cPanel **Domains**. Do not assume it is `public_html` if the domain uses a custom root.
- Back up the current document root before the first automated deploy.
- The workflow uses `rsync --delete` to remove files that are no longer in the generated site. Use it only when the target directory contains this site's files and no unrelated content.
- Ensure all project source/configuration files and the `package-lock.json` are committed to the repository before pushing to `main`.

## Automatic production deploy

After setup, push or merge a change to `main`. The **Deploy Afrotesters to Namecheap** workflow installs dependencies, builds the static site, checks for `out/index.html` and `out/.htaccess`, then synchronizes the export to the configured document root. Check the workflow run under the repository **Actions** tab.

The workflow includes the hidden `.htaccess` file in the export. Apache uses it for the static site's routing and caching rules. The deployment does not upload `.env.local`, source files, or `node_modules`.

## Verify the live site

- Open the production HTTPS homepage and each public route on desktop and mobile.
- Visit `/robots.txt`, `/sitemap.xml` and `/llms.txt`; confirm the sitemap uses the production domain.
- Test configured email and WhatsApp links.
- If an update is not visible, check the Actions run, confirm the target is the correct document root, and clear any cPanel/CDN cache.

## Manual fallback

If GitHub Actions is unavailable, create the export locally with `npm ci` and `npm run build`, then upload the **contents** of `out/` (including `.htaccess`) to the confirmed document root using cPanel File Manager or SFTP. Do not upload `.env.local`.

## Hosting scope

- Namecheap serves the generated HTML, CSS, JavaScript and assets; no Node.js process or server-side Next.js features run on cPanel.
- Public environment values are compiled into the export, so changing one requires a new build and deployment.
- Contact workflows link to WhatsApp/email; there is no backend form or stored submission.
- The Google Play production-access decision belongs to Google; the site does not guarantee approval or publication.
