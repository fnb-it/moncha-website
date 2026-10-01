# Project-CLI 🚀
> **Autonomous Multi-Agent Software Development Lifecycle (SDLC) Platform**

`Project-cli` is an AI-powered command-line platform that automates the entire software engineering lifecycle—from initial requirements gathering and system architecture to coding, testing, and continuous deployment through a coordinated team of specialized AI agents.

---

## 🌟 Key Features

- **End-to-End SDLC Automation**: Orchestrates the software process from a raw prompt to a fully tested, runnable application.
- **Role-Specialized AI Agents**:
  - 📋 **Product Manager (PM)**: Gathers requirements, defines personas, and generates structured PRDs with Gherkin acceptance criteria.
  - 🏛️ **System Architect**: Designs system topology, selects tech stacks, creates database schemas, and writes OpenAPI contracts.
  - 🧭 **Tech Lead**: Deconstructs architecture into a Directed Acyclic Graph (DAG) of isolated tasks (`tasks.json`).
  - 💻 **Developer Agent**: Implements code following Test-Driven Development (TDD) principles.
  - 🧪 **QA & Self-Healing Runner**: Executes code in an isolated sandbox, captures error stack traces, and loops with developers to resolve failures.
  - 🛡️ **Code Reviewer & Security**: Performs static analysis, secret scanning, and architecture compliance checks.
- **Deterministic Sandboxed Execution**: Executes builds, tests, and linters in isolated environments (Subprocesses / Docker / E2B) rather than relying on ungrounded AI assumptions.
- **Artifact-Driven State Machine**: Inter-agent communication is governed by structured, verifiable documents rather than uncontrolled chat streams.
- **Human-in-the-Loop (HITL) Gates**: Configurable approval checkpoints before architecture sign-off or production deployment.

---

## 🏗️ High-Level Architecture

```mermaid
flowchart TD
    User([User / Stakeholder]) -->|Idea / Brief| PM[1. Product Manager Agent]
    PM -->|PRD.md & User Stories| SA[2. System Architect Agent]
    SA -->|Architecture.md, Schemas, API Specs| TL[3. Tech Lead Agent]
    TL -->|Task DAG (tasks.json)| DEV[4. Developer Agent]
    DEV -->|Code & Unit Tests| SANDBOX[5. Execution Sandbox]
    SANDBOX -->|Pass/Fail Stack Traces| DEV
    SANDBOX -->|Build Success| QA[6. QA & Code Reviewer]
    QA -->|Fix Requests| DEV
    QA -->|Approved PR| DEVOPS[7. DevOps / Release Agent]
```

---

## 🚀 Quickstart

### Prerequisites
- Node.js 20+ / Python 3.11+
- Git
- Docker (optional, for fully isolated sandboxing)
- API Keys for supported LLMs (e.g., `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/project-cli.git
cd project-cli

# Install dependencies
npm install  # or poetry install
```

### Configuration

Create a `.env` file in the root directory:

```bash
GEMINI_API_KEY=your_gemini_api_key
DEFAULT_MODEL=gemini-2.5-pro
SANDBOX_MODE=local  # Options: local | docker | e2b
AUTO_APPROVE_PRD=false
```

---

## 💻 CLI Usage

```bash
# 1. Initialize a new project and start requirements discovery
project-cli init "Build a modern real-time chat application with WebSocket support"

# 2. Run the interactive planning and architecture phase
project-cli plan

# 3. Execute the coding and automated testing loop
project-cli build

# 4. Run the QA review and generate the final audit report
project-cli review

# 5. Run full autonomous end-to-end mode
project-cli run --all --prompt "Create a URL shortener service with Redis caching"
```

---

## 📂 Project Structure

```
project-cli/
├── README.md               # Project documentation
├── AGENTS.md               # AI agent operating rules & guardrails
├── ARCHITECTURE.md         # Detailed technical design & state machine
├── CONTRIBUTING.md         # Contribution guidelines & Git workflows
├── ROADMAP.md              # Milestones & planned capabilities
├── CHANGELOG.md            # Release & version history
├── SECURITY.md             # Security policy & sandbox isolation
├── docs/                   # Templates & engineering standards
│   ├── CODING_STANDARDS.md
│   ├── PRD_TEMPLATE.md
│   ├── ARCHITECTURE_TEMPLATE.md
│   └── TASK_SPEC_TEMPLATE.md
└── src/                    # Source code (Orchestrator, Agents, Sandbox)
```

---

## 🤝 Contributing

Contributions are welcome! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before submitting pull requests.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
