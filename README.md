# ✨ AI Customer Support Platform

<p align="center">
  <strong>An AI-assisted customer support workspace built for faster, smarter, and more organized support operations.</strong>
  <br />
  Manage conversations, empower support agents, and turn your knowledge base into actionable answers — while keeping people in control.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react" />
  <img alt="FastAPI" src="https://img.shields.io/badge/API-FastAPI-009688?logo=fastapi" />
  <img alt="Python" src="https://img.shields.io/badge/Python-3.12-3776AB?logo=python" />
  <img alt="Supabase" src="https://img.shields.io/badge/Database-Supabase-3ECF8E?logo=supabase" />
  <img alt="Docker" src="https://img.shields.io/badge/Deployment-Docker-2496ED?logo=docker" />
</p>

---

## 🚀 Overview

AI Customer Support Platform is a modern help-desk application inspired by products such as Intercom and Zendesk. It brings customer conversations, team workflows, knowledge management, and AI assistance together in one workspace.

The platform is designed around a simple principle: **AI should help support teams make better decisions — not take control away from them.** AI can classify tickets, surface relevant knowledge, identify risk, and suggest responses, while agents remain responsible for customer-facing decisions.

The application is a standalone customer-support product. Its Support data is isolated in the dedicated `support` Supabase schema.

## 🎬 Product demos

Watch the role-based walkthroughs directly below. Each video has playback controls, so you can play, pause, and seek without leaving the README.

### Admin

https://github.com/user-attachments/assets/fd3f64f7-874e-49c9-b259-562bfcbf0436

### Customer 

https://github.com/user-attachments/assets/c37c68a0-a9a3-49b0-9545-35133e3f775e

### Support Agent

https://github.com/user-attachments/assets/99867dfd-09da-4553-870e-6e7199a02c48


## ✨ Key capabilities

### 🎫 Ticketing & shared inbox
- Centralized agent inbox and ticket workspace.
- Ticket creation and lifecycle management.
- Status, priority, category, and assignment management.
- Conversation threads with public replies and internal notes.
- Secure ticket transfers and assignment history.
- Customer portal for creating tickets and following conversations.

### 🤖 AI-powered support assistance
- AI-generated reply suggestions with human approval.
- Ticket classification and sentiment analysis.
- Priority and escalation-risk signals.
- Conversation summaries and agent copilot assistance.
- Similar-ticket discovery and duplicate-ticket management.
- Intelligent routing recommendations — agents confirm routing decisions.

### 📚 Knowledge management & retrieval
- Manage knowledge-base content from the support workspace.
- Retrieve relevant knowledge using semantic/RAG search.
- Use knowledge context to support more relevant agent responses.
- Optional web research through Tavily integration.

### 📊 Operations & team management
- Team and agent management.
- Role-aware dashboards for support operations.
- Support analytics and performance insights.
- SLA monitoring and escalation management.

## 🧭 Product principles

- **Human-in-the-loop AI:** AI suggestions are reviewed before they become customer-facing actions.
- **Secure by design:** Role-aware access and Supabase Row Level Security help protect customer and support data.
- **Clear separation of concerns:** The Support platform uses its own schema and application modules.
- **Operational visibility:** Ticket ownership, status, and handoffs are explicit and traceable.

## 🏗️ Architecture & technology

| Layer | Technology |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript |
| UI & styling | Tailwind CSS, reusable UI components, Framer Motion |
| Data fetching | TanStack Query |
| Backend API | Python 3.12, FastAPI, Pydantic |
| Database & authentication | Hosted Supabase |
| AI & retrieval | Configurable AI providers, LangChain, Hugging Face/Jina integrations |
| Web research | Tavily (optional) |
| Containers | Docker, Docker Compose |

### Repository layout

```text
.
├── apps/
│   ├── backend-ai/
│   │   ├── app/
│   │   │   ├── core/           # Configuration, auth and shared infrastructure
│   │   │   └── features/       # Support and AI feature modules
│   │   ├── Pipfile
│   │   └── Dockerfile
│   └── frontend/
│       ├── src/
│       │   └── app/            # Next.js App Router pages and layouts
│       ├── public/
│       └── .env.example
├── Dockerfile                  # Frontend production image
├── docker-compose.yml
├── package.json
└── README.md
```

## 👥 Application roles

| Role | Main responsibilities |
| --- | --- |
| **Admin** | Manage support operations, teams, and platform-level settings and insights. |
| **Support Agent** | Work assigned tickets, collaborate internally, respond to customers, and use AI assistance. |
| **Customer** | Create tickets, view their own support requests, and exchange public messages with the support team. |

Access to support data is enforced through backend authorization and database-level policies. Customers only receive public conversation messages and cannot access internal notes or assignment history.

---

## ⚡ Getting started

You can run the application locally for development or use Docker Compose for a containerized frontend/backend setup.

### Prerequisites

- Node.js 22+
- Python 3.12
- Pipenv
- A configured Supabase project with the Support schema
- Docker Desktop / Docker Engine with Docker Compose v2 (for containerized setup)

