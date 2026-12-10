# PyPath security notes

PyPath is a static site (Cloudflare Pages). Python runs in the learner's browser (Pyodide in a Web
Worker). Optional accounts and cloud progress use Supabase (Auth + Postgres).

## OWASP Top 10 (2021) review — December 2026

| Risk | Status | How it's handled |
|---|---|---|
| A01 Broken access control | ✅ | One `progress` row per user. Row Level Security allows read, insert, update and delete only where `auth.uid() = user_id`. The `anon` role has no access at all. Account deletion is a `security definer` function that can delete only the caller. |
| A02 Cryptographic failures | ✅ | HTTPS only, with HSTS. Passwords never touch our code: Supabase Auth hashes them (bcrypt). The OAuth flow is PKCE. No secret keys exist in the front end; the publishable key is public by design. |
| A03 Injection (incl. XSS) | ✅ | React escapes all output, and there is no `dangerouslySetInnerHTML`, `eval` or `innerHTML`. The CSP blocks inline scripts and `eval`, and limits where scripts load from and where data can be sent. Database access goes through PostgREST (parameterised). Shared-code links are size-capped before and after decompression ("zip bomb" guard). |
| A04 Insecure design | ✅ | Guest mode keeps working without an account. Cloud data is merged defensively: wrong shapes are ignored and `__proto__` keys are dropped. Messages never reveal whether an email has an account. A size cap on the progress row stops it being used as free storage. |
| A05 Security misconfiguration | ✅ | `public/_headers` sets CSP, HSTS, `nosniff`, `X-Frame-Options: DENY` / `frame-ancestors 'none'`, Referrer-Policy, Permissions-Policy and COOP. The Supabase dashboard settings are listed below. |
| A06 Vulnerable components | ✅ | `npm audit`: 0 vulnerabilities. Pyodide is pinned to one exact version. |
| A07 Identification & auth failures | ✅ | Supabase Auth: email confirmation, server rate limits, refresh-token rotation. The client adds password rules (8+ characters, letters and numbers, not the email name) and backs off after repeated failures. Sign-in redirects accept only same-site paths (no open redirect). |
| A08 Software & data integrity | ⚠️ | Pyodide loads from jsDelivr at a pinned version. Browsers can't apply SRI to a dynamic `import()`, so this relies on the CDN. GitHub Actions use version tags; pin them to commit SHAs for stricter supply-chain control. |
| A09 Logging & monitoring | ℹ️ | Auth and API logs are in the Supabase dashboard (Logs). There is no server code of our own to log. |
| A10 SSRF | n/a | No server-side fetching. |

### The Python sandbox
Learner code (including code opened from share links) runs in a Web Worker. It can't read the page,
cookies or `localStorage`, so it can't reach the Supabase session either. The CSP's `connect-src`
also applies to the worker, so code can't send data to arbitrary servers. Code from a share link
never runs until the learner presses Run.

## Supabase dashboard checklist
- **SQL Editor:** run `supabase/migrations/0001_progress.sql`.
- **Authentication → URL Configuration:**
  - Site URL: `https://pypath-learn.pages.dev`
  - Redirect URLs: `https://pypath-learn.pages.dev/**`, `http://localhost:4173/**`, `http://localhost:5180/**`
- **Authentication → Sign In / Providers:**
  - Email: "Confirm email" on, minimum password length 8, "Secure password change" on.
  - GitHub: on, with the OAuth app's Client ID and secret.
- **Authentication → Emails:** the built-in sender is heavily rate-limited (testing only). For real users, add custom SMTP (for example Resend's free tier).
- **Never** put the secret key (`sb_secret_…`) or the database password in this repo or the front end.
