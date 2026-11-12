---
name: nativekit-identity-security
description: Implement and audit branding, recovery, OTP, consent, links and fonts with security/accessibility acceptance.
---
# NativeKit identity and security
1. Read AGENTS.md, docs/identity-consent-files.md and STATUS.md.
2. Keep branding app-provided and free from UVSE-specific identities in the reusable library.
3. Register font binaries only in the host; never embed or distribute proprietary fonts here.
4. Mask recovery codes, avoid logging or persistence, and require host-owned authorized reveals; test screenshot protection in apps.
5. Consent must be explicit, policy-versioned, unbundled where optional and recorded only by the backend.
6. Restrict external links to allowed HTTPS origins; route navigation and clipboard through host callbacks.
7. Add accessibility, interactive showcase, pure tests and update component catalogue and status.
