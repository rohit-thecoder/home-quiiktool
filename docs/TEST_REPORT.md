# Test report
The author executed 45 default formula smoke checks in a JavaScript runtime against the authored calculation functions before creating the source files. All matched expected primary values. This is not a full independent validation and does not establish that the generated TypeScript builds. Bun is unavailable and npm registry DNS is blocked in the author environment. The Bun unit test suite and Playwright suite are written but not executed. Build, lint, full typecheck, accessibility, mobile and performance audits remain unverified. Do not launch until these pass and calculator scope is reviewed.

Additional tests added for floating-point purchase rounding, measurement parsing and fence gate counts. They are not executed in the project runtime. IndexNow and combined project planner are not end-to-end tested.

A further 229 checks passed against the committed calculator source in a JavaScript runtime after removing TypeScript type annotations: 45 default examples, 180 invalid first-field cases and four fractional/rounding checks. This is not a TypeScript compiler or Next.js build. GA4 opt-in and revocation behavior remain untested in a browser.
