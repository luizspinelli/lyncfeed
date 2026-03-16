# Lyncfeed

SaaS B2B real-time feed aggregator with role-based access control (RBAC).

> 🚧 In development

## Monorepo Structure

```
lyncfeed/
├── apps/
│   ├── web/     # Next.js 15 + React 19 (frontend)
│   └── api/     # NestJS 10 (backend)
└── packages/
    └── types/   # Shared TypeScript types
```

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Backend | NestJS 10, TypeScript |
| Database | PostgreSQL + Prisma |
| Cache | Redis |
| Real-time | WebSockets |
| Auth | JWT + RBAC |
| Monorepo | Turborepo + Yarn Workspaces |

## Getting Started

```bash
yarn install
yarn dev
```

- **Web:** http://localhost:3000
- **API:** http://localhost:3001/api/v1

## Author

[Luiz Spinelli](https://spinelli.dev.br)
