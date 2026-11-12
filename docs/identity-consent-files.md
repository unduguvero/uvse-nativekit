# Identity, recovery, consent and files

Status: pre-release feature branch source only. Not yet verified on devices or clean tarball consumers.

## Branding and font roles
`BrandProvider` accepts app-owned `BrandIdentity` (name, shortName, tagline, logo, logoDark, accessibilityLabel). `BrandLogo`, `BrandHeader`, `AppIdentity` and `BrandBackground` are generic. Branding data, image URLs, font assets and localization are supplied by the consuming app, never by NativeKit.

`NativeKitProvider` typography overrides include heading, body, mono, display and numeric. `NKText` supports display, title, heading, subtitle, body, label, button, caption, mono and numeric. The Expo application must register font assets and matching weights before providing family names. Brand adapters from uvse-design-tokens are separate future work.

## Recovery and code inputs
`RecoveryCodeInput` is a controlled, obscured input; `SecureCodeDisplay` masks codes until the host explicitly sets revealed=true. `RecoveryCodeGrid`, `RecoveryCodeBackup` and `CodeVerificationCard` provide reveal/acknowledge/verify UI without logging, storing, validating or regenerating secrets.

The app/backend must authorize reveal after reauthentication, enforce single-use recovery, protect screenshots/app switcher, manage clipboard expiry, ensure auditability, and remove codes from memory when the screen closes. NativeKit is not an authentication service.

## Consent
`ConsentGroup`, `ConsentCheckbox`, `PrivacyPolicyAcceptance`, `TermsAcceptance`, `ConsentReviewCard`, `missingRequiredConsents` and `consentSummary` support explicit versioned UI choice. Optional marketing consent stays independent. Nothing is pre-accepted. UI state is not legal evidence: the server records authenticated user, policy version, context, timestamps and acceptance/revocation.

## Links and sections
`Link`, `ExternalLink`, `DeepLink`, `CopyableLink`, `LinkPreview` and `isAllowedExternalUrl` provide actions and HTTPS-only external URL policy, without assuming an application router or clipboard. `Section`, `SectionHeader`, `SectionDescription`, `SectionActions`, `SectionDivider` provide consistent grouping.

## Files package
@uvse/nativekit-files is a fifth separately built local `.tgz` package with a @uvse/nativekit peer. Generic data structures: FileDescriptor, FileLimits, UploadItem, UploadState. Pure helpers validateFileDescriptors, aggregateUploadProgress, formatFileSize check metadata and progress; the backend still validates real bytes, authorization, file types, sizes, malware, and audit events.

UI exports: FilePreview, FileAttachmentCard, DocumentUploader, ImageUploader, AvatarUploader, UploadProgressCard, UploadQueue, BulkUploadManager, DownloadButton, DownloadProgress and FileActionMenu.

`useUploadQueue({ transport, limits, concurrency })` exposes items, add, start, cancel, remove, retry, confirm, summary and busy. Transport receives a FileDescriptor, AbortSignal and onProgress callback, and must return a server-informed state of completed or processing. Processing is not completed. The host should call confirm only upon independently verified server acknowledgment.

File pickers, OS permissions, file reads, resumable network protocol, download saves, share sheets, remote credentials, temporary URI lifecycle and secure storage remain host-owned. File selection/action UI never assumes Expo or a particular cloud API.

## Acceptance checklist
- Core source builds, typechecks and is documented with stable exports.
- Unit tests cover policy validation, size limits, duplicate files, progress and confirmation transitions.
- A clean standalone Expo consumer installs all five immutable local tarballs and bundles on Android/iOS without registry fallback.
- Android phone/tablet and iPhone/iPad verify focus, dynamic text, readers, keyboard, dark/light, reduced motion, uploads, retries and error recovery.
- Sensitive recovery screens mask values and suppress logs/screen captures at app level; consent evidence is server-authoritative.

See STATUS.md for pending gates; do not describe this implementation as production certified.
