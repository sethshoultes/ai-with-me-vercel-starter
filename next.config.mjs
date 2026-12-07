// The catalog tells AI apps where your AI With Me memory lives. It is served with the same type and headers
// as the original at https://mcp.ai-with-me.com/.well-known/ai-catalog.json, so any app or tool can read it.
export const catalogHeaders = [
  { key: 'Content-Type', value: 'application/ai-catalog+json' },
  { key: 'Access-Control-Allow-Origin', value: '*' },
  { key: 'Cache-Control', value: 'public, max-age=300' },
];

export default {
  async headers() {
    return [{ source: '/.well-known/ai-catalog.json', headers: catalogHeaders }];
  },
};
