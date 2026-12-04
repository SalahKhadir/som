# SOM v2 Temporary Coming Soon Deployment Guide

## Architecture Summary

- **Local Development (`main` branch):** The full SOM v2 Next.js application runs normally at `http://localhost:3000`, with the Coming Soon experience isolated at `/preview/coming-soon` (`src/components/coming-soon/` + `src/app/preview/coming-soon/page.tsx`).
- **Public Production (`coming-soon/` directory):** An isolated, zero-dependency static holding package containing only `index.html`, `404.html`, `coming-soon.css`, `motion-toggle.js`, `robots.txt`, `sitemap.xml`, `vercel.json`, and the four approved public branding assets (`icon.png`, `opengraph-image.jpg`, `branding/logos/logo_BlackBG_web.png`, `branding/textures/grain.png`).
- **Why this isolates unfinished work:** Unfinished SOM v2 routes (`/about`, `/blog`, `/partners`, `/merch`, `/submit`, `/preview/*`) and unapproved or in-progress `public/` assets (`members/`, `partner-logos-transparent/`, `references/`, `studies/`, `hero*.mp4`) are never included in the Vercel deployment artifact. Any unknown path serves `404.html` with HTTP `404` and `noindex, nofollow` while still presenting only the Coming Soon screen.

## Deploying to Vercel (When Approved)

1. In the Vercel dashboard, create a dedicated project (for example `som-coming-soon`) connected to the `SalahKhadir/som` repository.
2. Under **Settings -> Build and Deployment**:
   - **Root Directory:** `coming-soon`
   - **Framework Preset:** `Other`
   - **Build Command:** leave empty (none required)
   - **Output Directory:** `.` (or leave default)
   - **Ignored Build Step (optional):** `git diff --quiet HEAD^ HEAD -- ./` so ongoing SOM v2 commits outside `coming-soon/` do not redeploy the holding page.
3. Deploy and verify the Vercel preview URL (`*.vercel.app`), checking `/` (HTTP 200), `/about` (HTTP 404 serving the Coming Soon holding screen), `/robots.txt`, and `/sitemap.xml`.
4. Only after verifying the preview deployment, assign `www.soundsofmorocco.com` and `soundsofmorocco.com` to the `som-coming-soon` project (reversing the domain assignment from any previous project).

## Switching Back to SOM v2 When Ready

1. Ensure the full SOM v2 Vercel project (pointing to repository root `.` with Framework Preset `Next.js`) has `SOM_SITE_URL=https://www.soundsofmorocco.com` configured and passes staging verification.
2. In Vercel, reassign `www.soundsofmorocco.com` and `soundsofmorocco.com` back to the main SOM v2 project.
3. Once live cutover is confirmed, archive or remove `coming-soon/` and `src/app/preview/coming-soon/` if no longer needed.
