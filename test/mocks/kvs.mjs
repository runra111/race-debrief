const db = new Map();
export const WhereConditions = { beginsWith: v => ({ v }) };
export const kvs = {
  get: async k => db.get(k), set: async (k, v) => { if (JSON.stringify(v).length > 240 * 1024) throw new Error('value too big ' + k); db.set(k, JSON.parse(JSON.stringify(v))); }, delete: async k => db.delete(k),
  query() { let pre = ''; const q = { where: (_, c) => { pre = c.v; return q; }, limit: () => q, cursor: () => q, getMany: async () => ({ results: [...db].filter(([k]) => k.startsWith(pre)).map(([key, value]) => ({ key, value })) }) }; return q; },
};
