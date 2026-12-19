# Sign in with Concierge (OAuth) and two-way tickets — 2026-12-18

Concierge is an OAuth 2.0 / OpenID Connect provider (run on Atlas, `https://auth.conciergetickets.net`). Another product
(a helpdesk, a CRM, an inbox) lets its users click **Connect Concierge**, and gets a token that acts as that user on the
Discord servers they manage in Concierge.

## 1. Create an app
Dashboard → **Developer** → **Sign in with Concierge (OAuth apps)** → New OAuth app. Give a name, redirect URLs (https) and
the scopes it may ask for. You get a **client ID** and a **client secret** (shown once; "New secret" rotates it).
Apps belong to your Concierge account. API: `GET/POST /api/v1/developer/apps`, `PATCH/DELETE /apps/{id}`, `POST /apps/{id}/secret`.

## 2. Connect a user (authorization code + PKCE)
```
GET https://auth.conciergetickets.net/oauth2/authorize
  ?response_type=code&client_id=<client id>&redirect_uri=<your callback>
  &scope=openid offline_access guilds:read tickets:read tickets:write webhooks:write
  &resource=https://api.conciergetickets.net
  &code_challenge=<S256>&code_challenge_method=S256&state=<random>&connection=discord
```
The user signs in with Discord (same account as the dashboard) and approves. Then:
```
POST https://auth.conciergetickets.net/oauth2/token   (Basic auth: client id + secret)
grant_type=authorization_code&code=…&redirect_uri=…&code_verifier=…
→ { access_token (1 hour), refresh_token (with offline_access), id_token }
```
Refresh with `grant_type=refresh_token`. Discovery: `/.well-known/openid-configuration`.

| Scope | Allows |
|---|---|
| `guilds:read` | list the user's servers (`/connect/me`) |
| `tickets:read` / `tickets:write` | read tickets, messages, agents, customers, tags, transcripts / open, reply, update |
| `sales:read` / `sales:write` | read sales chats and leads / reply, update, trigger |
| `webhooks:write` | list, add and remove the server's webhooks |
| `kb:read` | read the knowledge base |

## 3. Call the API
`Authorization: Bearer <access token>` on `https://api.conciergetickets.net/api/v1`:
- `GET /connect/me` → `{ user, scopes, guilds: [{ id, name, role }] }`
- Everything under `/ext/{guildId}/…` (the same routes a `conc_` server API key uses). The user must be an agent or
  team member of that server; the token's scope decides read vs write. A missing scope answers `403 insufficient_scope`.

## 4. Two-way tickets
**Your side → Discord (intake).** A conversation starts in your web chat or mailbox:
```
POST /ext/{guildId}/tickets/intake
{ "externalId": "conv_123", "source": "webchat",
  "customer": { "name": "Ada", "email": "ada@example.com" }, "subject": "Refund", "message": "Hi, …" }
→ 201 { ticket, created: true, channelId }
```
Concierge creates a private staff channel (category and support roles of the first panel, or `panelId`), posts a summary
and the message under the customer's name. The same `externalId` + `source` returns the open ticket.
Later customer messages: `POST /ext/{guildId}/tickets/{ticketId}/customer-messages { "content": "…" }`.

**Discord → your side (push).** Subscribe once per server:
```
POST /ext/{guildId}/webhooks { "url": "https://you.example/hooks/concierge", "secret": "…",
  "events": ["ticket_created","ticket_message","ticket_closed","sales.message"] }
```
- `ticket_message`: `{ ticketId, number, externalId, externalProvider, messageId, authorId, authorName, role, content }`.
  Anything staff type in an intake channel arrives with `role: "AGENT"` and your `externalId`: send it to the customer.
- `ticket_closed`: includes `externalId`. `/close` etc. work in intake channels like any ticket.
- `sales.message`: every message in a sales chat `{ conversationId, messageId, role: member|bot|staff, content, userId, username }`.
- Native Discord tickets fire the same events, so the whole server's support shows in your inbox.
Reply from your side: `POST /ext/{guildId}/tickets/{ticketId}/reply { "text": "…" }`,
`POST /ext/{guildId}/sales/conversations/{id}/message { "content": "…" }`.

