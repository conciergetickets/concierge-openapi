// Renders tools.json as TOOLS.md, grouped by area (tools.json carries no groups, so we infer from names).
import { readFileSync, writeFileSync } from 'node:fs';
const tools = JSON.parse(readFileSync(new URL('../tools.json', import.meta.url)));
const AREAS = [ // first match wins
  ['Knowledge base', /kb|gitbook/], ['CSAT', /csat/], ['Transcripts', /transcript/], ['Webhooks', /webhook/],
  ['CRM & integrations', /crm|salesforce|github|google/], ['API keys', /api_key/], ['Automations & jobs', /automation|_now$|scheduled_response|follow_up/],
  ['Panels & buttons', /panel|button/], ['Templates', /template/], ['Team & agents', /agent|team|skill|role|leaderboard|training/],
  ['Customers', /customer|blacklist|vip|sales_lead/], ['Analytics', /stats|analytics|peak|audit|export/],
  ['Tickets', /ticket|tag|claim|escalat|snooze|assign|reply|lock|merge|split|transfer|forward|priority|difficulty|reopen|message|sentiment|intent|summarize|suggest|regenerate/],
  ['Server & config', /./],
];
const groups = new Map(AREAS.map(([a]) => [a, []]));
for (const t of tools) groups.get(AREAS.find(([, re]) => re.test(t.name))[0]).push(t);
const args = (s) => Object.keys(s?.properties ?? {}).map((k) => (s.required?.includes(k) ? `\`${k}\`` : `\`${k}?\``)).join(', ') || '—';
const cell = (s) => (s ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
let md = `# Concierge tools (${tools.length})\n\nGenerated from \`tools.json\` by \`scripts/build-tools-md.mjs\`. Do not edit by hand.\n\nCall these over MCP (\`POST /api/v1/guilds/{guildId}/mcp\`, method \`tools/call\`) or through any Concierge SDK. \`arg?\` means optional.\n\n`;
for (const [area, list] of groups) if (list.length) md += `- [${area}](#${area.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-')}) (${list.length})\n`;
for (const [area, list] of groups) {
  if (!list.length) continue;
  md += `\n## ${area}\n\n| Tool | Description | Arguments |\n| --- | --- | --- |\n`;
  for (const t of list) md += `| \`${t.name}\` | ${cell(t.description)} | ${args(t.inputSchema)} |\n`;
}
writeFileSync(new URL('../TOOLS.md', import.meta.url), md);
console.log(`TOOLS.md: ${tools.length} tools in ${[...groups.values()].filter((l) => l.length).length} areas`);
