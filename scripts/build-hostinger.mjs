import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, readFileSync, copyFileSync, rmSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = join(root, "out");
const require = createRequire(import.meta.url);
const origin = "https://home.quiiktool.com";

function fail(message) {
  throw new Error(message);
}

function assertFile(relativePath) {
  const path = join(out, relativePath);
  if (!existsSync(path) || !statSync(path).isFile() || statSync(path).size === 0) {
    fail("Missing or empty static export file: " + relativePath);
  }
}

function cleanOptionalText(relativePath, pattern) {
  const path = join(out, relativePath);
  if (existsSync(path) && !pattern.test(readFileSync(path, "utf8").trim())) {
    rmSync(path);
    console.log("Omitted unconfigured " + relativePath);
  }
}

// Clean only the generated output of this project. Never modify source or DNS.
rmSync(out, { recursive: true, force: true });
const build = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, HOSTINGER_STATIC_EXPORT: "true" },
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);

// Validate the actual export before calling it deployable.
for (const file of ["index.html", "404.html", "robots.txt", "sitemap.xml", "projects.html", "saved-projects.html"]) {
  assertFile(file);
}
if (!existsSync(join(out, "_next", "static"))) fail("Missing Next.js static assets");

const sitemap = readFileSync(join(out, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pages = urls.map(url => {
  const parsed = new URL(url);
  if (parsed.origin !== origin || parsed.search || parsed.hash || !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(parsed.pathname)) {
    fail("Unexpected sitemap URL: " + url);
  }
  const path = parsed.pathname;
  const file = path === "/" ? "index.html" : path.slice(1) + ".html";
  assertFile(file);
  return path;
});
if (pages.filter(path => path.startsWith("/tools/")).length < 45) fail("Expected at least 45 calculator pages");
if (pages.filter(path => path.startsWith("/categories/")).length < 7) fail("Expected at least 7 category pages");
if (pages.filter(path => path.startsWith("/guides/")).length < 5) fail("Expected at least 5 guide pages");
if (!readFileSync(join(out, "robots.txt"), "utf8").includes(origin + "/sitemap.xml")) fail("Production sitemap missing from robots.txt");
if (!readFileSync(join(out, "index.html"), "utf8").includes(origin)) fail("Production domain missing from homepage");

cleanOptionalText("ads.txt", /^google\.com, pub-\d{16}, DIRECT, f08c47fec0942fa0$/);
cleanOptionalText("indexnow-key.txt", /^[a-zA-Z0-9-]{8,128}$/);
// Copy after Next's export so this Hostinger-only config is not included in other builds.
copyFileSync(join(root, "deploy", "hostinger", ".htaccess"), join(out, ".htaccess"));
assertFile(".htaccess");

console.log("\nHostinger static export checks passed.");
console.log("Verified " + urls.length + " sitemap pages, project pages, 404, robots and static assets.");
console.log("Upload only the CONTENTS of out/ (including .htaccess) to home.quiiktool.com's public_html.");
console.log("Live HTTP, browser, SSL, calculation, privacy and advertising checks are still required.");
