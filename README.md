# concierge-openapi

Machine-readable description of the [Concierge](https://conciergetickets.net) developer platform.

| File | What it is |
| --- | --- |
| [`openapi.json`](openapi.json) | Full OpenAPI 3.1 spec, mirrored weekly from `https://api.conciergetickets.net/api/v1/public/openapi.json` |
| [`openapi.ext.json`](openapi.ext.json) | Only the API-key REST API (`/api/v1/ext/{guildId}/...`) and the schemas it references. Start here. |
| [`tools.json`](tools.json) | All 208 tools of the Tools API (MCP), with JSON Schema inputs |
| [`TOOLS.md`](TOOLS.md) | The same tools as a readable table, grouped by area |
| [`postman/`](postman) | Postman collection + environment template for the REST API |

## Use it

**Postman:** Import → both files in `postman/`. Fill `guildId` and `apiKey` (Dashboard → Settings → API Keys) in the "Concierge" environment.

**Insomnia / Bruno / Hoppscotch:** import `openapi.ext.json` (or the Postman collection) directly; they read both formats.

**Code generation:** point any OpenAPI generator at `openapi.ext.json`, or use an official SDK instead:
`npm i @conciergetickets/sdk` · `pip install conciergetickets` · see [the org page](https://github.com/conciergetickets) for Go, Rust, Ruby, PHP, .NET and Java.

## Two APIs

- **REST (API key)**: `Authorization: Bearer conc_...`, paths under `/api/v1/ext/{guildId}/`. Tickets, agents, customers, tags, KB, transcripts, analytics, CSAT.
- **Tools (MCP key)**: JSON-RPC 2.0 over MCP Streamable HTTP at `POST /api/v1/guilds/{guildId}/mcp`. Full control: every tool in [`TOOLS.md`](TOOLS.md).

## Sign in with Concierge (OAuth)

Let your app connect a user's Concierge account and sync tickets both ways: [docs/oauth-connect.md](docs/oauth-connect.md).

## Regenerate

```sh
npm run build   # openapi.json -> openapi.ext.json, postman/*, TOOLS.md
```

No dependencies. The `Refresh spec` workflow runs this every Monday and opens a PR if anything changed. `tools.json` is updated by hand from an MCP `tools/list` call.

## License

MIT
