# Concierge tools (208)

Generated from `tools.json` by `scripts/build-tools-md.mjs`. Do not edit by hand.

Call these over MCP (`POST /api/v1/guilds/{guildId}/mcp`, method `tools/call`) or through any Concierge SDK. `arg?` means optional.

- [Knowledge base](#knowledge-base) (7)
- [CSAT](#csat) (6)
- [Transcripts](#transcripts) (5)
- [Webhooks](#webhooks) (10)
- [CRM & integrations](#crm--integrations) (12)
- [API keys](#api-keys) (4)
- [Automations & jobs](#automations--jobs) (21)
- [Panels & buttons](#panels--buttons) (13)
- [Templates](#templates) (15)
- [Team & agents](#team--agents) (24)
- [Customers](#customers) (12)
- [Analytics](#analytics) (5)
- [Tickets](#tickets) (48)
- [Server & config](#server--config) (26)

## Knowledge base

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_kb_article` | Create a new knowledge base article. | `title`, `content`, `slug?`, `tags?`, `status?`, `sourceUrl?` |
| `delete_kb_article` | Delete a knowledge base article. | `id` |
| `get_kb_article` | Get the full content of a knowledge base article. | `articleId` |
| `import_kb_from_gitbook` | Crawl a GitBook URL (sitemap.xml or HTML link discovery) and bulk-import every page as a KB article. Caps at 100 pages. Skips duplicates by title. | `gitbookUrl`, `prefix?` |
| `list_kb_articles` | List knowledge base articles (paginated). | `status?`, `limit`, `offset` |
| `search_kb` | Search the knowledge base for articles matching a query. | `query` |
| `update_kb_article` | Update a knowledge base article. Pass any subset of fields in `data`. | `id`, `data` |

## CSAT

| Tool | Description | Arguments |
| --- | --- | --- |
| `get_csat_response` | Get the CSAT response for a ticket by ticketId. | `ticketId` |
| `get_csat_summary` | Average CSAT rating, total responses, and 1-5 star distribution for the guild. | — |
| `list_csat_responses` | List CSAT response rows for the guild with cursor pagination. Includes basic ticket info. | `take?`, `cursor?` |
| `run_csat_reminder_now` | Trigger a one-shot run of the CSAT reminder job (re-DMs unanswered CSAT surveys). Scoped to this guild only. | — |
| `send_csat_survey` | Manually trigger a CSAT survey DM to the ticket's customer. Falls back to posting in the ticket channel if DMs are disabled. | `ticketId` |
| `submit_csat_response` | Record a CSAT rating (1-5) and optional feedback for a ticket on behalf of the customer. | `ticketId`, `rating`, `feedback?` |

## Transcripts

| Tool | Description | Arguments |
| --- | --- | --- |
| `dm_transcript_to_customer` | DM the saved transcript link + embed to the ticket's customer. | `ticketId` |
| `generate_ticket_transcript` | Force-generate (and optionally post to the configured transcript channel) a transcript for a ticket. Returns a temp viewer link. | `ticketId`, `postToChannel?` |
| `get_transcript` | Fetch the stored transcript for a ticket (messages, message count, duration). If none stored yet, generates and saves one. | `ticketId` |
| `list_transcripts` | List tickets that have a stored transcript. Returns id, ticket number/username, message count, duration, createdAt. | `limit?` |
| `save_transcript` | Force-save a transcript snapshot of the ticket's messages to the Transcript table (subject to plan storage quota). | `ticketId` |

## Webhooks

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_webhook` | Create a new outbound webhook. | `url`, `events`, `secret?`, `enabled?` |
| `delete_webhook` | Delete a webhook. | `id` |
| `fire_webhook_event` | Manually emit a webhook event for debugging or replay. Will deliver to every enabled webhook subscribed to this event. | `event`, `data` |
| `get_webhook` | Get a webhook by ID. | `id` |
| `get_webhook_stats` | Get aggregate delivery stats for a webhook: total, success rate, last24h, last delivery timestamp. | `webhookId` |
| `list_webhook_deliveries` | List recent delivery attempts for a webhook (status code, latency, success, error). | `webhookId`, `limit?` |
| `list_webhooks` | List webhooks configured for this guild. | — |
| `redeliver_webhook` | Re-fire a previously-recorded webhook delivery using its original event + payload. Useful for retrying failed deliveries. | `deliveryId` |
| `test_webhook` | Fire a test event to a configured webhook and return the HTTP status, response time, and any error. | `webhookId` |
| `update_webhook` | Update a webhook. Only the explicitly listed fields are accepted; everything else is ignored. | `id`, `url?`, `events?`, `secret?`, `enabled?` |

## CRM & integrations

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_github_issue_from_ticket` | Create a NEW GitHub issue from a ticket. If title/body are omitted they are derived from the first message + full message log. Different from link_github_issue (which takes owner/name separately and always derives title). | `ticketId`, `repo`, `title?`, `body?`, `githubUserId?` |
| `disconnect_github_oauth` | Clear a dashboard user's GitHub OAuth tokens and connected profile fields. The target user must be the calling guild's owner, a TeamMember of the guild, or have an Agent record in the guild. | `userId` |
| `disconnect_google_oauth` | Clear a dashboard user's Google OAuth tokens and connection flag. The target user must be the calling guild's owner, a TeamMember of the guild, or have an Agent record in the guild. | `userId` |
| `disconnect_salesforce_oauth` | Disconnect Salesforce on a CRM integration record (clears apiKey/refreshToken/instanceUrl/tokenExpiresAt and disables the integration). DIVERGENCE: spec said userId but Salesforce tokens live on CRMIntegration, not DashboardUser, so this takes integrationId scoped to the current guild. | `integrationId` |
| `get_github_integration` | Get the GitHub integration status for this guild — panels with GitHub Issues enabled, target repos, and whether the guild owner has a connected GitHub account that can authenticate issue creation. Includes a `ready` flag indicating if the integration is fully wired (panel configured + owner connected). | — |
| `link_github_issue` | Create a GitHub issue from a ticket and link the issue URL back to the ticket. Requires the panel to have GitHub Issues enabled and a GitHub-connected dashboard user with access to the repo. | `ticketId`, `repoOwner`, `repoName`, `githubUserId?` |
| `list_crm_sync_logs` | List recent CRM sync events (status: success/partial/failed) for this guild. Optionally filter by integrationId. | `integrationId?`, `take?` |
| `pull_crm_data` | Pull contacts/records from the CRM into Concierge (inbound sync). Returns counts of records pulled. | `integrationId` |
| `sync_customer_to_crm` | Push a single customer/contact record to every enabled CRM integration on this guild. | `customerData` |
| `sync_ticket_to_crm` | Force-sync a single ticket to every enabled CRM integration. Will UPDATE if the ticket already has an externalId, otherwise CREATE. | `ticketId` |
| `test_crm_integration` | Test connectivity + auth for a CRM integration. Returns success or error details. | `integrationId` |
| `trigger_crm_sync` | Push recent tickets from Concierge to the CRM (outbound sync). Returns count of records synced. | `integrationId` |

## API keys

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_api_key` | Create a new API key for this guild. The full key value is returned once and cannot be retrieved again — store it securely. | `name`, `scopes?` |
| `get_api_key_activity` | Get recent API requests made with this key (endpoint, method, status, latency). | `keyId`, `limit?` |
| `list_api_keys` | List API keys for this guild. Key values are masked — only prefix + last 4 chars shown. | — |
| `revoke_api_key` | Permanently delete an API key. The key will immediately stop working. | `keyId` |

## Automations & jobs

| Tool | Description | Arguments |
| --- | --- | --- |
| `cancel_follow_up` | Cancel (delete) a pending follow-up. | `id` |
| `cancel_scheduled_response` | Cancel (delete) a pending scheduled response. | `id` |
| `create_automation` | Create a new automation rule. | `name`, `trigger`, `conditions`, `actions`, `enabled?` |
| `create_follow_up` | Schedule a follow-up message to a ticket creator at a future time. | `ticketId`, `scheduledFor`, `message` |
| `create_scheduled_response` | Schedule a reply to a ticket to be sent at a future time. | `ticketId`, `scheduledFor`, `content`, `internal?` |
| `delete_automation` | Delete an automation. | `id` |
| `get_automation` | Get an automation by ID. | `id` |
| `get_follow_up` | Fetch a single follow-up by id. | `id` |
| `get_scheduled_response` | Fetch a single scheduled response by id. | `id` |
| `list_automations` | List all automations for this guild. | `enabled?` |
| `list_follow_ups` | List ticket follow-ups for this guild. Optionally filter by ticketId. | `ticketId?` |
| `list_scheduled_responses` | List scheduled responses (queued ticket replies). Optionally filter by ticketId. | `ticketId?` |
| `run_age_warning_now` | Trigger a one-shot run of the age-warning job (warns on tickets older than the configured threshold). Scoped to this guild only. | — |
| `run_auto_close_now` | Trigger one-shot runs of BOTH the auto-close job (closes inactive tickets) and the auto-close-warning job (warns before closing). Scoped to this guild only. | — |
| `run_escalation_check_now` | Trigger a one-shot run of the escalation checker (auto-escalates tickets that breach configured response/resolution rules). Scoped to this guild only. | — |
| `run_inactivity_nudge_now` | Trigger a one-shot run of the inactivity nudge job (DMs customers on stalled tickets). Scoped to this guild only. | — |
| `run_sla_scan_now` | Trigger a one-shot run of the SLA breach checker (normally runs every 5 min). Scans this guild only and flags breached tickets. | — |
| `run_stale_ticket_close_now` | Trigger a one-shot run of the stale-ticket-closer job (closes tickets that have been idle past their configured threshold). Scoped to this guild only. | — |
| `update_automation` | Update an automation. Pass any subset of fields in `data`. | `id`, `data` |
| `update_follow_up` | Update sendAt or message of a pending follow-up. Fails if already sent. | `id`, `scheduledFor?`, `message?` |
| `update_scheduled_response` | Update sendAt or content of a pending scheduled response. Fails if already sent. | `id`, `scheduledFor?`, `content?` |

## Panels & buttons

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_button` | Create a new button config. | `action`, `label`, `style?`, `emoji?`, `enabled?`, `staffOnly?`, `allowedRoleIds?`, `disabledRoleIds?` |
| `create_panel` | Create a new ticket panel. Returns the new panel object including its ID. After creating, use update_panel_config to set channelId, embedTitle, etc., then deploy_panel to post it to Discord. | `name`, `type?`, `parentId?`, `initialFields?` |
| `delete_button` | Delete a button config. | `action` |
| `delete_panel` | Delete a ticket panel and any of its mini-panels. Destructive — confirm with the user before calling. | `panelId` |
| `deploy_panel` | Post (or re-post) a ticket panel to its configured Discord channel. The panel must have channelId set. Use this after creating/configuring a panel, or whenever embed/button settings change. Re-deploying replaces the previous panel message. | `panelId` |
| `get_button` | Get a button config by action. | `action` |
| `get_panel_config` | Get the full configuration for a ticket panel — every field including embed, routing, claim, AI, threads, SLA, CSAT, etc. Call list_panels first to find the panelId. | `panelId` |
| `list_buttons` | List button configs (per-action button customization) for this guild. | — |
| `list_panels` | List all ticket panels in this guild. Returns id, name, type (TICKET/MINI), parentId, enabled, and channelId for each. | `type?` |
| `update_all_panel_messages` | Re-render EVERY deployed instance of a panel across all channels (edits each Discord message in place). Different from update_panel_message which only refreshes one. Returns counts of updated/failed. | `panelId` |
| `update_button` | Update a button config. Pass any subset of fields in `data`. | `action`, `data` |
| `update_panel_config` | Update any configuration fields on a ticket panel. Pass a partial object with the fields you want to change — all 80+ TicketPanel fields are writable (embed*, routing*, claim*, ai*, dm*, csat*, transcript*, sla*, escalation*, threadName*, etc.). Call get_schema with model="TicketPanel" first to see all available fields. Forbidden fields (id, guildId, timestamps) are filtered out automatically. | `panelId`, `data` |
| `update_panel_message` | Re-render an already-deployed panel embed in place (edit the existing Discord message). Falls back to a fresh deploy if the panel was never deployed. Use this after editing embed fields without changing the channel. | `panelId` |

## Templates

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_message_template` | Create a new message template (e.g., welcome, close, escalate embed). | `type`, `enabled?`, `content?`, `embedTitle?`, `embedDescription?`, `embedColor?`, `embedFields?` |
| `create_template` | Create a new response template (canned reply). | `name`, `content`, `category?`, `createdBy?` |
| `create_ticket_template` | Create a new ticket template (form fields bundle). | `name`, `description?`, `fields?`, `panelId?` |
| `delete_message_template` | Delete a message template. | `id` |
| `delete_template` | Delete a response template. | `id` |
| `delete_ticket_template` | Delete a ticket template. | `id` |
| `get_message_template` | Get a message template by ID. | `id` |
| `get_template` | Get a response template by ID. | `id` |
| `get_ticket_template` | Get a ticket template by ID. | `id` |
| `list_message_templates` | List message templates (system embed messages) for this guild. | — |
| `list_templates` | List response templates (canned replies) for this guild. | `category?` |
| `list_ticket_templates` | List ticket templates (form-field bundles) for this guild. | `panelId?` |
| `update_message_template` | Update a message template. Pass any subset of fields in `data`. | `id`, `data` |
| `update_template` | Update a response template. Pass any subset of fields in `data`. | `id`, `data` |
| `update_ticket_template` | Update a ticket template. Pass any subset of fields in `data`. | `id`, `data` |

## Team & agents

| Tool | Description | Arguments |
| --- | --- | --- |
| `create_role_mapping` | Create a Discord role -> agent role mapping. | `discordRoleId`, `agentRole?`, `autoAssign?` |
| `create_skill` | Create a new agent skill (used for skill-based routing). | `name`, `keywords?`, `isDefault?` |
| `create_team_invite` | Create an agent-role team invite for this guild. Returns the invite code that can be shared via /team/invite/<code> claim flow. MCP can ONLY create agent-role invites — manager/viewer invites must be created from the dashboard. | `role?`, `expiresIn`, `name?`, `email?` |
| `delete_role_mapping` | Delete a role mapping. | `id` |
| `delete_skill` | Delete a skill. | `id` |
| `get_agent_leaderboard` | Top agents in this guild ranked by tickets resolved + average CSAT in a recent time window. | `days?`, `limit?` |
| `get_skill` | Get a skill by ID. | `id` |
| `get_training_stats` | Get training-data statistics for the guild: total conversations, avg messages per ticket, % with CSAT, % AI-handled, total messages, and date range. Mirrors the /api/training/stats endpoint. | — |
| `list_agents` | List all agents in this guild and their current status. | — |
| `list_discord_roles` | List all roles in the Discord server. Returns id, name, color (hex), position, mentionable, and member count. Use this to find role IDs before setting supportRoleIds, escalationMentionRoleId, role mappings, etc. | — |
| `list_role_mappings` | List Discord role -> agent role mappings for this guild. | — |
| `list_skills` | List agent skills configured for this guild. | — |
| `list_team_invites` | List all team invites for this guild (used + pending). | — |
| `list_team_members` | List dashboard team members for this guild (users with non-Discord-OAuth dashboard access via team invite). | — |
| `remove_team_member` | Remove a team member from this guild. | `memberId` |
| `revoke_team_invite` | Revoke (delete) an unused team invite by id. | `inviteId` |
| `set_agent_schedule` | Set the working hours schedule for an agent. Pass an object keyed by day-of-week with [startHour, endHour] tuples, e.g. { mon: [9, 17], tue: [9, 17], wed: [9, 17] }. Used by scheduling features to avoid routing during off-hours. | `agentId`, `schedule` |
| `set_agent_skills` | Replace an agent's skill tags. Used by SKILL_BASED routing to match tickets against agent expertise. Pass the full list — this is a replace, not an append. | `agentId`, `skills` |
| `set_agent_status` | Set an agent's availability status. ONLINE/BUSY/AWAY/OFFLINE control whether the routing engine considers the agent for new ticket assignment. | `agentId`, `status` |
| `set_agent_workload` | Set the maximum concurrent ticket capacity for an agent. Used by routing strategies (LEAST_BUSY, etc.) to balance load. | `agentId`, `workloadCap` |
| `sync_roles_to_agents` | Re-evaluate role mappings and create/update Agent records for one user (if userId given) or every member of the guild. Honours auto-assign role mappings. | `userId?` |
| `update_role_mapping` | Update a role mapping. Pass any subset of fields in `data`. | `id`, `data` |
| `update_skill` | Update a skill. Pass any subset of fields in `data`. | `id`, `data` |
| `update_team_member` | Update a team member’s role. | `memberId`, `role?` |

## Customers

| Tool | Description | Arguments |
| --- | --- | --- |
| `add_to_blacklist` | Add a user to the ticket blacklist. Idempotent — returns existing entry if already blacklisted. | `userId`, `reason?`, `expiresAt?` |
| `create_customer_note` | Create a note attached to a customer (Discord user). | `userId`, `content`, `createdBy?` |
| `delete_customer_note` | Delete a customer note. | `id` |
| `get_blacklist_entry` | Get a single blacklist entry by Discord user ID. | `userId` |
| `get_customer` | Fetch a customer profile by Discord user ID, including aggregate stats (ticket count, CSAT avg, notes count, VIP status, blacklist status). | `userId` |
| `list_blacklist` | List blacklisted users in the guild. | `reason?`, `expired?` |
| `list_customer_notes` | List customer notes, optionally filtered by user. | `userId?`, `limit` |
| `list_sales_leads` | List sales onboarding conversations (leads) with status, category/offer, lead score, email, follow-up date and AI summary. Filter by status. | `status?`, `limit?` |
| `remove_from_blacklist` | Remove a user from the ticket blacklist by Discord user ID. | `userId` |
| `set_customer_vip` | Mark or unmark a customer as VIP. Updates all tickets for this user in the guild. | `userId`, `isVip` |
| `update_blacklist_entry` | Update reason or expiresAt for a blacklist entry. | `userId`, `reason?`, `expiresAt?` |
| `update_customer_note` | Update a customer note. Pass any subset of fields in `data`. | `id`, `data` |

## Analytics

| Tool | Description | Arguments |
| --- | --- | --- |
| `export_tickets_csv` | Export all tickets for the guild as CSV (up to 10,000 rows). Output is large — use sparingly. Pro/Enterprise only. | — |
| `get_analytics_overview` | Full analytics overview for the guild — totals, by-day trends, first response time percentiles, SLA compliance, AI metrics, CSAT, repeat customer rate, age distribution, and more. Mirrors the dashboard /analytics endpoint. | `days?` |
| `get_peak_hours` | Get the peak-hours heatmap (7×24 grid of ticket creation counts by day-of-week × hour). Pro/Enterprise only. | — |
| `get_stats` | Basic ticket counts: total / open / closed / by-status / by-category. Optional date range. | `from?`, `to?` |
| `query_audit_log` | Query the dashboard audit log. Filter by action substring, actor user ID, and/or time range. | `action?`, `actorId?`, `since?`, `until?`, `limit?` |

## Tickets

| Tool | Description | Arguments |
| --- | --- | --- |
| `add_tag` | Add a tag to a ticket. | `ticketId`, `tag` |
| `add_user_to_ticket` | Add a Discord user to a ticket channel/thread (grants view+send perms or thread membership). | `ticketId`, `userId` |
| `analyze_ticket_sentiment` | Analyze the sentiment of a ticket's most recent customer messages. Persists result to ticket.aiSentiment. | `ticketId` |
| `assign_ticket` | Assign a ticket to a human agent. | `ticketId`, `agentUserId` |
| `bulk_assign_tickets` | Reassign multiple tickets to a single agent at once. | `ticketIds`, `agentUserId` |
| `bulk_close_tickets` | Close multiple tickets at once. Returns a summary of how many were closed and which failed. | `ticketIds`, `reason?` |
| `bulk_tag_tickets` | Add, remove, or replace tags on multiple tickets at once. | `ticketIds`, `tags`, `operation` |
| `claim_ticket` | Claim a ticket for a specific agent (assigns the agent and sets the ticket to IN_PROGRESS). | `ticketId`, `agentUserId` |
| `close_ticket` | Close a ticket with an optional reason. | `ticketId`, `reason?` |
| `complete_ticket` | Mark a ticket as COMPLETED with closedAt set to now. Use when the issue is fully resolved. | `ticketId`, `reason?` |
| `create_tag` | Create a new ticket tag. | `name`, `color?`, `emoji?`, `description?` |
| `deescalate_ticket` | De-escalate an ESCALATED ticket back to OPEN with MEDIUM priority. Posts a system message and fires audit log. | `ticketId` |
| `delete_all_tickets` | DESTRUCTIVE: Wipe ALL tickets, messages, activities, CSAT responses, and transcripts for this guild. Requires confirm=true to proceed. | `confirm` |
| `delete_message` | Delete a message in a guild channel. Intended for cleaning up bot-sent messages; will fail with a permissions error if the bot can't delete the target. | `channelId`, `messageId` |
| `delete_tag` | Delete a ticket tag. | `id` |
| `delete_ticket` | DESTRUCTIVE: hard-delete a ticket and all its messages, activities, CSAT, and transcript. Also archives/deletes the Discord channel. Confirm with the user before calling. | `ticketId`, `confirm` |
| `detect_ticket_intent` | Classify a ticket's intent (billing, technical, account, feedback, bug_report, feature_request, general) based on the first customer message. Persists result to ticket.aiIntent. | `ticketId` |
| `escalate_ticket` | Escalate a ticket to senior/admin agents. | `ticketId` |
| `forward_ticket` | Forward (move) a ticket to a different panel within the same guild. | `ticketId`, `targetPanelId` |
| `get_tag` | Get a ticket tag by ID. | `id` |
| `get_ticket` | Get full ticket details including message history. | `ticketId` |
| `get_ticket_message` | Fetch a single ticket message by id. Verifies the parent ticket belongs to this guild. | `messageId` |
| `list_tags` | List ticket tags configured for this guild. | — |
| `list_ticket_activities` | List the activity timeline for a ticket (created, claimed, escalated, status_changed, etc.). Paginated by createdAt cursor. | `ticketId`, `take?`, `cursor?` |
| `list_ticket_messages` | List messages for a ticket. Cursor-paginated. Optional filters by role and internal flag. | `ticketId`, `take?`, `cursor?`, `role?`, `includeInternal?` |
| `list_tickets` | List tickets for this guild. Filter by status and limit results. | `status?`, `limit` |
| `lock_ticket` | Lock a ticket — prevents further customer replies. Sets locked=true. | `ticketId` |
| `merge_tickets` | Merge a source ticket into a target ticket. The source is marked MERGED and its messages are linked to the target. | `sourceTicketId`, `targetTicketId` |
| `react_to_message` | Add a reaction emoji to an existing message in a guild channel. Emoji can be a unicode emoji (e.g., "✅") or a custom emoji in "name:id" format. | `channelId`, `messageId`, `emoji` |
| `regenerate_ai_response` | Re-run the AI auto-reply pipeline against a ticket. Uses the provided lastUserMessage if given, otherwise the most recent customer message in the ticket. Returns the AI result (whether replied, confidence, escalation, intent, actions taken). | `ticketId`, `lastUserMessage?` |
| `remove_user_from_ticket` | Remove a Discord user from a ticket channel/thread. | `ticketId`, `userId` |
| `reopen_ticket` | Reopen a CLOSED or COMPLETED ticket. Sets status to OPEN and clears closedAt. | `ticketId` |
| `reply_to_ticket` | Send a message in a ticket thread. Can be a public reply or an internal note. | `ticketId`, `message`, `internal` |
| `search_tickets` | Advanced ticket search across content, username, AI summary, and tags. Combinable with status, priority, agent, user, tag, and date range filters. | `query?`, `status?`, `priority?`, `agentId?`, `userId?`, `tags?`, `dateFrom?`, `dateTo?`, `take?`, `cursor?` |
| `send_channel_message` | Send a message to a Discord channel in this guild. Supports plain content, an embed (title/description/color/image/thumbnail/footer), and optional component arrays. Returns { messageId, channelId }. | `channelId`, `content?`, `embed?`, `components?` |
| `set_priority` | Set the priority of a ticket. | `ticketId`, `priority` |
| `set_ticket_difficulty` | Set the agent difficulty rating for a ticket (1-5). | `ticketId`, `rating` |
| `snooze_ticket` | Snooze a ticket until a future ISO timestamp. Status is set to SNOOZED. | `ticketId`, `untilISO`, `reason?` |
| `split_ticket` | Split a ticket — creates a new ticket from the source, optionally moving messages from a given message id onward into the new ticket. | `sourceTicketId`, `fromMessageId?` |
| `suggest_reply` | Generate an AI-suggested next reply for an agent based on the ticket conversation. Returns the suggestion only — does NOT post it to the ticket. | `ticketId`, `contextHint?` |
| `summarize_ticket` | Generate an AI summary of a ticket conversation. Persists the result to ticket.aiSummary and returns the summary text. | `ticketId` |
| `toggle_ticket_ai` | Toggle the aiPaused flag on a ticket. When paused, the AI will not auto-reply. | `ticketId` |
| `transfer_ticket` | Transfer a ticket to a different agent (reassign). | `ticketId`, `targetAgentUserId` |
| `unclaim_ticket` | Unclaim a ticket (clear the assigned agent). | `ticketId` |
| `unlock_ticket` | Unlock a previously locked ticket. Sets locked=false. | `ticketId` |
| `unsnooze_ticket` | Unsnooze a ticket — clears snoozedUntil and sets status to OPEN. | `ticketId` |
| `update_tag` | Update a ticket tag. Pass any subset of fields in `data`. | `id`, `data` |
| `update_ticket` | Update a ticket (status, priority, agentId, categoryId, tags, snoozedUntil, locked, mergedIntoId, splitFromId, closedAt, AI fields). Calls ticketService.updateTicket which handles reopen logic, channel renames, customer access restoration, CRM sync, and audit logs as side effects. | `ticketId`, `data` |

## Server & config

| Tool | Description | Arguments |
| --- | --- | --- |
| `bootstrap_server` | Set up a basic Concierge configuration in one call. Creates a panel, default categories, and (optionally) deploys it. Idempotent — won't overwrite existing panels/categories with the same name. Use this for "make me a basic support setup" prompts. After running, fine-tune with update_panel_config. | `preset?`, `panelChannelId?`, `supportRoleIds?`, `deploy?` |
| `create_category` | Create a new ticket category. | `name`, `description?`, `emoji?`, `position?` |
| `delete_category` | Delete a ticket category. | `id` |
| `delete_command_config` | Remove a per-command override (reverts to defaults). | `command` |
| `get_billing_info` | Get billing/plan info for this guild — current plan tier, owner subscription state, renewal date, and live Stripe subscription status (active/past_due/canceled, current period end, cancel-at-period-end). Subscriptions are tied to the guild owner. | — |
| `get_category` | Get a ticket category by ID. | `id` |
| `get_command_config` | Fetch the configuration for a specific slash command in this guild. | `command` |
| `get_guild_branding` | Fetch this guild’s branding (embed colors, logo, bot display name, footer, banner). Returns defaults when no row exists. | — |
| `get_guild_config` | Get guild configuration and settings. | — |
| `get_schema` | Get the database schema (models, fields, types, defaults, enums). Call with no args to list all models, or pass model="TicketPanel" to get full field info for a specific model. Use this to discover what fields are configurable before calling update_panel_config or update_guild_config. | `model?` |
| `is_ai_enabled` | Check whether AI features are available for this guild (requires PRO/ENTERPRISE plan and at least one provider API key configured). | — |
| `list_categories` | List all ticket categories for this guild. | — |
| `list_command_configs` | List per-command configuration overrides for this guild (enabled flag, role allow/deny, channel allow/deny, staffOnly). | — |
| `list_discord_channels` | List all channels in the Discord server. Returns id, name, type, and parentId (category) for each. Use this to find channel IDs before configuring panels, log channels, transcript channels, etc. | `type?` |
| `list_discord_members` | Search Discord server members by username. Returns up to 50 matching members with id, username, displayName, and role IDs. Use this to find user IDs for role mappings or notes. | `query`, `limit?` |
| `post_announcement` | Post the same message (text and/or embed) to multiple channels in this guild. Useful for cross-channel announcements, status updates, or mass DM-by-channel. Returns { sent, failed: [{ channelId, error }] }. Capped at 25 channels and 1900 characters per call. | `channelIds`, `content?`, `embed?`, `mentionEveryone` |
| `send_dm` | DM a Discord user. The user must share this guild with the bot and have DMs from server members enabled. Returns { messageId, userId }, or a clear error if DMs are disabled. | `userId`, `content?`, `embed?` |
| `set_command_config` | Upsert per-command configuration (enabled, staffOnly, role/channel allow/deny lists). Creates the row if missing. | `command`, `enabled?`, `staffOnly?`, `allowedRoleIds?`, `deniedRoleIds?`, `allowedChannelIds?`, `disabledChannelIds?` |
| `set_discovery_listing` | Update the discovery directory listing for this guild (enabled, slug, description, tags, invite, banner). | `enabled?`, `slug?`, `description?`, `tags?`, `inviteCode?`, `banner?` |
| `set_service_hours` | Set service/open hours for a panel. Pass a per-day object {mon:[9,17], tue:[9,17], ...} where each value is [openHour, closeHour] in 24h format. Hours can be fractional (e.g. 9.5 = 9:30). Days omitted are treated as closed. Sets scheduleEnabled=true. | `panelId`, `hours`, `timezone?` |
| `start_custom_bot` | Enable the custom (white-label) bot for this guild. Sets customBotEnabled=true and spawns the satellite client. Requires customBotToken to be configured first. | — |
| `stop_custom_bot` | Disable the custom (white-label) bot for this guild. Sets customBotEnabled=false and kills the satellite client. | — |
| `translate_text` | Translate text to a target language using the guild's configured AI provider. Returns null if the text is already in the target language or translation is unavailable. | `text`, `targetLang` |
| `update_category` | Update a ticket category. Pass any subset of fields in `data`. | `id`, `data` |
| `update_guild_branding` | Upsert this guild’s branding (embedColor, accentColor, logoUrl, botDisplayName, footerText, thumbnailUrl, avatarUrl, bannerUrl). Pass any subset in `data`. | `data` |
| `update_guild_config` | Update server-wide guild configuration (language, AI provider keys, AI channel settings, custom bot, GitHub integration, etc.). Call get_schema with model="Guild" first to see all available fields. Forbidden fields (id, ownerId, timestamps) are filtered out. | `data` |
