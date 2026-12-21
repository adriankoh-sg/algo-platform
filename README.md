# Algo Platform

Algo Platform is a Bun-based monorepo for algorithmic trading tools. It contains:

- a React 19 application built with Vite;
- an Elysia API running on Bun;
- shared TypeScript types; and
- local PostgreSQL/TimescaleDB infrastructure with Adminer.

## Repository layout

```text
.
├── apps/
│   ├── api/       # Elysia API and Drizzle database layer
│   └── web/       # React/Vite web application
├── packages/
│   └── shared/    # Types shared across applications
├── docker-compose.yml
├── biome.json
└── package.json
```

## Applications and packages

- **`apps/api`**: Bun/Elysia API, including health and OANDA broker routes, with Drizzle ORM and TimescaleDB support.
- **`apps/web`**: React 19 and Vite web application. It uses Eden Treaty for typed Elysia API calls.
- **`packages/shared`**: workspace package for shared types such as candles and trade signals.
- **TimescaleDB/Adminer**: local database and browser-based database UI, managed with Docker Compose.

## Prerequisites

- [Bun](https://bun.sh/) 1.4 or newer
- [Docker](https://www.docker.com/) with Docker Compose

## Getting started

1. Install workspace dependencies:

   ```bash
   bun install
   ```

2. Create the root environment file:

   ```bash
   cp .sample.env .env
   ```

   Update database credentials and OANDA credentials in `.env`. Do not commit `.env`.

   The web client currently connects to `http://localhost:3011`, so set `API_PORT=3011` in `.env` unless you also update the API URL in `apps/web/src/api/index.ts`.

3. Start PostgreSQL/TimescaleDB and Adminer:

   ```bash
   docker compose up -d
   ```

   Adminer is available at `http://localhost:8080` (or the configured `ADMINER_PORT`) using the database settings in `.env`.

4. Apply the Drizzle schema:

   ```bash
   bun run db:push
   ```

5. Start the workspace development servers:

   ```bash
   bun run dev
   ```

   Vite normally serves the web app at `http://localhost:5173`. The API uses `API_PORT` from `.env` and falls back to port `3011` when it is unset.

## Common commands

Run these from the repository root:

| Command               | Description                             |
| --------------------- | --------------------------------------- |
| `bun run dev`         | Start workspace development servers     |
| `bun run dev:api`     | Start only the API                      |
| `bun run dev:web`     | Start only the Vite web app             |
| `bun run db:generate` | Generate Drizzle migrations             |
| `bun run db:push`     | Push the Drizzle schema to the database |
| `bun run db:studio`   | Open Drizzle Studio                     |
| `bun run typecheck`   | Type-check all workspaces               |
| `bun run lint`        | Run repository-wide Biome checks        |
| `bun run lint:fix`    | Apply safe lint fixes                   |
| `bun run format`      | Format repository files                 |
| `bun run check`       | Run lint and type-check                 |

From `apps/web`, the package also supports `bun run build` and `bun run preview`.

## Environment variables

The sample environment file documents the main variables:

- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT`: TimescaleDB configuration.
- `ADMINER_PORT`: Adminer port.
- `DATABASE_URL`: PostgreSQL connection string used by the API and Drizzle.
- `API_PORT`: Elysia API port (use `3011` for the current web client).
- `OANDA_API_KEY`, `OANDA_ACCOUNT_ID`, `OANDA_ENV`: OANDA broker configuration.

When changing ports or credentials, keep `.env`, `docker-compose.yml`, and `apps/web/src/api/index.ts` consistent.

## API

The API includes health and OANDA broker routes. With the API running, relevant route groups include:

- `GET /health/` - runtime health and timestamp
- `/broker/accounts/*` - OANDA account routes
- `/broker/pricing/*` - OANDA pricing and candle routes

Refer to `apps/api/src/routes/` for the current route definitions.

## Development notes

- Workspace packages are resolved using Bun workspaces.
- The shared package is imported as `@algo/shared`.
- Database code is under `apps/api/src/libs/db`.
- API route code is under `apps/api/src/routes`.
- Biome is configured at the monorepo root.
