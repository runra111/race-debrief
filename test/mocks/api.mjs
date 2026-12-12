export const route = (s, ...v) => s.reduce((a, x, i) => a + x + (i < v.length ? encodeURIComponent(v[i]) : ''), '');
const calls = []; export const __calls = calls;
const asUser = () => ({ requestJira: async (url, o) => { calls.push([url, o && JSON.parse(o.body || 'null')]); return url.includes('createmeta') ? { ok: true, json: async () => ({ issueTypes: [{ id: '10001', name: 'Task', subtask: false }] }) } : { ok: true, json: async () => ({ key: 'RACE-13' }) }; } });
export default { asUser, fetch: async () => ({ ok: false, status: 599 }) };
