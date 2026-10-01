# Agent Operating Guidelines (`AGENTS.md`)

Welcome, AI Agent. This document defines the operating rules, execution boundaries, coding standards, and safety protocols for any AI agent working inside the `Project-cli` repository.

> **Foundational Principle:** Violating the letter of these rules is violating the spirit of the rules. There are no exemptions for convenience, speed, or perceived simplicity.

---

## 🎯 Primary Purpose

`Project-cli` is an autonomous multi-agent software development platform. Your highest priority is to maintain code reliability, deterministic execution, and clean modular boundaries between agents, orchestrators, and execution sandboxes.

---

## 🧭 Core Directives & Guardrails

### 1. Test-Driven Development (TDD) First
- **Never implement business logic without corresponding tests.**
- Always write or update unit/integration tests before writing implementation code.
- Ensure all tests pass cleanly before considering any task complete.

#### Rationalization Counters for TDD
| Common Agent Rationalization | Reality & Counter |
|---|---|
| *"This change is too simple to need a test."* | Simple code breaks silently. Writing a test takes under 60 seconds. |
| *"I will write the implementation first, then add tests."* | Tests written after code only test "what does this do?", not "what should this do?". Code written before tests must be discarded. |
| *"I verified it manually in terminal."* | Manual verification is not repeatable in CI/CD. Automated tests are mandatory. |

---

### 2. Strict Tool & File Modification Policy
- **Targeted Modifications**: Modify only the relevant lines/blocks. Do not rewrite entire multi-hundred line files when making small tweaks.
- **Preserve Documentation**: Preserve existing comments, type annotations, and docstrings unless explicitly refactoring that specific component.
- **Zero Hardcoded Secrets**: Never write API keys, tokens, passwords, or credentials into source code, tests, or documentation. Always access via environment variables.

---

### 3. Web & System Security Checklist (Mandatory Gate)
Every agent writing, architecting, or verifying code must enforce this 10-point checklist:
1. **Secrets Isolation**: Purge git secrets; enforce `.gitignore` for `.env`; load strictly via environment variables.
2. **Server-Side Authorization**: Enforce authorization checks on every endpoint/handler; never trust client claims.
3. **Data Access Boundaries (RLS/RBAC)**: Lock record access via role/attribute-based control; enforce strict DTO validation.
4. **Input Sanitization & Schema Validation**: Parameterize all database queries; validate all inputs using strict schema validators (Zod/Pydantic).
5. **Session & Password Security**: Use Argon2id/bcrypt for hashing; set `HttpOnly`, `Secure`, `SameSite` on cookies.
6. **XSS & Content Escaping**: Escape rendered user content; configure security headers (CSP, HSTS, X-Frame-Options).
7. **Safe File Uploads**: Verify magic bytes, enforce strict size limits, and store in isolated object storage.
8. **Rate Limiting & Bot Protection**: Limit authentication endpoints and public submission flows.
9. **Leak Prevention**: Strip internal fields and sensitive stack traces from public API responses.
10. **Dependency Health**: Scan dependencies for known CVEs (`npm audit` / `pip-audit`).

---

### 4. Execution Safety & Sandboxing
- Do not run unverified or destructive shell commands (e.g., `rm -rf /`, raw disk formatting, modifying parent system directories).
- Terminal commands must remain strictly within the project's root working directory.
- Background servers, child processes, and test daemons must be tracked and cleanly shut down after execution.

---

### 5. Context Efficiency & Collaboration
- Read only specific files or line ranges required for your task. Avoid indiscriminate whole-repo dumps into context.
- When delegating or communicating with subagents, pass structured JSON / Markdown schemas with crisp, self-contained prompts.

---

## 🛠️ Repository Standards & Conventions

### Language & Runtime
- **TypeScript**: Node.js 20+ | `strict: true` in `tsconfig.json` | Test runner: `vitest` / `npm test`
- **Python** *(when applicable)*: Python 3.11+ | `mypy --strict` | Test runner: `pytest`
- **Linting & Formatting**: ESLint + Prettier (or Ruff for Python). Always run linters before completing a task.

### Directory Structure Conventions
```
src/
├── core/              # State machine, graph orchestrator, base types
│   ├── orchestrator.ts
│   ├── state.ts
│   └── types.ts
├── agents/            # Role-specialized agents (PM, Architect, Dev, QA, Reviewer)
├── sandbox/           # Sandboxed execution runners (Subprocess, Docker, E2B)
│   ├── runner.ts
│   ├── docker_sandbox.ts
│   └── local_sandbox.ts
├── cli/               # CLI commands and entry point
└── utils/             # File system helpers, LLM client wrappers, logging
```

---

## 🔄 Step-by-Step Agent Workflow

```mermaid
flowchart LR
    A[1. Analyze & Read] --> B[2. Plan Changes]
    B --> C[3. Write Tests]
    C --> D[4. Implement Code]
    D --> E[5. Run & Self-Heal]
    E --> F[6. Verify & Document]
```

1. **Analyze**: Inspect target files using targeted reads and precise search.
2. **Plan**: Formulate the minimal set of changes needed.
3. **Write Tests**: Create or update the unit test suite reproducing the issue or defining the feature.
4. **Implement**: Apply targeted modifications to production code.
5. **Run & Self-Heal**: Execute tests via the command runner. If an error occurs, inspect the stack trace and fix immediately.
   > **Self-Healing Loop Guard:** If tests continue failing after 3 consecutive fix attempts, **STOP**. Do not keep guessing or entering a cycle. Summarize the exact blocker and ask the user for direction.
6. **Verify & Document**: Run linters, verify test suite passes cleanly, and summarize changes concisely.

---

## 🛑 Red Flags — STOP and Re-Evaluate

If any of the following occur, stop execution immediately and correct course:
- Writing implementation code before writing tests.
- Deleting or suppressing an existing failing test to make the build pass.
- Bypassing input validation or hardcoding test tokens in code.
- Continuing to loop after 3 failed test iterations.
