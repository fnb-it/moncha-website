# Security Policy (`SECURITY.md`)

## 🛡️ Supported Versions

We release security patches for the following versions of `Project-cli`:

| Version | Supported          |
| :--- | :--- |
| 0.1.x (Current) | :white_check_mark: |
| < 0.1.0 | :x: |

---

## 🔒 Security Principles for Autonomous AI Execution

Because `Project-cli` autonomously executes generated code and interacts with system tools, strict security layers are enforced:

### 1. Sandbox Isolation
- AI-generated code should always run inside an isolated execution environment (Subprocess with non-elevated permissions, Docker container, or disposable micro-VM).
- File system access is restricted to the active project workspace root. System folders (`/etc`, `C:\Windows`, root directories) are strictly off-limits.

### 2. Secret Redaction & Protection
- The execution engine automatically redacts known secret patterns (e.g. `*_API_KEY`, tokens, passwords, private keys) from STDOUT/STDERR logs before feeding them back to LLM context windows.
- Secrets must never be stored in Git repositories or committed files.

### 3. Command Allowlisting & Destructive Action Prevention
- Destructive shell commands (e.g., recursive deletion of non-workspace directories, network packet sniffing, disk partitioning) are blocked by the tool execution security interceptor.

### 4. Prompt Injection Defense
- Untrusted user input or scraped web content is sanitized before injection into downstream agent prompts to prevent jailbreaks and task hijacking.

---

## 🌐 Modern Web Application Security Checklist (Mandatory Gate)

All autonomous code generation, system architecture, and deployment configurations must satisfy the **20-Point Web Security Checklist** before passing the Security Gate:

1. **Hide API keys**: Store keys exclusively in server environment variables (`.env`). Never bundle private keys or secret tokens into client-side JS bundles.
2. **Purge git secrets**: Pre-commit and CI tooling (e.g. `gitleaks`, `git-secrets`) must prevent committing `.env` files or hardcoded credentials into Git history.
3. **Use public DB keys safely**: Frontend clients may only consume restricted public keys (e.g., Supabase anon key); privileged service role keys must remain server-side.
4. **Enable Row-Level Security (RLS)**: Enforce RLS policies at the database layer (PostgreSQL/Supabase) to strictly segregate tenant and user records.
5. **Encrypt sensitive data**: Encrypt all sensitive data at rest (AES-256 / column-level encryption) and in transit (TLS 1.3).
6. **Enforce server-side auth**: Never trust client-declared claims or user IDs. Verify JWTs, sessions, and roles server-side on every protected endpoint.
7. **Lock record access**: Implement strict RBAC/ABAC authorization to verify that the requesting subject owns or is permitted to manipulate the target entity.
8. **Block field tampering**: Enforce strict DTO validation / whitelist schemas to prevent Mass Assignment and unauthorized property mutations.
9. **Secure session cookies**: Set `HttpOnly`, `Secure`, and `SameSite=Strict` (or `Lax`) flags on all authentication and session cookies.
10. **Hash passwords**: Use modern adaptive hashing algorithms (Argon2id or bcrypt with appropriate cost factor; never MD5/SHA-256).
11. **Rate limit login**: Protect authentication endpoints (`/login`, `/register`, `/forgot-password`) against brute force via IP and account-level rate limiters.
12. **Add bot protection**: Require CAPTCHA or cryptographic proof-of-work challenges on public registration and lead generation endpoints.
13. **Parameterize queries**: Use parameterized SQL/ORM statements exclusively to neutralize SQL and NoSQL injection vulnerabilities.
14. **Validate all inputs**: Perform strict runtime schema validation (Zod, Joi, Pydantic) on request bodies, query strings, and path parameters.
15. **Escape user content**: Context-encode and sanitize user-generated inputs rendered in the DOM to prevent Cross-Site Scripting (XSS).
16. **Restrict file upload**: Validate file headers/magic bytes, enforce strict size quotas, randomize file names, and store uploads in isolated object buckets without execution permissions.
17. **Trim API response**: Never expose raw database entities. Use output DTOs/serializers to strip passwords, password hashes, salts, and internal metadata.
18. **Add security headers**: Configure baseline security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security`, `Referrer-Policy`).
19. **Force HTTPS on production**: Reject plaintext HTTP traffic and mandate HTTPS with HTTP Strict Transport Security (`HSTS`).
20. **Scan dependencies**: Run automated dependency vulnerability scans (`npm audit`, `pip-audit`, Snyk) on third-party packages before generating release candidates.

---

## 🚨 Reporting a Vulnerability

If you discover a security vulnerability within `Project-cli`, please **do NOT report it in public GitHub issues**.

Instead, report security issues via:
- **Email**: `security@project-cli.local` (or designated maintainer email)
- **Security Advisory**: Submit a private advisory on GitHub via `Security > Report a vulnerability`.

Please include:
1. Description of the vulnerability.
2. Steps to reproduce the issue (proof-of-concept script or prompt).
3. Potential impact.

We will acknowledge receipt within 48 hours and work with you to coordinate a responsible disclosure timeline.
