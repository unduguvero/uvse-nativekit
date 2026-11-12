export type ChartPoint = { label: string; value: number };
export function normalizedPoints(points: readonly ChartPoint[], width: number, height: number) {
  const safe = points.filter((p) => Number.isFinite(p.value));
  if (!safe.length) return [];
  const min = Math.min(0, ...safe.map((p) => p.value));
  const max = Math.max(...safe.map((p) => p.value), min + 1);
  const range = Math.max(1, max - min);
  return safe.map((point, index) => ({
    label: point.label, value: point.value,
    x: safe.length === 1 ? width / 2 : (index / (safe.length - 1)) * width,
    y: height - ((point.value - min) / range) * height,
  }));
}
export function chartSummary(points: readonly ChartPoint[], title: string) {
  if (!points.length) return title + ": no data";
  const filtered = points.filter((p) => Number.isFinite(p.value));
  if (!filtered.length) return title + ": no finite data";
  return title + ": " + filtered.map((p) => p.label + " " + p.value).join(", ");
}
