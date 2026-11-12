# Advanced component APIs — prerelease foundation

This document describes **source-implemented components**, not production-certified behaviors. See STATUS.md for verification blockers. No enterprise app should consume the package from a production release until the tarball and device gates pass.

## Advanced forms
\`SelectField\`: controlled \`value: string | null\`, \`onChange\`, \`options: Choice[]\`, searchable/clearable/disabled/error. Native modal contains a virtualized options list.

\`MultiSelectField\`: controlled \`values: string[]\`, \`onChange\`, \`maxSelected\`, \`options\`, disabled/error. No implicit backend mutation.

\`NumberField\` and \`CurrencyField\`: controlled **decimal strings**. The helper \`normalizeDecimalInput(input, precision, allowNegative)\` sanitizes UI input. **Not** a monetary settlement engine, international currency parser, financial rounding policy or localized formatter. App must validate amounts and use server/decimal math.

\`DatePickerField\` and \`TimePickerField\`: require consumer-provided \`onOpen(current, commit)\` callback. They validate ISO date (\`YYYY-MM-DD\`) and 24-hour time (\`HH:mm\`), respectively, before committing; they do **not** include a built-in native calendar/clock picker. This keeps the core package free of platform picker dependencies. Applications can inject a tested Expo/native picker.

\`validateForm(values, validators)\`: synchronous pure helper returning a field-to-error dictionary. Complex schemas, cross-field dependencies and server validation remain app concerns.

## Large data
\`VirtualizedDataTable<T>\`: \`rows\`, \`columns\`, \`keyExtractor\`, optional \`selectedKeys/onSelectionChange\`, \`onRowPress\`, \`searchableText\`, and \`pageSize\`. Uses vertical FlatList for the page and a horizontal ScrollView for table columns. Client-side sorting/filtering/pagination are deterministic; **not** a server-driven table query adapter. Sorting is stable; selection is controlled. Accessibility and huge-data/tablet profiling are pending.

\`MasterDetail<T>\`: controlled \`selected\`, \`onSelect\`, \`renderListItem\`, \`renderDetail\`. Compact mode shows list or detail; expanded mode shows both. Uses available logical width.

\`Timeline\`, \`MetricCard\`, \`ListItem\`, \`DescriptionList\`: generic, presentation-only building blocks.

## Overlays/feedback
\`CommandPalette\` takes commands with \`onRun\` callbacks. It preserves a persistent inline error if an async command throws; no command has implicit authorization.
\`Popover\` is an **inline anchored prototype**: it requires a non-clipping parent and has no dynamic viewport collision detection. Prefer the modal Dialog/BottomSheet for critical mobile actions.
\`Tooltip\` supports long press and an accessibility hint; robust keyboard hover/focus remains pending.
\`NotificationCenter\` is a controlled list with \`onOpen\` and \`onMarkRead\`, not a push notification service.
\`Banner\`, \`Snackbar\`, and \`ErrorBoundary\` provide persistent feedback and a retry/fallback path.

Toast API:
\`\`\`tsx
const { notify, update, dismiss } = useToast();
const id = notify({ key: "import-42", tone: "loading", message: "Uploading…", durationMs: 0 });
update(id, { tone: "success", message: "Upload verified" });
\`\`\`
\`key\` deduplicates an active toast. Loading defaults to persistent until update/dismiss. Supply \`topInset\` to ToastProvider from the host safe-area system. Swipe-to-dismiss, focus management and complete portal integration remain pending.

## Animation/visuals
\`ShimmerSkeleton\`, \`AnimatedProgressBar\`, \`SlideIn\` honor reduced-motion; basic React Native Animated is used (no mandatory Reanimated dependency).
SVG charts live in \`@uvse/nativekit-charts\`: \`LineChart\`, \`BarChart\`, \`DonutChart\`, \`GradientPanel\`, \`GradientBackground\`, \`GradientButton\`, \`ImageOverlayCard\`, \`IllustrationFrame\`. Host must install compatible \`react-native-svg\` as a singleton peer. Charts provide textual accessibility summaries; custom palettes/backgrounds require independent contrast testing.

## Workflow additions
\`validateJourney\`, \`resolveNextStep\`: pure branching graph helpers, not a full BPMN/finite-state interpreter. They enforce target existence but do not yet detect cycles or unreachable nodes.
\`WorkflowDraft\`, \`DraftStorageAdapter\`, \`validateDraft\`: versioned draft model; storage, encryption and server reconciliation belong to the consumer.
\`confirmOperation\` requires an explicit server revision but does **not** validate server response authenticity; only a trusted API client can supply evidence.
\`ResumePrompt\`, \`GuidedTour\`, \`OnboardingCarousel\`, \`ApprovalPanel\`, \`JobProgressCard\`, \`WorkflowTimeline\` are generic UI patterns. GuidedTour currently implements a modal carousel, **not** an anchored spotlight tour. ApprovalPanel only invokes callbacks: it never grants permission or marks business approval itself.

## Platform limitations to resolve before stable release
- Native picker integrations, input-method, focus order and one-time-code autofill on physical devices
- True portal overlays, viewport collision, TV/keyboard/switch controls, consistent interactive dismissals
- Virtualized tables with remote pagination, sticky headers, column resizing and select-all on server pages
- Usability of very large text, VoiceOver/TalkBack, RTL and international currency/date formats
- Image contrast, scrim performance, SVG rendering, 60fps baseline and dark theme audits
- Packaged Expo consumer build, iOS/Android actual device testing and security review

## Follow-up polish components
`Avatar`, `ProfileCard` and `Accordion` are generic presentation components. `FilePickerField` accepts consumer picker callbacks and does not request permissions by itself. `ProgressRing`, `GradientBorder`, `ChartLegend` and `ChartTooltip` live in the SVG graphics package. `AnimatedTabs` provides a reduced-motion-aware equal-width indicator; it does not own routing. Journey validation now rejects cycles and unreachable nodes by default.
