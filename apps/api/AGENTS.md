# API Agent Guidance

This file contains project guidance for AI coding agents working in `apps/api`.
Keep it concise and update it when repository conventions change.

## Project overview

- Runtime: Bun
- Framework: Elysia
- Database: PostgreSQL/TimescaleDB through Drizzle ORM
- Source: `apps/api/src`
- API environment/configuration: repository-root `.env`, loaded by the API scripts

Read the repository root `AGENTS.md` when one exists for monorepo-wide guidance.
This file takes precedence for API-specific conventions.

## Commands

Run from the repository root unless a command says otherwise:

- Start with watch: `bun run dev:api`
- Type-check the API: `bun run --cwd apps/api typecheck`
- Generate migrations: `bun run db:generate`
- Apply migrations: `bun run db:push`
- Open Drizzle Studio: `bun --cwd apps/api db:studio`

Use the smallest relevant validation command. Run the full relevant workspace check
when the change could affect shared behavior or type contracts.

## Source layout

Prefer a feature-first structure. For example:

```text
apps/api/src/
├── index.ts
├── routes/
│   └── oanda/
│       ├── index.ts          # Route plugin/composition
│       ├── accounts.ts       # OANDA account HTTP handlers
│       ├── accounts.model.ts # Params/query/body/response schemas
│       └── oanda.service.ts  # OANDA application operations
├── libs/
│   ├── db/
│   │   ├── index.ts
│   │   └── schema.ts
│   └── oanda/
│       └── client.ts         # Lower-level OANDA HTTP/auth client
```

Create or rename files to match the feature, not a generic layer dump. Add folders
only where they provide a clear boundary.

## Responsibility boundaries

### `index.ts`

- Application composition and startup
- Global middleware/plugins
- Route plugin mounting
- Global error handling
- Export the app type

Avoid putting substantial domain logic or external API integration directly in
`index.ts`.

### Route/controller modules

Routes and controllers handle HTTP concerns:

- Paths and methods
- Params, query, and body
- Request schemas and response schemas
- Calling services
- Authentication/authorization guards
- Mapping application/upstream failures to HTTP statuses

In Elysia, prefer composable route plugins over controller classes unless classes
provide a clear benefit.

Keep route handlers small. If a handler is difficult to understand, move domain or
integration logic into a service.

### Services

Services own application/domain behavior and external integrations:

- Coordinate providers or repositories
- Implement broker/application operations
- Validate or transform provider responses
- Enforce application rules

Services should not read or mutate Elysia HTTP context such as `set`, `params`, or
`query`. They may be given typed inputs and should return domain/application values.

For OANDA, consider separate boundaries:

- `libs/oanda/client.ts`: credentials, base URL, HTTP/auth headers, upstream fetch
- `routes/oanda/oanda.service.ts`: account/pricing/trading application operations
- Route modules: HTTP mapping and schemas

### Models and schemas

“Models” may refer to different concerns; keep them distinct:

- Database schemas: `libs/db/schema.ts`
- Elysia HTTP schemas: route `*.model.ts` files
- External/provider types: `libs/oanda/types.ts` or a provider-specific types file

Prefer the framework's schema support for API validation. Do not reuse a database
entity or OANDA response shape as an API response if they differ or expose sensitive
fields.

## Error handling

- Validate configuration before making external requests.
- Services should prefer typed/application errors rather than depending on Elysia.
- Routes/global handlers should map failures to appropriate HTTP statuses.
- Return useful, stable client errors; do not expose credentials or unnecessary
  upstream/internal details.
- Preserve or wrap useful upstream status information where it is safe and
  intentional.
- Avoid broad, silent catch-and-success fallbacks.

Example failure categories:

- Missing server configuration: 500
- Invalid client input: 400/422
- Authentication/authorization failure: 401/403
- OANDA/provider failure: usually 502

Adjust statuses to the endpoint's contract rather than returning 500 for every
upstream error.

## Environment and secrets

- OANDA credentials and tokens are server-only.
- Never return, log, or expose API keys in browser code or API responses.
- Read OANDA configuration from environment variables.
- Do not add real credentials to source files or documentation.
- The repository root `.env` should not be committed if it contains secrets.
- If an existing credential may have been exposed or committed, rotate it.

## OANDA integration

- Use the practice base URL for practice credentials:
  `https://api-fxpractice.oanda.com`
- Use the live base URL only for live credentials:
  `https://api-fxtrade.oanda.com`
- Send the bearer token in `Authorization: Bearer <token>`.
- Account endpoints begin with `/v3/accounts`.
- URL-encode path parameters such as account IDs.
- Keep provider-specific details in the OANDA client/service rather than routes.

## Database and Drizzle

- Database schema and connection code belong in `src/libs/db`.
- Follow the existing Drizzle patterns and naming.
- Review migrations for destructive or unexpected changes.
- Do not hide schema changes only in application code.
- Keep persistence concerns out of HTTP route handlers unless the feature is
  intentionally small and existing patterns support that.

## TypeScript style

- TypeScript strict mode is enabled.
- Prefer explicit types at module boundaries and for provider integrations.
- Prefer existing helpers and framework patterns over unnecessary casts.
- Avoid `as any` and `as unknown as ...` unless a narrow boundary truly requires
  an escape hatch and it is documented.
- Do not make unrelated refactors in focused changes.

## Testing and validation

There is currently no dedicated API test script documented in `apps/api/package.json`.
Before adding a runner, follow existing repository tooling and the scope of the change.

When tests exist or are added:

- Add focused tests for behavior introduced or fixed.
- Test HTTP status/error behavior as well as successful responses.
- Test missing/invalid external configuration where relevant.
- Run the smallest relevant test/typecheck command first.

## Change discipline

- Read enough surrounding code before editing.
- Preserve existing behavior unless the request intentionally changes it.
- Make precise, complete changes; do not fix unrelated pre-existing issues.
- Update directly related documentation.
- Surface errors rather than silently substituting success-shaped fallbacks.
- Do not create planning or session-tracking markdown unless explicitly requested.

## Session continuity

This file is repository guidance, not a session or chat log.
Use issues, pull requests, architecture decision records, or explicitly requested
project notes for durable task status and decisions.
