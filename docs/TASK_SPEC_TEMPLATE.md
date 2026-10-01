# Task Specification & DAG Template (`docs/TASK_SPEC_TEMPLATE.md`)

> **Instruction for Tech Lead Agent**: Use this structure to generate `docs/tasks.json` and task detail cards during the Task Decomposition phase.

---

# Task Specification Format

The task breakdown is stored as an array of discrete, atomic task objects in `docs/tasks.json`.

```json
[
  {
    "id": "TASK-001",
    "title": "Setup project configuration and base dependencies",
    "description": "Initialize package.json, TypeScript config, and testing framework.",
    "status": "pending",
    "dependencies": [],
    "affected_files": [
      "package.json",
      "tsconfig.json",
      "vitest.config.ts"
    ],
    "acceptance_criteria": [
      "TypeScript compiles with zero errors under strict mode",
      "`npm test` runs cleanly"
    ],
    "estimated_complexity": "low"
  },
  {
    "id": "TASK-002",
    "title": "Implement User Database Schema & Repository",
    "description": "Create SQLite schema and user CRUD repository methods.",
    "status": "pending",
    "dependencies": ["TASK-001"],
    "affected_files": [
      "src/db/schema.sql",
      "src/repositories/user_repository.ts",
      "tests/repositories/user_repository.test.ts"
    ],
    "acceptance_criteria": [
      "All CRUD operations for User entity are covered by unit tests",
      "Repository handles duplicate email error gracefully"
    ],
    "estimated_complexity": "medium"
  }
]
```

---

## 📋 Task Card Markdown Format (for Developer Agent prompts)

When the Orchestrator assigns a task to a Developer Agent, it extracts the task object into this markdown prompt:

```markdown
# Current Assigned Task: [TASK-ID] - [Task Title]

## Description
[Detailed description of what needs to be implemented]

## Prerequisites & Dependencies
- Completed Tasks: [List of completed dependent task IDs]

## Target Files
- [NEW] `src/path/to/new_file.ts`
- [MODIFY] `src/path/to/existing_file.ts`
- [TEST] `tests/path/to/test_file.test.ts`

## Acceptance Criteria
- [ ] Criterion 1 (Derived from PRD)
- [ ] Criterion 2 (Unit tests pass with 100% assertions green)
- [ ] Strict types enforced, zero linter warnings

## Instructions for Developer Agent:
1. Write the test cases first in the `tests/` path according to the acceptance criteria.
2. Implement the minimal code in `src/` to satisfy the tests.
3. Run the test command to verify.
```
