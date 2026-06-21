export function formatBig(n: number): string {
  n = Math.round(n);
  return n.toLocaleString();
}

export function formatSmall(n: number): string {
  n = Math.round(n);
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2).replace(/\.?0+$/, "") + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2).replace(/\.?0+$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toLocaleString();
}

export function parseVal(raw: string, mult: number): number {
  const n = parseFloat(raw);
  return isNaN(n) ? 0 : Math.round(n * mult);
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}
