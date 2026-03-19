export interface KeyOccurrence {
  key: string;
  count: number;
  depths: number[];
  paths: string[];
}

export interface CountResult {
  total: number;
  uniqueKeys: number;
  maxDepth: number;
  entries: KeyOccurrence[];
}

function walk(
  value: unknown,
  depth: number,
  path: string,
  acc: Map<string, KeyOccurrence>
): void {
  if (value === null || typeof value !== "object") return;

  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, depth, `${path}[${i}]`, acc));
    return;
  }

  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const childPath = path ? `${path}.${key}` : key;
    const existing = acc.get(key);
    if (existing) {
      existing.count++;
      if (!existing.depths.includes(depth)) existing.depths.push(depth);
      existing.paths.push(childPath);
    } else {
      acc.set(key, { key, count: 1, depths: [depth], paths: [childPath] });
    }
    walk(child, depth + 1, childPath, acc);
  }
}

export function countKeys(jsonText: string, filter?: string[]): CountResult {
  const parsed: unknown = JSON.parse(jsonText);
  const acc = new Map<string, KeyOccurrence>();
  walk(parsed, 0, "", acc);

  let entries = [...acc.values()];
  if (filter && filter.length > 0) {
    const filterSet = new Set(filter.map((f) => f.trim().toLowerCase()));
    entries = entries.filter((e) => filterSet.has(e.key.toLowerCase()));
  }

  entries.sort((a, b) => b.count - a.count);

  const total = entries.reduce((s, e) => s + e.count, 0);
  const maxDepth = entries.reduce((m, e) => Math.max(m, ...e.depths), 0);

  return { total, uniqueKeys: entries.length, maxDepth, entries };
}
