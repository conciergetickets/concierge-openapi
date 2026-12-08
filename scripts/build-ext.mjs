// Trims openapi.json to the API-key /ext/ paths plus every component they reference.
import { readFileSync, writeFileSync } from 'node:fs';
const spec = JSON.parse(readFileSync(new URL('../openapi.json', import.meta.url)));
const paths = Object.fromEntries(Object.entries(spec.paths).filter(([p]) => p.startsWith('/api/v1/ext/')));
const keep = {};
const walk = (node) => {
  if (Array.isArray(node)) return node.forEach(walk);
  if (!node || typeof node !== 'object') return;
  if (typeof node.$ref === 'string') {
    const [, , kind, name] = node.$ref.split('/');
    keep[kind] ??= new Set();
    if (!keep[kind].has(name)) { keep[kind].add(name); walk(spec.components[kind][name]); }
  }
  Object.values(node).forEach(walk);
};
walk(paths);
const components = { securitySchemes: { ApiKey: spec.components.securitySchemes.ApiKey } };
for (const [kind, names] of Object.entries(keep)) components[kind] = Object.fromEntries([...names].sort().map((n) => [n, spec.components[kind][n]]));
const tags = (spec.tags ?? []).filter((t) => Object.values(paths).some((ops) => Object.values(ops).some((o) => o.tags?.includes(t.name))));
writeFileSync(new URL('../openapi.ext.json', import.meta.url), JSON.stringify({ ...spec, tags, components, security: [{ ApiKey: [] }], paths }, null, 2) + '\n');
console.log(`openapi.ext.json: ${Object.keys(paths).length} paths`);
