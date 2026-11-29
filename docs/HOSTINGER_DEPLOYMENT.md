# Hostinger Premium deployment: home.quiiktool.com

This is a static export, not a Node.js server. All current calculator routes use generateStaticParams. Client-side calculations, local storage, search, saved projects, planner and report printing remain intact. Existing extensionless canonical URLs are preserved by the included .htaccess. Only deploy to the separate home.quiiktool.com document root, not quiiktool.com. DNS and hosting setup are outside this repository.

## Build locally (Windows PowerShell)

```powershell
git pull origin main
bun install
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
bun run typecheck
bun run lint
bun run test
bun run build:hostinger
```

Set any real public contact address and verification IDs in .env.local before building. Keep ads disabled. Analytics remains off unless explicitly configured and visitor opt-in is tested. Public environment variables are baked into the build, not edited on Hostinger. The optional IndexNow key is intended to be publicly served, not a secret. Never upload .env.local, .git, node_modules or source files.

The build command checks sitemap page files, the 45+ calculators, categories, guides, local project pages, robots, 404 and assets. A nonzero exit means do not deploy. It removes unconfigured ads.txt and indexnow-key.txt placeholders and copies the Hostinger-only .htaccess into out/.

## Create ZIP (Windows)

```powershell
if (Test-Path home-quiiktool-hostinger.zip) { Remove-Item home-quiiktool-hostinger.zip }
tar.exe -a -cf home-quiiktool-hostinger.zip -C out .
tar.exe -tf home-quiiktool-hostinger.zip
```

Verify index.html, _next/, 404.html, robots.txt, sitemap.xml and .htaccess are at archive root (not nested under out/). macOS/Linux may use `(cd out && zip -r ../home-quiiktool-hostinger.zip .)` after removing an old archive.

## Upload

1. hPanel > Websites > home.quiiktool.com > Manage > File Manager > public_html. Double-check the subdomain document root.
2. Back up existing files before replacing anything. Upload and extract the ZIP in that directory. Do not modify any parent-domain files.
3. Remove only the default Coming Soon file (usually default.php) from this subdomain if it still exists. Ensure index.html and .htaccess are at document root. Show hidden files in File Manager.
4. Remove the uploaded ZIP after extraction, so it is not publicly downloadable.
5. Check SSL for home.quiiktool.com; enable HTTPS using Hostinger when the certificate is active. Do not change nameservers, apex or other subdomain records.

## Live acceptance checks

- https://home.quiiktool.com/ displays the home page and CSS/fonts.
- https://home.quiiktool.com/tools and https://home.quiiktool.com/tools/board-and-batten-calculator work when opened directly and refreshed. Check client navigation and calculation, save, print, project planner.
- https://home.quiiktool.com/sitemap.xml and /robots.txt return 200 and the production domain.
- /tools/no-such-tool returns HTTP 404, not 200 or a homepage fallback.
- Check browser console, mobile widths, SSL, consent and privacy controls. Run existing Playwright tests locally with bunx playwright install and bun run test:e2e. These tests use the dev server; they do not replace static-hosting acceptance checks.
- If .htaccess causes a 500 error, inspect Hostinger error logs and ask support about unsupported directives; do not replace it with an SPA catch-all.
- Parent quiiktool.com, ai.quiiktool.com and dsa.quiiktool.com still work.

## Optional ads.txt and IndexNow

A valid NEXT_PUBLIC_ADSENSE_PUBLISHER_ID generates ads.txt at build time. The parent domain's existing ads.txt and AdSense approval remain separate. Do not enable ads before CMP/policy review; the current code does not serve ads.
ENABLE_INDEXNOW=true and a valid INDEXNOW_KEY generate indexnow-key.txt. Verify the deployed content, then run the existing submission script only for changed published URLs. Both files are omitted when unconfigured. Rebuild and redeploy whenever these values change.

## Updates

Pull the latest main, rebuild with the same command and replace files in the subdomain document root. Back up first. Keep old hashed assets briefly if needed for existing sessions; remove outdated pages after confirming the new deployment. Clear any Hostinger cache if the previous build persists. No automatic deployment or live Hostinger credentials are configured. Do not expose SSH/SFTP credentials in GitHub source or chat.
