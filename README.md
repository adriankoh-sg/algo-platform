// Algo Platform

Algo Platform is a Bun-based monorepo for building and operating algorithmic trading tools. It contains a Next.js web application, an Elysia API, shared TypeScript types, and local PostgreSQL/TimescaleDB infrastructure.

//// Repository layout

```text
.
├── apps/
│   ├── api/       // Elysia API and Drizzle database layer
│   └── web/       // Next.js web application
├── packages/
│   └── shared/    // Types shared across applications
├── docker-compose.yml
├── biome.json
└── package.json
```

////// Applications and packages

- **`apps/api`**: Bun/Elysia API. It exposes health and database-backed candle/trade endpoints and uses Drizzle ORM.
- **`apps/web`**: Next.js 16 and React 19 web application, served on port 3001.
- **`packages/shared`**: workspace package for shared domain types, including candles and trade signals.
- **TimescaleDB/Adminer**: local database and browser-based database UI, managed with Docker Compose.

//// Prerequisites

- [Bun](https://bun.sh/) 1.4 or newer
- [Docker](https://www.docker.com/) with Docker Compose

//// Getting started

1. Install workspace dependencies:

   ```bash
   bun install
   ```

2. Create the root environment file:

   ```bash
   cp .sample.env .env
   ```

   Update the placeholder values, especially database credentials and broker/API credentials. Do not commit `.env`.

3. Start PostgreSQL/TimescaleDB and Adminer:

   ```bash
   docker compose up -d
   ```

   Adminer is available at `http://localhost:8080` using the ports and credentials in `.env`.

4. Apply the database schema:

   ```bash
   bun run db:push
   ```

5. Start the applications:

   ```bash
   bun run dev
   ```

   The web app runs at `http://localhost:3001` and the API at `http://localhost:3000` by default.

//// Common commands

Run these from the repository root:

| Command               | Description                             |
| --------------------- | --------------------------------------- |
| `bun run dev`         | Start workspace development servers     |
| `bun run dev:api`     | Start only the API                      |
| `bun run dev:web`     | Start only the web app                  |
| `bun run db:generate` | Generate Drizzle migrations             |
| `bun run db:push`     | Push the Drizzle schema to the database |
| `bun run db:studio`   | Open Drizzle Studio                     |
| `bun run typecheck`   | Type-check all workspaces               |
| `bun run lint`        | Run the repository's Biome checks       |
| `bun run lint:fix`    | Apply safe lint fixes                   |
| `bun run format`      | Format repository files                 |
| `bun run check`       | Run lint and type-check                 |

//// Environment variables

The sample environment file documents the main variables:

- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT`: TimescaleDB configuration
- `ADMINER_PORT`: Adminer port
- `DATABASE_URL`: PostgreSQL connection string used by the API and Drizzle
- `API_PORT`: Elysia API port
- `NEXT_PUBLIC_API_URL`: API URL exposed to the web application
- `OANDA_API_KEY`, `OANDA_ACCOUNT_ID`, `OANDA_ENV`: OANDA broker configuration

When changing ports or credentials, keep `.env`, `docker-compose.yml`, and application configuration consistent.

//// API

With the API running, available endpoints include:

- `GET /health` - runtime health and timestamp
- `GET /candles` - up to 100 database candle records
- `GET /trades` - up to 100 database trade records

//// Development notes

- Workspace packages are resolved using Bun workspaces.
- The shared package is imported as `@algo/shared`.
- Database schema code is under `apps/api/src/db`.
- Biome is configured at the monorepo root.
