# Workflow and onboarding patterns

Workflow statuses: not_started, draft, in_progress, pending_sync, awaiting_approval, blocked, paused, completed, failed, rejected, cancelled. The pure state machine rejects unsupported transitions.

Wizard controller: steps have id, label, description, optional validate callback. Calling next validates the current step, then advances or invokes consumer onFinish at the last step. **App must await backend acknowledgment in onFinish**. A false validation result or thrown error keeps the wizard in place and displays a persistent error.

## Application composition guidance
- Admin: organization creation -> branch configuration -> membership invitation -> security enrollment -> readiness review.
- Work/POS: branch opening -> daily count -> work session -> reconciliation -> verified close.
- These are **examples only**; do not encode branch/till/company features in NativeKit.
- Local drafts or resumed onboarding use consumer-provided secure persistence and schema versions.
- The backend owns concurrency, permissions, settlement, stock and workflow status.
- Invalid or outdated drafts must show a conflict state rather than be applied blindly.

## Accessibility
Announce step number, label, validation failure and status. Allow back navigation without data loss; never trap users in an uncloseable tutorial. Reduced motion and large font use must not hide actions.

## Further features planned
Guided tours and spotlight; conditional step graphs; async job tracker; progress timeline; cancel/pause/resume adapter; multi-operator approval; pending sync display; form library integration.

## Advanced journey and recovery (source implemented)
Use `validateJourney` to check node references, `resolveNextStep` with a consumer-supplied branch key, and `validateDraft` before resuming persisted drafts. Never let the client decide server revision or permission. The `DraftStorageAdapter` is only a TypeScript interface: use encrypted host storage where sensitive drafts exist and reconcile state with the backend before submit.

`GuidedTour` currently uses modal slides (not anchored spotlight). `ApprovalPanel` invokes provided callbacks; a verified server response is required to show completed. `JobProgressCard` is an external-status view; do not fake completion by counting local messages. See docs/advanced-components.md.
