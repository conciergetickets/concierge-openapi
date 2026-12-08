// Converts openapi.ext.json into a Postman v2.1 collection + environment template.
import { readFileSync, writeFileSync } from 'node:fs';
const spec = JSON.parse(readFileSync(new URL('../openapi.ext.json', import.meta.url)));
const resolve = (p) => (p.$ref ? p.$ref.split('/').slice(1).reduce((o, k) => o[k], spec) : p);
const example = (schema, depth = 0) => {
  schema = resolve(schema ?? {});
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if (schema.enum) return schema.enum[0];
  const type = Array.isArray(schema.type) ? schema.type[0] : schema.type;
  if (type === 'object' || schema.properties) {
    if (depth > 1) return {};
    return Object.fromEntries(Object.entries(schema.properties ?? {}).filter(([, s]) => !resolve(s).readOnly).slice(0, 6).map(([k, s]) => [k, example(s, depth + 1)]));
  }
  return { array: [], integer: 0, number: 0, boolean: false }[type] ?? '';
};
const folders = {};
for (const [path, ops] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(ops)) {
    const params = (op.parameters ?? []).map(resolve);
    const segs = path.replace(/^\//, '').split('/').map((s) => s.replace(/^\{(.+)\}$/, (_, n) => (n === 'guildId' ? '{{guildId}}' : `:${n}`)));
    const url = {
      raw: `{{baseUrl}}/${segs.join('/')}`,
      host: ['{{baseUrl}}'],
      path: segs,
      query: params.filter((p) => p.in === 'query').map((p) => ({ key: p.name, value: String(example(p.schema)), description: p.description, disabled: !p.required })),
      variable: params.filter((p) => p.in === 'path' && p.name !== 'guildId').map((p) => ({ key: p.name, value: '', description: p.description })),
    };
    const body = op.requestBody?.content?.['application/json']?.schema;
    const tag = op.tags?.[0] ?? 'other';
    (folders[tag] ??= []).push({
      name: op.summary ?? `${method.toUpperCase()} ${path}`,
      request: {
        method: method.toUpperCase(),
        header: body ? [{ key: 'Content-Type', value: 'application/json' }] : [],
        url,
        ...(body && { body: { mode: 'raw', raw: JSON.stringify(example(body), null, 2), options: { raw: { language: 'json' } } } }),
        description: op.description ?? op.summary,
      },
    });
  }
}
const collection = {
  info: { name: 'Concierge REST API', description: `${spec.info.description ?? ''}\n\nSet the environment variables baseUrl, guildId and apiKey (Dashboard → Settings → API Keys).`.trim(), schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json' },
  auth: { type: 'bearer', bearer: [{ key: 'token', value: '{{apiKey}}', type: 'string' }] },
  item: Object.entries(folders).map(([name, item]) => ({ name, item })),
};
const environment = {
  name: 'Concierge',
  values: [
    { key: 'baseUrl', value: spec.servers?.[0]?.url ?? 'https://api.conciergetickets.net', enabled: true },
    { key: 'guildId', value: '', enabled: true },
    { key: 'apiKey', value: '', type: 'secret', enabled: true },
  ],
};
writeFileSync(new URL('../postman/concierge.postman_collection.json', import.meta.url), JSON.stringify(collection, null, 2) + '\n');
writeFileSync(new URL('../postman/concierge.postman_environment.json', import.meta.url), JSON.stringify(environment, null, 2) + '\n');
console.log(`postman: ${Object.values(folders).flat().length} requests in ${Object.keys(folders).length} folders`);
