# Deployment

## Hostinger Premium (preferred for this deployment)
Follow [HOSTINGER_DEPLOYMENT.md](HOSTINGER_DEPLOYMENT.md). Use `bun run build:hostinger` for static exports. Normal `bun run build` remains available for a Next.js server. No DNS changes are performed by the repository.

## Alternative Next.js server deployment
Install Bun and Node 22+, then bun install; run typecheck, lint, unit tests, browser tests and build. Commit bun.lock after resolving dependencies. Import GitHub main into Vercel on an eligible commercial plan; add home.quiiktool.com under Domains and use the displayed DNS record at Hostinger. Set contact and verification environment variables; redeploy. Verify HTTPS, canonical URLs, robots and sitemap. Submit sitemap to Search Console and Bing. Advertising is inactive. Optional GA4 requires NEXT_PUBLIC_ENABLE_ANALYTICS=true, a valid NEXT_PUBLIC_GA_MEASUREMENT_ID and explicit visitor opt-in on Privacy choices. Before activation, turn off enhanced measurement features that might collect form data or raw URLs in the GA4 property and validate requests with Tag Assistant. No ad scripts are implemented. Do not launch before legal, accessibility, formulas and policy reviews.

## IndexNow
Set ENABLE_INDEXNOW=true and INDEXNOW_KEY to an 8–128 character alphanumeric/hyphen key in production and local .env.local. After deploying, verify https://home.quiiktool.com/indexnow-key.txt returns the exact key. Use `bun --env-file=.env.local scripts/indexnow.mjs https://home.quiiktool.com/tools/board-and-batten-calculator` only for changed published URLs. The script validates the host, key and production sitemap. No recurring submissions. See https://www.indexnow.org/documentation. This integration has not been exercised against the live service.
