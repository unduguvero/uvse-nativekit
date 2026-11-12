import React, { useState } from "react";
import { View } from "react-native";
import { Card, NKText, useNativeKitTheme } from "@uvse/nativekit";
import { TreeMultiSelect, TreeSingleSelect, type TreeNode } from "@uvse/nativekit-tree";

const data: TreeNode[] = [
  { id: "workspace", label: "Workspace areas", description: "Illustrative hierarchy",
    children: [
      { id: "assets", label: "Assets", children: [
        { id: "images", label: "Images" }, { id: "documents", label: "Documents" },
        { id: "videos", label: "Videos", disabled: true },
      ] },
      { id: "reporting", label: "Reporting", children: [
        { id: "activity", label: "Activity" }, { id: "audits", label: "Audit history" },
      ] },
    ] },
  { id: "people", label: "People", children: [
    { id: "team", label: "Team members" }, { id: "invites", label: "Invitations" },
  ] },
];
export function TreeGallery() {
  const t = useNativeKitTheme();
  const [selected, setSelected] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string[]>(["workspace", "assets", "people"]);
  const [single, setSingle] = useState<string | null>("images");
  return <View style={{ gap: t.spacing.lg }}>
    <NKText variant="heading">Hierarchical selection</NKText>
    <NKText tone="muted">Accessible nested checkboxes, controlled selection,
      search, partial states and virtualized rows. All data is illustrative.
    </NKText>
    <Card level="raised">
      <TreeMultiSelect inline label="Select application sections" nodes={data}
        selectedIds={selected} onSelectionChange={setSelected}
        expandedIds={expanded} onExpandedChange={setExpanded}
        maxSelected={5} />
    </Card>
    <Card level="raised">
      <TreeSingleSelect inline label="Choose destination" nodes={data} value={single}
        onChange={setSingle} expandedIds={expanded} onExpandedChange={setExpanded} />
    </Card>
    <NKText tone="muted">Selected IDs: {selected.join(", ") || "None"}</NKText>
  </View>;
}
