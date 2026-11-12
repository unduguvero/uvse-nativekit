# UVSE NativeKit — responsive workspace showcase
This is a demonstration of the component kit inside an Undugu Vero-style community-management app.

- Phones: fixed bottom navigation with overview, communities, wallets, inbox, and library.
- Tablets and desktop-sized windows: persistent sidebar with an expanded member directory and appearance controls.
- Content: semantic UI foundations, a real component gallery, grouped sample memberships, wallet and approval previews, responsive metrics, empty states and feedback.
- Mock data disclosure is persistent. Buttons that would normally call UVSE APIs do **not** send invitations, grant permissions, approve transfers, or move money.
- Application security, authorization, money movement and backend audit records are exclusively the responsibility of the UVSE host apps and uvse-api.

`corepack pnpm install` then `corepack pnpm build` and `corepack pnpm showcase`.
For device testing, use `corepack pnpm --filter @uvse/nativekit-showcase android` or `ios`.
Expo SDK 58 migration must pass `expo install --check`, TypeScript, Android and iOS builds before a release.
