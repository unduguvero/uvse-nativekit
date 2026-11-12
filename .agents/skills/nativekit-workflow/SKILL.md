---
name: nativekit-workflow
description: Implement stepper, onboarding, wizard, progress and generic workflow state-management patterns.
---
# Workflow engineering
1. Read docs/workflows.md, STATUS.md and AGENTS.md.
2. Keep workflow state and network-request state distinct; never infer business completion from last wizard step.
3. Extend pure transition rules with tests first; throw or return structured errors on unsupported transitions.
4. Expose injectable validation, persistence, status and finalization adapters; no UVSE API imports.
5. Build stepper/checklist/timeline visuals with accessibility and compact/expanded layouts.
6. Cover pending_sync, paused, blocked, awaiting_approval, rejected, failed and resume paths.
7. Document concurrency and reconciliation responsibility of the consumer backend.
8. Update tests, showcase, docs and status.
