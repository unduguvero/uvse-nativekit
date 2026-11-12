# @uvse/nativekit-tree

Controlled hierarchical selection for reusable React Native/Expo applications. Does not depend on react-native-tree-multi-select, FlashList, an icon font or business-specific IAM.

## Exports
TreeMultiSelect, TreeSingleSelect, TreeNode, TreeRow, TreeCheckState, validateTree, findTreeNode, selectableSubtreeIds, treeCheckState, normalizeTreeSelection, toggleTreeSelection, flattenVisibleTree.

## Example
```tsx
import { TreeMultiSelect, type TreeNode } from '@uvse/nativekit-tree';
const nodes: TreeNode[] = [{ id:'root', label:'All folders', children:[{ id:'docs', label:'Documents' }] }];
// In a component:
<TreeMultiSelect label='Folders' nodes={nodes} selectedIds={selected}
  onSelectionChange={setSelected} expandedIds={expanded} onExpandedChange={setExpanded}
  searchable maxSelected={5} />
```

Render beneath NativeKitProvider. The host controls both selected IDs and expanded IDs. MaxSelected limits the number of selected leaf IDs; ancestor nodes derived from complete child selections do not consume extra quota. Disabled subtrees cannot be checked. Invalid duplicate/cyclic IDs are surfaced as an error.

## Remaining limitations
Large 1k/10k/50k-node performance, keyboard/screen-reader usability and screen rotation must be tested. Remote lazy tree data, drag-and-drop and server-side permission checks are not included. Review docs/native-integrations.md. Source-only 0.1.0 prerelease, not certified.
