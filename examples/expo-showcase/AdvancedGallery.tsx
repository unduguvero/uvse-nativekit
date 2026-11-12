import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import {
  Accordion, AnimatedProgressBar, AnimatedTabs, Avatar, Banner, BottomSheet, Breadcrumbs, Button, Card,
  CheckboxField, CommandPalette, CurrencyField, DatePickerField, Dialog,
  ErrorBoundary, FilePickerField, ListSkeleton, MasterDetail, MetricCard, MultiSelectField,
  NKText, NotificationCenter, NumberField, Popover, ProfileCard, RadioGroup, SegmentedControl,
  SelectField, ShimmerSkeleton, Snackbar, TableSkeleton, TimePickerField,
  Timeline, Tooltip, VirtualizedDataTable, useToast,
} from "@uvse/nativekit";

const records = Array.from({ length: 120 }, (_, i) => ({
  id: "R-" + String(i + 1).padStart(3, "0"), name: "Example product " + (i + 1),
  qty: (i * 7) % 29, category: ["Hardware", "Office", "Accessories"][i % 3] ?? "Other",
}));
const choices = [
  { label: "Inventory", value: "inventory", description: "Stock operations" },
  { label: "Sales", value: "sales", description: "Checkout activity" },
  { label: "Repairs", value: "repairs", description: "Service requests" },
];
export function AdvancedGallery() {
  const [picked, setPicked] = useState<string | null>(null);
  const [many, setMany] = useState<string[]>([]);
  const [amount, setAmount] = useState("0.00");
  const [count, setCount] = useState("0");
  const [selected, setSelected] = useState<string[]>([]);
  const [radio, setRadio] = useState("sales");
  const [checked, setChecked] = useState(false);
  const [segment, setSegment] = useState("day");
  const [advancedTab, setAdvancedTab] = useState("forms");
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [palette, setPalette] = useState(false);
  const [popover, setPopover] = useState(false);
  const [banner, setBanner] = useState(true);
  const [snackbar, setSnackbar] = useState(false);
  const [date, setDate] = useState<string | null>("2026-11-11");
  const [time, setTime] = useState<string | null>("09:00");
  const [selectedItem, setSelectedItem] = useState<typeof records[number] | null>(null);
  const [notifications, setNotifications] = useState([
    { id: "n1", title: "Example update", message: "A sample operation is ready", read: false },
    { id: "n2", title: "All clear", message: "Your dashboard loaded", read: true },
  ]);
  const { notify, update } = useToast();
  const dateAdapter = (_current: string | null, commit: (next: string | null) => void) =>
    commit("2026-11-12");
  const timeAdapter = (_current: string | null, commit: (next: string | null) => void) =>
    commit("17:30");
  const loadingToast = () => {
    const id = notify({ key: "example-upload", tone: "loading", title: "Uploading",
      message: "This is a demonstrative local operation." });
    update(id, { tone: "success", title: "Completed", message: "Example upload acknowledged." });
  };
  return <View style={{ gap: 20 }}>
    <NKText variant="heading">Advanced forms</NKText>
    <Card><View style={{ gap: 16 }}>
      <SelectField label="Department" options={choices} value={picked} onChange={setPicked}
        clearable searchable />
      <MultiSelectField label="Departments" options={choices} values={many}
        onChange={setMany} maxSelected={2} />
      <NumberField label="Item quantity" value={count} onChange={setCount}
        hint="Whole numbers only" />
      <CurrencyField label="Example amount" value={amount} onChange={setAmount}
        currency="KES" precision={2} hint="Decimal string, no floating point conversion" />
      <DatePickerField label="Example date" value={date} onChange={setDate}
        onOpen={dateAdapter} />
      <TimePickerField label="Example time" value={time} onChange={setTime}
        onOpen={timeAdapter} />
      <FilePickerField label="Documents" files={checked ? ["example.pdf"] : []}
        onOpen={() => setChecked(true)} />
      <CheckboxField checked={checked} onChange={setChecked}
        label="Include archived examples" />
      <RadioGroup label="Default section" options={choices} value={radio} onChange={setRadio} />
      <SegmentedControl options={[
        { label: "Day", value: "day" }, { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ]} value={segment} onChange={setSegment} />
    </View></Card>
    <NKText variant="heading">Overlays and feedback</NKText>
    <Card><View style={{ gap: 12 }}>
      {banner ? <Banner tone="warning" title="Review required"
        message="This example shows a persistent banner with an action."
        onDismiss={() => setBanner(false)} actionLabel="Show details"
        onAction={() => setDialog(true)} /> : null}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <Button onPress={() => setDialog(true)}>Dialog</Button>
        <Button variant="outline" onPress={() => setSheet(true)}>Bottom sheet</Button>
        <Button variant="outline" onPress={() => setPalette(true)}>Command palette</Button>
        <Button variant="secondary" onPress={loadingToast}>Update toast</Button>
        <Button variant="ghost" onPress={() => setSnackbar(true)}>Snackbar</Button>
      </View>
      <Popover open={popover} onOpenChange={setPopover}
        trigger={<NKText variant="label">Open inline popover ▾</NKText>}>
        <NKText>Popover content, anchored to a trigger.</NKText>
      </Popover>
      <Tooltip content="Long-press for accessible tooltip">
        <NKText tone="info">Long-press this help label</NKText>
      </Tooltip>
      {snackbar ? <Snackbar message="Example action available" actionLabel="Undo"
        onAction={() => setSnackbar(false)} onDismiss={() => setSnackbar(false)} /> : null}
    </View></Card>
    <Dialog visible={dialog} title="Confirm demonstration"
      message="No backend changes are made by this example." onClose={() => setDialog(false)}
      onConfirm={() => { setDialog(false); notify({ tone: "success", message: "Example confirmed" }); }} />
    <BottomSheet visible={sheet} title="Example sheet" onClose={() => setSheet(false)}>
      <NKText>Adaptive controls can be placed inside the sheet.</NKText>
      <Button onPress={() => setSheet(false)}>Close</Button>
    </BottomSheet>
    <CommandPalette visible={palette} onClose={() => setPalette(false)} commands={[
      { id: "go-sales", label: "Open Sales", onRun: () => { notify({ message: "Sales example", tone: "info" }); } },
      { id: "go-stock", label: "Open Inventory", onRun: () => { notify({ message: "Inventory example", tone: "info" }); } },
    ]} />
    <NKText variant="heading">Data and responsive layouts</NKText>
    <AnimatedTabs value={advancedTab} onChange={setAdvancedTab} items={[
      { key: "forms", label: "Forms" }, { key: "data", label: "Data" }, { key: "audit", label: "Audit" },
    ]} />
    <ProfileCard name="Example Person" subtitle="Illustrative staff profile"
      actionLabel="View" onAction={() => notify({ message: "Example profile only" })} />
    <Accordion title="Expandable details"><NKText tone="muted">
      Generic accordion content with controlled or uncontrolled state.
    </NKText></Accordion>
    <Breadcrumbs items={[
      { id: "home", label: "Home", onPress: () => notify({ message: "Home breadcrumb" }) },
      { id: "reports", label: "Reports" },
    ]} />
    <MetricCard label="Illustrative revenue" value="KES 84,500"
      trend={{ label: "+12.5%", positive: true }} helper="Not production data" />
    <VirtualizedDataTable inline rows={records} keyExtractor={(item) => item.id}
      selectedKeys={selected} onSelectionChange={setSelected} pageSize={15}
      searchableText={(r) => r.name + " " + r.category}
      columns={[
        { key: "id", label: "ID", sortable: true, width: 110 },
        { key: "name", label: "Product", sortable: true, width: 180 },
        { key: "qty", label: "Quantity", sortable: true, width: 110 },
        { key: "category", label: "Category", sortable: true, width: 150 },
      ]} />
    <View style={{ minHeight: 270 }}>
      <MasterDetail inline items={records.slice(0, 5)} selected={selectedItem}
        onSelect={setSelectedItem} listTitle="Example products"
        renderListItem={(item) => <NKText>{item.name}</NKText>}
        renderDetail={(item) => <Card><View style={{ gap: 8 }}>
          <NKText variant="heading">{item.name}</NKText>
          <NKText tone="muted">Stock: {item.qty}</NKText>
          <NKText tone="muted">Category: {item.category}</NKText>
        </View></Card>} />
    </View>
    <Timeline events={[
      { id: "1", title: "Created", date: "09:00", status: "complete" },
      { id: "2", title: "Reviewed", date: "09:20", status: "complete" },
      { id: "3", title: "Awaiting confirmation", status: "active" },
    ]} />
    <NKText variant="heading">Notification center</NKText>
    <View style={{ minHeight: 170 }}>
      <NotificationCenter inline notifications={notifications}
        onOpen={(id) => notify({ message: "Opened " + id })}
        onMarkRead={(id) => setNotifications((items) =>
          items.map((item) => item.id === id ? { ...item, read: true } : item))} />
    </View>
    <NKText variant="heading">Loading and motion</NKText>
    <AnimatedProgressBar value={selected.length} max={records.length}
      accessibilityLabel="Selected examples" />
    <ShimmerSkeleton width="100%" height={25} />
    <ListSkeleton rows={2} />
    <TableSkeleton rows={2} />
    <ErrorBoundary><NKText tone="muted">Error boundary render fallback is available.</NKText></ErrorBoundary>
  </View>;
}
