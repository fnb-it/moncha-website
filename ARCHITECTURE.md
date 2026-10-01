# Technical Architecture (`ARCHITECTURE.md`)

## 1. System Overview

`Project-cli` is designed as an **Artifact-Driven Multi-Agent State Machine**. Instead of loose conversational chatter between AI models, each agent functions as a specialized processing node that reads structured inputs and emits strongly-typed artifacts.

```mermaid
graph TD
    subgraph Upstream [1. Requirements & Design]
        A[User Input / Prompt] --> PM[Product Manager Agent]
        PM -->|PRD.md| ARCH[System Architect Agent]
        ARCH -->|Architecture.md & Schemas| TL[Tech Lead Agent]
    end

    subgraph Midstream [2. Task Orchestration & Code]
        TL -->|Task DAG: tasks.json| ORCH[Graph Orchestrator]
        ORCH -->|Dispatch Atomic Task| DEV[Developer Agent]
        DEV -->|Source Code & Tests| SANDBOX[Execution Sandbox Engine]
    end

    subgraph Downstream [3. Verification, Security & Delivery]
        SANDBOX -->|Runtime / Test Failure| DEV
        SANDBOX -->|Tests Pass (Exit 0)| SEC[Security Verification Gate\n(20-Point Modern Web Checklist)]
        SEC -->|Security Violation / Failure| DEV
        SEC -->|Passed Security Audit| QA[QA & Code Reviewer]
        QA -->|Review Comments / Edge Cases| DEV
        QA -->|Approved| RELEASE[Release / Delivery Agent]
    end
```

---

## 2. Core Architectural Components

### A. State Orchestrator (`src/core/orchestrator.ts`)
The Orchestrator coordinates the execution flow using a state graph pattern:
- **Global State**: Holds current phase, active task ID, artifact registry, and execution logs.
- **Task DAG Engine**: Resolves task dependencies so independent tasks can run in parallel, while dependent tasks wait for prerequisite completion.
- **Human-in-the-Loop (HITL) Interceptors**: Pauses graph execution at designated checkpoints (e.g. after PRD generation or prior to production deploy) for human review and approval.

### B. Agent Nodes (`src/agents/`)
Each agent is implemented with:
1. **System Prompt & Role Definition**: Narrowly scoped persona and explicit output constraints.
2. **Input Contract**: Strictly validated using schemas (e.g., Zod or Pydantic).
3. **Tool Set**: Role-specific tools (e.g., Developer Agent gets file read/write and test tools; PM gets interview and markdown generation tools).
4. **Output Validator**: Enforces schema conformance on output before state transitions.

```
Agent Node Lifecycle:
State In -> Context Pruning -> LLM Inference (Tool Calls) -> Schema Validation -> State Out
```

### C. Execution Sandbox Engine (`src/sandbox/`)
Deterministic verification requires running code outside the LLM:
- **Local Runner**: Lightweight subprocess execution with timeout and memory caps.
- **Docker Sandbox**: Containerized execution with volume mounts and network controls.
- **Remote Sandbox (E2B / Cloud)**: Ephemeral cloud micro-VMs for isolated execution.

### D. Artifact Registry
Every key phase produces an immutable document stored in the workspace:
- `docs/prd.md`: Functional specs, user stories, acceptance criteria.
- `docs/architecture.md`: System topology, database DDL, API contracts.
- `docs/tasks.json`: Graph of atomic coding tasks.
- `docs/audit_report.md`: QA and security findings.

---

## 3. Agent Specifications & Inter-Agent Contracts

| Agent | Input Artifact | Output Artifact | Key Tools |
| :--- | :--- | :--- | :--- |
| **Product Manager** | User prompt / interview | `docs/prd.md` | `ask_user`, `write_prd` |
| **Architect** | `docs/prd.md` | `docs/architecture.md`, `openapi.yaml` | `view_file`, `web_search`, `write_architecture` |
| **Tech Lead** | `docs/architecture.md` | `docs/tasks.json` | `create_task_dag`, `estimate_complexity` |
| **Developer** | Task Card + Relevant Files | Code changes & Unit tests | `read_file`, `write_file`, `replace_content` |
| **QA / Tester** | Modified code + Test specs | Test execution log / pass rate | `run_test_suite`, `generate_edge_cases` |
| **Reviewer** | Git diff + PRD criteria | `docs/audit_report.md` | `git_diff`, `security_scan`, `approve_pr` |

---

## 4. Self-Healing Feedback Loop

When a Developer Agent writes code, it is immediately tested:

