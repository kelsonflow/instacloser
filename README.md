# InstaCloser

InstaCloser is a SaaS MVP for small businesses that use Instagram and Facebook comments/messages as a sales channel. The platform classifies intent, identifies leads, suggests replies, keeps a mini CRM, and prepares human approval before any automated sending.

## Architecture

```text
instacloser/
  apps/
    web/              Next.js App Router UI, webhook routes, mock social providers
    agent-service/    FastAPI service with mock multi-agent pipeline
  packages/
    database/         Prisma schema, client export, seed
    shared/           Shared TypeScript contracts and validation
    ui/               Small shadcn-style primitives
  docker-compose.yml
```

## Phase 1 Status

Created the monorepo foundation, Next.js app, FastAPI agent service, PostgreSQL/Prisma schema, seed data, Docker setup, `.env.example`, mock social providers, and Meta webhook route skeleton.

## Phase 2 Status

Added Auth.js authentication with Google support and a local demo credentials provider, automatic first-organization creation, protected application routes, onboarding persistence, editable organization settings, and a Prisma-backed dashboard.

## Prerequisites

- Node.js 22+
- pnpm 9+
- Python 3.12+
- Docker Desktop

## Local Setup

```bash
cp .env.example .env
pnpm install
docker compose up -d postgres
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

The web app runs on `http://localhost:3000`.
The agent service runs on `http://localhost:8000`.

For local development without Google OAuth credentials, use the "Usar conta demo" button on `/login`. Google sign-in becomes available after setting `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

## Python Service

```bash
cd apps/agent-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Health check:

```bash
curl http://localhost:8000/health
```

Process a mock event:

```bash
curl -X POST http://localhost:8000/process ^
  -H "content-type: application/json" ^
  -d "{\"organizationId\":\"demo_org\",\"username\":\"sofia.m\",\"platform\":\"instagram\",\"sourceType\":\"comment\",\"text\":\"Quanto custa o vestido azul?\"}"
```

## Database

Prisma models currently cover:

- User
- Organization
- OrganizationMember
- SocialAccount
- SocialProfile
- Conversation
- Message
- Comment
- SocialEvent
- AIAnalysis
- SuggestedResponse
- Lead
- KnowledgeBaseEntry
- Product
- ProductVariant
- AutomationRule
- AuditLog

Business data is scoped by `organizationId` wherever applicable.

The seed creates the `Moda Lisboa` organization, products, knowledge base entries, automation rules, sample conversations, analyses, suggestions, and leads.

## Docker

```bash
docker compose up --build
```

This starts PostgreSQL, the FastAPI agent service, and the Next.js web app.

## Tests

Initial tests are included for the Python agent pipeline:

```bash
cd apps/agent-service
pytest
```

Frontend and endpoint tests are planned for the next phases after dependencies are installed and runtime wiring is completed.

## Meta Integration Notes

The MVP does not implement real Meta authentication yet. The current code defines a `SocialProvider` interface and mock Instagram/Facebook providers. Real providers should be added in separate modules after validating the latest official Meta documentation for OAuth, webhook signatures, permissions, and messaging capabilities.

## Next Recommended Phase

Next, Phase 3 should turn inbox, approvals, knowledge base, and leads into database-backed CRUD screens instead of mock-driven UI.
