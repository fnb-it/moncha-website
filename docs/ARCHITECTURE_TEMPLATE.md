# Architecture Design Document Template (`docs/ARCHITECTURE_TEMPLATE.md`)

> **Instruction for Architect Agent**: Use this structured template when generating `docs/architecture.md` during the System Design phase.

---

# System Architecture: [Project Name]

## 1. System Topology & Architecture Overview
*Provide a concise architectural overview and Mermaid diagram illustrating component interactions.*

```mermaid
graph TD
    Client[Client / Consumer] --> API[API Gateway / Controller Layer]
    API --> Service[Core Business Logic Service]
    Service --> Repo[Data Access / Repository Layer]
    Repo --> DB[(Database / Persistence)]
```

---

## 2. Technology Stack Selection & Rationale

| Component | Technology / Library | Version | Rationale |
| :--- | :--- | :--- | :--- |
| **Runtime** | TypeScript / Node.js | v20 LTS | Strong typing, active ecosystem |
| **Framework** | Express / Fastify / Nest | Latest | High performance, lightweight routing |
| **Database** | SQLite / PostgreSQL | Latest | Relational integrity, ACID compliance |
| **ORM / Query** | Prisma / Drizzle / Kysely | Latest | Type-safe queries, migration support |
| **Testing** | Vitest / Jest | Latest | Fast execution, ESM support |

---

## 3. Directory & File Structure
```
src/
├── controllers/       # HTTP / CLI request handlers
├── services/          # Pure business logic
├── repositories/      # Database queries and persistence
├── models/            # Entity models & Zod validation schemas
├── middlewares/       # Auth, error handling, logging
└── config/            # Environment configurations
```

---

## 4. Data Models & Schemas

### Database Entity Relationship Diagram (ERD)
```mermaid
erDiagram
    USER ||--o{ POST : writes
    USER {
        string id PK
        string email UK
        string password_hash
        datetime created_at
    }
    POST {
        string id PK
        string user_id FK
        string title
        string content
        datetime created_at
    }
```

---

## 5. API / Interface Contracts

### Endpoint: `POST /api/v1/resource`
- **Description**: Create a new resource record.
- **Request Body**:
  ```json
  {
    "title": "string (min: 3, max: 100)",
    "description": "string (optional)"
  }
  ```
- **Response `201 Created`**:
  ```json
  {
    "id": "uuid-v4",
    "title": "Sample Title",
    "createdAt": "2026-08-26T14:00:00Z"
  }
  ```

---

## 6. Architecture Decision Records (ADRs)

### ADR-001: [Title of Decision]
- **Status**: [Accepted / Proposed]
- **Context**: [Why did we need to make this decision?]
- **Decision**: [What did we choose?]
- **Consequences**: [Trade-offs, positive and negative implications]
