//// Folder Structure

Taken from Elysia recommendation.

<para>
<c>![Alt text](./docs/Folder%20Structure%20-%20Best%20practice%20Elysia.png)</c>
</para>

//// Recomendation By Co-pilot

```
apps/api/src/
├── index.ts
├── routes/
│   ├── oanda/
│   │   ├── index.ts          // OANDA route plugin
│   │   ├── endpoints.ts      // OANDA environment config and endpoint URLs
│   │   ├── models.ts         // Shared OANDA provider types
│   │   ├── accounts/
│   │   │   ├── index.ts      // Account HTTP handlers
│   │   │   ├── model.ts      // Account response types
│   │   │   └── services.ts   // Account operations/upstream requests
│   │   └── pricing/
│   │       ├── index.ts      // Pricing HTTP handlers
│   │       └── services.ts   // Pricing operations/upstream requests
│   ├── auth/
│   └── health/
└── libs/
    └── db/
        ├── index.ts
        └── schema.ts
```

Shared OANDA environment configuration and endpoint definitions belong in
`routes/oanda/endpoints.ts`; shared provider types belong in `routes/oanda/models.ts`.
Feature-specific route handlers, types, and services live in folders such as
`routes/oanda/accounts/` and `routes/oanda/pricing/`.
An optional shared lower-level OANDA HTTP/auth client may later live under
`libs/oanda/` if it is extracted from feature services.
