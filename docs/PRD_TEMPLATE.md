# Product Requirements Document Template (`docs/PRD_TEMPLATE.md`)

> **Instruction for BA / Product Manager Agent**: Use this structured template when generating `docs/prd.md` during the Requirements Discovery phase.

---

# Product Requirements Document (PRD): [Project Name]

## 1. Executive Summary & Problem Statement
- **Problem Statement**: What problem does this application solve, and why does it matter?
- **Target Audience / Personas**: 
  - Primary User / Persona 1
  - Secondary User / Persona 2
- **Value Proposition**: Core benefit provided to end users.

---

## 2. Goals & Success Metrics
- **Primary Goals**: Key objectives for the MVP.
- **Key Performance Indicators (KPIs)**:
  - Metric 1 (e.g. latency, conversion, isolation rate)
  - Metric 2

---

## 3. Scope & Boundary Definitions
- **In-Scope (MVP)**:
  - Feature 1
  - Feature 2
- **Out-of-Scope (Deferred to Future Versions)**:
  - Feature X (deferred)
  - Feature Y (deferred)

---

## 4. User Stories & Acceptance Criteria (Gherkin Format)

### US-001: [User Story Title]
- **As a**: [Role]
- **I want to**: [Action]
- **So that**: [Benefit]

#### Acceptance Criteria
```gherkin
Scenario: [Happy Path Scenario]
  Given [Precondition]
  When [Action taken]
  Then [Expected result]
  And [Additional assertion]

Scenario: [Error / Edge Case Scenario]
  Given [Precondition]
  When [Invalid action taken]
  Then [Proper error response returned]
```

---

## 5. Security & Compliance Requirements (20-Point Checklist Mapping)
- **Authentication & Auth**: Server-side auth, role boundaries, password hashing.
- **Data Protection**: Encryption at rest/transit, Row-Level Security (RLS) policies.
- **Abuse Prevention**: Rate limits, input schemas, bot protection.

---

## 6. High-Level Release Roadmap
- **Phase 1 (MVP)**: Core features and foundational security.
- **Phase 2 (Enhancements)**: Advanced integrations and secondary features.
- **Phase 3 (Scale)**: Optimization, background workers, and caching.
