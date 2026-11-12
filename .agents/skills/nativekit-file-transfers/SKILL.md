---
name: nativekit-file-transfers
description: Implement and review upload/download components and fifth tarball, preserving app-owned backend and picker adapters.
---
# NativeKit file transfers
1. Read AGENTS.md, docs/identity-consent-files.md and docs/distribution.md.
2. Do not hardcode UVSE APIs, Sanity, credentials, company/branch IDs or Expo native modules.
3. Keep queued, uploading, processing, completed, failed and cancelled states distinct. Never mark server processing as completed.
4. Inject picker, transport, download and share callbacks. Server validates actual bytes, MIME, authorization and malware.
5. Test duplicate/limit rejection, abort, retry, slow network, partial batch errors, accessibility and secure file handling.
6. Pack, checksum and test an isolated Expo consumer using all five local tarballs.
7. Update showcase, tests, status and release documentation. Production certification requires real device evidence.
