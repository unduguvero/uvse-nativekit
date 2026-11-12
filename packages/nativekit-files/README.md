# @uvse/nativekit-files

Generic file selection, preview, upload, batch upload, transfer state, download actions and attachment UI.

The package **does not** perform document/photo selection, filesystem reads, network requests, download writes, share-sheet operations, permission requests or backend authorization. Inject these through callbacks in the app.

Run \`pnpm pack:local\` at workspace root. Use \`@uvse/nativekit\` as a single peer dependency in the host application. No registry publication is required.
