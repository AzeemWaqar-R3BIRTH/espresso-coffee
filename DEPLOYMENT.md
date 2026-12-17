# Deployment Guide · Espresso Commercial Growth Proposal

This project is configured for zero-config static deployment to **GitHub Pages** with the custom subdomain **`espresso.rexmedia.ae`** (via Hostinger DNS).

## Included Deployment Files

- **`.github/workflows/deploy-gh-pages.yml`** — Primary GitHub Actions workflow that builds `./dist` on Node 24 and publishes it to GitHub Pages.
- **`deploy/deploy-gh-pages.yml`** — Visible backup copy of the exact same workflow file. Some file viewers and OAuth GitHub syncs hide or skip dotfiles/dotfolders (`.github/`). If `.github/workflows/deploy-gh-pages.yml` does not appear after pushing to GitHub, copy `deploy/deploy-gh-pages.yml` to `.github/workflows/deploy-gh-pages.yml` directly in your GitHub repository.
- **`public/CNAME`** — Contains `espresso.rexmedia.ae` (automatically copied into `dist/CNAME`).
- **`public/.nojekyll`** — Disables Jekyll processing on GitHub Pages (automatically copied into `dist/.nojekyll`).
- **`vite.config.ts`** — Configured with `base: './'` for relative asset paths and automatic `dist/404.html` SPA fallback generation.

## 1. Enable GitHub Pages

1. Push this repository to GitHub (branch `main` or `master`).
2. Confirm `.github/workflows/deploy-gh-pages.yml` is present in the GitHub repo (if your sync skipped `.github/`, add it from `deploy/deploy-gh-pages.yml`).
3. Open **Repository Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Trigger or wait for the **Deploy to GitHub Pages** workflow under the **Actions** tab.

## 2. Connect Custom Subdomain in Hostinger DNS

1. Log in to **Hostinger → Domains → `rexmedia.ae` → DNS / Nameservers**.
2. Add a **CNAME** record:
   - **Type:** `CNAME`
   - **Name:** `espresso`
   - **Target:** `<your-github-username>.github.io`
   - **TTL:** `14400` (or Automatic)
3. Return to **GitHub → Repository Settings → Pages → Custom domain**, verify `espresso.rexmedia.ae` is set, and enable **Enforce HTTPS** once DNS propagation completes.

## 3. Local Pre-Deployment Check

```bash
npm run verify:deploy
```

This runs TypeScript checks (`npm run lint`), all unit tests (`npm run test`), and the production static build (`npm run build`), producing a self-contained `./dist` folder that can also be uploaded directly to any static host (Hostinger Shared Hosting, Cloudflare Pages, Netlify, or Vercel).