```mermaid
sequenceDiagram
    participant TL as Tech Lead / Orchestrator
    participant DEV as Developer Agent
    participant SB as Sandbox Engine
    participant QA as QA Agent

    TL->>DEV: Dispatch Task (e.g. TASK-003)
    DEV->>DEV: Write test file (test_auth.ts)
    DEV->>DEV: Write implementation (auth.ts)
    DEV->>SB: Execute `npm test -- auth.test.ts`
    alt Tests Fail
        SB-->>DEV: Return STDOUT / STDERR + Stack Trace
        DEV->>DEV: Analyze failure & fix code
        DEV->>SB: Re-run tests
    else Tests Pass
        SB-->>QA: Send diff + Green test status
        QA->>QA: Static analysis & Security audit
        QA-->>TL: Task Complete
    end
```

---

## 5. Security & Isolation Model

- **Least Privilege Tools**: Agents only receive tools strictly necessary for their phase.
- **Sandboxed Execution**: Code written by agents is never executed directly in unrestricted root contexts.
- **Secret Redaction**: Environment variables and keys are filtered out of error logs and LLM prompts.

---

## 6. Mandatory Modern Web Application Security Checklist

Before any task or module passes the **Security Verification Gate**, it must adhere to the 20 fundamental security rules:

| # | Security Rule | Description & Enforcement | Responsible Agent(s) |
|---|---|---|---|
| 1 | **Hide API keys** | Store keys strictly in server-side environment variables (`.env`). Never leak into frontend builds. | Frontend / Backend Dev |
| 2 | **Purge git secrets** | Pre-commit/CI secret scanning (e.g. `gitleaks`, `git-secrets`). Prevent `.env` or credential commits. | DevOps / QA |
| 3 | **Use public DB key safely** | Frontend clients only receive restricted public keys (e.g. Supabase anon key); service keys stay server-side. | Architect / Backend Dev |
| 4 | **Enable Row-Level Security (RLS)** | Mandatory database RLS policies on all user/tenant tables to prevent unauthorized cross-tenant data access. | Architect / Backend Dev |
| 5 | **Encrypt sensitive data** | AES-256/TLS encryption for sensitive data at rest and in transit. | Backend Dev / DevOps |
| 6 | **Enforce server-side auth** | Validate JWT/session tokens on every incoming request. Never trust client-supplied user IDs or role claims. | Backend Dev |
| 7 | **Lock record access** | Enforce RBAC/ABAC authorization checks to verify user ownership before performing read/write mutations. | Backend Dev |
| 8 | **Block field tampering** | Strip non-whitelisted fields from request bodies (prevent Mass Assignment via strict DTO validation). | Backend Dev |
| 9 | **Secure session cookies** | Set `HttpOnly`, `Secure`, and `SameSite=Strict` (or `Lax`) flags on all authentication cookies. | Backend Dev |
| 10 | **Hash passwords** | Use slow, salted modern hashing algorithms (Argon2id or bcrypt with min. work factor 12). | Backend Dev |
| 11 | **Rate limit login** | Apply IP- and account-based rate limiting on login, registration, and password reset endpoints. | Backend Dev / DevOps |
| 12 | **Add bot protection** | Implement CAPTCHA (e.g., Turnstile, reCAPTCHA) or proof-of-work/rate-throttling on public sign-up/forms. | Frontend / Backend Dev |
| 13 | **Parameterize queries** | Always use ORM/parameterized queries to prevent SQL/NoSQL injection vulnerabilities. | Backend Dev |
| 14 | **Validate all inputs** | Enforce schema validation (e.g. Zod, Joi, Pydantic) on all incoming payload boundaries. | Frontend / Backend Dev |
| 15 | **Escape user content** | Sanitize and context-encode dynamic user content in UI to eliminate Cross-Site Scripting (XSS). | Frontend Dev |
| 16 | **Restrict file upload** | Validate file extensions and magic bytes, enforce size limits, and store in isolated object storage with randomized non-executable names. | Backend Dev / DevOps |
| 17 | **Trim API response** | Use response serialization/DTOs to strip sensitive fields (passwords, salts, internal IDs, tokens) from API outputs. | Backend Dev |
| 18 | **Add security headers** | Inject standard headers (`CSP`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `HSTS`, `Referrer-Policy`). | DevOps / Backend Dev |
| 19 | **Force HTTPS on production** | Reject unencrypted HTTP traffic and enforce HTTP Strict Transport Security (`HSTS`). | DevOps |
| 20 | **Scan dependencies** | Run automated vulnerability audits (`npm audit`, `pip-audit`, Snyk) on all third-party libraries before release. | DevOps / QA |
