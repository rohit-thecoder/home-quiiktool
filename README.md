# Home QuiikTool
US home improvement calculators — implementation milestone, not a production-ready release.

45 limited-scope calculator interfaces, 5 short guides, category/search pages, local saved results, a combined project planner, optional GA4 with consent, optional IndexNow, print-to-PDF, text downloads, canonical metadata, sitemap, and configurable verification. Some requested flagship advanced features are not implemented: multi-wall openings, multi-section fence material calculator (a straight-run version is available), stock cutting visualizer, advanced multi-project templates, true PDF file generator, live ads/CMP. See docs for details. Only implemented calculators appear in navigation.

## Run locally
Requires Node 22+ and Bun. 
```bash
git clone https://github.com/rohit-thecoder/home-quiiktool.git
cd home-quiiktool
bun install
cp .env.example .env.local
bun run dev
```
Open http://localhost:3000. Run bun run typecheck, bun run lint, bun run test, bunx playwright install, bun run test:e2e, bun run build. Commit the generated bun.lock after successful installation. No optional IDs are necessary for local use. Set a real contact email and review legal pages before publishing. Do not enable ads yet. Vercel commercial projects require an eligible commercial plan: https://vercel.com/docs/limits/fair-use-guidelines. Configure home.quiiktool.com as the production domain and use the DNS record provided by Vercel. Submit sitemap.xml after build and content review.

## Deploy to Hostinger Premium (static export)
The ordinary development and Next.js server build commands remain unchanged. For this website's separate Hostinger document root, use `bun run build:hostinger`. This command runs the static Next.js build, checks exported pages, omits unconfigured optional text files and installs `.htaccess` into `out/`. Upload only the contents of `out/`, including the hidden `.htaccess` file, to `home.quiiktool.com`'s `public_html`. Do not change parent domain or existing subdomain DNS. See [Hostinger deployment guide](docs/HOSTINGER_DEPLOYMENT.md).
