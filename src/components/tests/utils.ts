import type { MockTest, TestCategory } from "./types";

const STRIPE_COLORS = ["#0EA5E9", "#F97316", "#10B981", "#8B5CF6", "#EC4899", "#14B8A6"];

export function stripeFor(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return STRIPE_COLORS[hash % STRIPE_COLORS.length];
}

export function initialsFor(title: string) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export const UNCATEGORIZED: TestCategory = "OTHER";

// Friendly display names — falls back to the raw value if not mapped
const CATEGORY_LABELS: Record<string, string> = {
  UPSC: "UPSC",
  SSC: "SSC",
  IBPS: "IBPS",
  RRB: "RRB",
  PSC: "State PSC",
  NEET: "NEET",
  TNPSC: "TNPSC",
  OTHER: "Other",
};

export function categoryLabel(category: TestCategory) {
  return CATEGORY_LABELS[category] ?? category;
}

export function groupByCategory(tests: MockTest[]) {
  const groups = new Map<string, MockTest[]>();
  for (const t of tests) {
    const key = t.category || UNCATEGORIZED;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(t);
  }
  const entries = Array.from(groups.entries());
  entries.sort((a, b) => {
    if (a[0] === UNCATEGORIZED) return 1;
    if (b[0] === UNCATEGORIZED) return -1;
    return b[1].length - a[1].length;
  });
  return entries;
}

export function newestPerCategory(tests: MockTest[]) {
  const byCategory = new Map<string, MockTest>();
  for (const t of tests) {
    const key = t.category || UNCATEGORIZED;
    const existing = byCategory.get(key);
    if (!existing || new Date(t.createdAt) > new Date(existing.createdAt)) {
      byCategory.set(key, t);
    }
  }
  return Array.from(byCategory.entries()).map(([category, test]) => ({ category, test }));
}