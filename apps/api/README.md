## Folder Structure

Taken from Elysia recommendation.

<para>
<c>![Alt text](./docs/Folder%20Structure%20-%20Best%20practice%20Elysia.png)</c>
</para>

## Recomendation By Co-pilot

```
apps/api/src/
├── index.ts
├── routes/
│   ├── oanda/
│   │   ├── index.ts          # OANDA route plugin
│   │   ├── accounts.ts       # HTTP handlers for account routes
│   │   ├── accounts.model.ts # params/query/response schemas
│   │   └── oanda.service.ts  # OANDA API integration
│   ├── candles/
│   └── health/
└── libs/
    ├── db/
    └── oanda/
        └── client.ts         # lower-level HTTP client
```
