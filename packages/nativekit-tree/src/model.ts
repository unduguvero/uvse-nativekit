/** Generic, immutable tree-selection utilities; IDs are stable opaque strings. */
export interface TreeNode {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
  children?: readonly TreeNode[];
}
export interface TreeRow {
  node: TreeNode;
  level: number;
  hasChildren: boolean;
  expanded: boolean;
}
export type TreeCheckState = "checked" | "mixed" | "unchecked";
export type TreeToggleResult = { selectedIds: string[]; error: "limit_exceeded" | "disabled" | "not_found" | null };

export function validateTree(nodes: readonly TreeNode[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const active = new Set<TreeNode>();
  const visit = (node: TreeNode) => {
    if (active.has(node)) { errors.push("Circular tree reference: " + node.id); return; }
    if (!node.id.trim()) errors.push("Node ID is required");
    if (ids.has(node.id)) errors.push("Duplicate tree node ID: " + node.id);
    ids.add(node.id);
    active.add(node);
    for (const child of node.children ?? []) visit(child);
    active.delete(node);
  };
  for (const node of nodes) visit(node);
  return errors;
}
export function findTreeNode(nodes: readonly TreeNode[], id: string): TreeNode | null {
  for (const node of nodes) {
    if (node.id === id) return node;
    const match = node.children && findTreeNode(node.children, id);
    if (match) return match;
  }
  return null;
}
/** IDs of all selectable descendants, including the node itself. Disabled subtrees are excluded. */
export function selectableSubtreeIds(node: TreeNode): string[] {
  if (node.disabled) return [];
  return [node.id, ...(node.children ?? []).flatMap(selectableSubtreeIds)];
}
function computeCheckState(node: TreeNode, selected: ReadonlySet<string>): TreeCheckState {
  if (node.disabled) return "unchecked";
  const children = (node.children ?? []).filter((child) => !child.disabled);
  if (!children.length) return selected.has(node.id) ? "checked" : "unchecked";
  const childStates = children.map((child) => computeCheckState(child, selected));
  if (childStates.every((state) => state === "checked")) return "checked";
  if (childStates.some((state) => state !== "unchecked") || selected.has(node.id)) return "mixed";
  return "unchecked";
}
export function treeCheckState(node: TreeNode, selectedIds: readonly string[]): TreeCheckState {
  return computeCheckState(node, new Set(selectedIds));
}
/** Derives parent selections when all enabled children are selected; stale parent IDs are removed. */
export function normalizeTreeSelection(nodes: readonly TreeNode[], selectedIds: readonly string[]): string[] {
  const selected = new Set(selectedIds);
  const normalized = new Set<string>();
  const visit = (node: TreeNode): boolean => {
    if (node.disabled) return false;
    const children = (node.children ?? []).filter((child) => !child.disabled);
    if (!children.length) {
      if (selected.has(node.id)) normalized.add(node.id);
      return selected.has(node.id);
    }
    const all = children.map(visit).every(Boolean);
    if (all) normalized.add(node.id);
    return all;
  };
  for (const node of nodes) visit(node);
  return [...normalized];
}
export function toggleTreeSelection(
  nodes: readonly TreeNode[], selectedIds: readonly string[], targetId: string, maxSelected?: number,
): TreeToggleResult {
  const node = findTreeNode(nodes, targetId);
  if (!node) return { selectedIds: [...selectedIds], error: "not_found" };
  if (node.disabled) return { selectedIds: [...selectedIds], error: "disabled" };
  const changed = new Set(normalizeTreeSelection(nodes, selectedIds));
  const descendants = selectableSubtreeIds(node);
  const checked = treeCheckState(node, [...changed]) === "checked";
  descendants.forEach((id) => checked ? changed.delete(id) : changed.add(id));
  const result = normalizeTreeSelection(nodes, [...changed]);
  const limit = maxSelected === undefined ? Infinity : Math.max(0, Math.floor(maxSelected));
  // Count leaf-like explicitly selectable IDs to avoid counting derived ancestors.
  const countLeaves = (list: readonly TreeNode[]): number => list.reduce((n, item) =>
    item.disabled ? n : n + (item.children?.some((child) => !child.disabled)
      ? countLeaves(item.children ?? []) : Number(result.includes(item.id))), 0);
  if (countLeaves(nodes) > limit) return { selectedIds: [...selectedIds], error: "limit_exceeded" };
  return { selectedIds: result, error: null };
}
export function flattenVisibleTree(
  nodes: readonly TreeNode[], expandedIds: readonly string[], query = "",
): TreeRow[] {
  const expanded = new Set(expandedIds);
  const term = query.trim().toLocaleLowerCase();
  const matches = (node: TreeNode): boolean =>
    node.label.toLocaleLowerCase().includes(term)
      || (node.description ?? "").toLocaleLowerCase().includes(term)
      || !!node.children?.some(matches);
  const rows: TreeRow[] = [];
  const walk = (list: readonly TreeNode[], level: number) => {
    for (const node of list) {
      if (term && !matches(node)) continue;
      const hasChildren = !!node.children?.length;
      const isExpanded = term ? true : expanded.has(node.id);
      rows.push({ node, level, hasChildren, expanded: hasChildren && isExpanded });
      if (hasChildren && isExpanded) walk(node.children ?? [], level + 1);
    }
  };
  walk(nodes, 0);
  return rows;
}