### 1. Clone the repository

```bash
https://github.com/amirshekarrizdev99-dev/ShZ-AI-Customer-Support.git

```

### 2. Configure environment variables

Create the backend environment file:

```bash
cp apps/backend-ai/.env.example apps/backend-ai/.env
```

PowerShell:

```powershell
Copy-Item apps/backend-ai/.env.example apps/backend-ai/.env
```

Configure the values required by your environment:

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase anon/public key |
| `AI_PROVIDER` | Selected AI provider |
| `AI_MODEL` | Model identifier |
| `OPENROUTER_API_KEY` | OpenRouter access (if used) |
| `HF_TOKEN` | Hugging Face access (if used) |
| `JINA_API_KEY` | Jina integration (if used) |
| `TAVILY_API_KEY` | Tavily web search (if used) |
| `FRONTEND_ORIGIN` | Allowed frontend origin, usually `http://localhost:3000` |

Create the frontend environment file:

```bash
cp apps/frontend/.env.example apps/frontend/.env.local
```

PowerShell:

```powershell
Copy-Item apps/frontend/.env.example apps/frontend/.env.local
```

Set:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_AI_API_URL=http://localhost:8000
```

> **Security:** Never commit real environment files, service-role keys, provider secrets, or other credentials. Only use the Supabase anon key in browser-exposed `NEXT_PUBLIC_*` variables.

### 3. Start the backend

In a terminal:

```bash
cd apps/backend-ai
pipenv install --dev
pipenv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API health endpoint is available at:

```text
http://localhost:8000/api/v1/health
```

### 4. Start the frontend

Open a second terminal at the repository root:

```bash
npm ci
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 🐳 Run with Docker Compose

Docker Compose starts the frontend and backend as separate containers. **Supabase remains hosted externally** — the Compose setup does not start a database container or run database migrations.

After configuring both environment files as described above, run this command from the repository root:

```bash
docker compose --env-file apps/frontend/.env.local up --build -d
```

Open the application:

| Service | Local URL |
| --- | --- |
| Frontend | http://localhost:3000 |
| Backend health | http://localhost:8000/api/v1/health |

If port `3000` is already in use, add this to `apps/frontend/.env.local`:

```dotenv
FRONTEND_PORT=3001
FRONTEND_ORIGIN=http://localhost:3001
```

Then recreate the services:

```bash
docker compose --env-file apps/frontend/.env.local up --build -d
```

Open **http://localhost:3001**.

### Docker commands

Run these from the repository root. Include the same `--env-file` option so Compose can resolve frontend build arguments and port settings.

```bash
# Check service status
docker compose --env-file apps/frontend/.env.local ps

# Follow all service logs
docker compose --env-file apps/frontend/.env.local logs -f

# Follow backend logs only
docker compose --env-file apps/frontend/.env.local logs -f backend

# Follow frontend logs only
docker compose --env-file apps/frontend/.env.local logs -f frontend

# Stop and remove containers and network
docker compose --env-file apps/frontend/.env.local down
```

**Docker implementation notes**
- Frontend public environment variables are supplied as build arguments; rebuild the frontend after changing them.
- Backend secrets are loaded at runtime from `apps/backend-ai/.env`.
- The frontend waits for the backend health check before starting.
- Both production containers run as non-root users.
- The browser-facing API URL must be reachable by the browser. Do not set `NEXT_PUBLIC_AI_API_URL` to `http://backend:8000`; Docker service names are only resolvable inside the Compose network.
- Stopping Compose does not affect the hosted Supabase project.

---

## 🔐 Data isolation & security

The platform uses a dedicated Supabase schema named `support`. It is intentionally separated from unrelated application schemas.

Security controls include:
- Role-aware access for admins, agents, and customers.
- Row Level Security policies for support data.
- Customer access limited to their own tickets and public messages.
- Internal notes restricted to authorized support users.
- Protected ticket assignment and transfer operations.
- Backend authentication using Supabase-issued access tokens.

> Apply support database changes only to the `support` schema. Do not modify unrelated schemas as part of Support setup.

## 🧪 Quality checks

Frontend scripts available from the repository root:

```bash
npm run lint
npm run test:run
npm run build
```

Backend tests and development tooling are managed through Pipenv. Run the relevant test suite from `apps/backend-ai`:

```bash
pipenv run pytest
```

## 🗺️ Project direction

The current platform focuses on the core support workflow: ticket management, customer conversations, team operations, knowledge retrieval, AI-assisted agent workflows, routing and risk signals, SLA management, and operational analytics.

Potential future extensions include richer attachment workflows, deeper analytics, and additional support-channel integrations. These are not required for the current core workflow.

## 🤝 Contributing

Contributions and thoughtful suggestions are welcome. For substantial changes, please open an issue first to discuss the proposed scope. Keep changes focused, protect environment secrets, and avoid modifying unrelated Supabase schemas.

## 📄 License

No license has been specified yet. All rights are reserved unless and until a license is added to this repository.
