---
name: nativekit-svg-patterns
description: Add, theme, sanitize, compose and verify reusable SVG pattern decorations in the NativeKit patterns package.
---
# SVG pattern engineering
1. Read AGENTS.md, docs/patterns.md, docs/design-system.md, docs/variants.md and STATUS.md.
2. Never ship unreviewed external SVG XML. Strip scripts, images, foreignObject, URLs, untrusted CSS, masks/filters and embedded raster unless explicitly reviewed and supported.
3. Import sanitized local paths; preserve provenance, original identifiers and source SHA256; make substitutions with validated hex colors only.
4. Use NativeKitProvider's semantic color tokens for ambient defaults. Default intensity is ambient, not vivid; explicit brand palettes are opt-in.
5. Keep decorative pattern layers transparent, pointerEvents none and hidden from screen readers. Layer optional gradients under artwork, not above text.
6. Provide bounded opacity, scale/rotation, fitting and edge clipping. Prevent visual noise in operational/financial UI.
7. Add tests for all six geometries, palette safety, dark/light/system transitions, color slot completeness and URL/script exclusion.
8. Test Android/iOS rendering, runtime memory, contrast, dynamic type and packed Expo consumer. Update catalog, docs and status without claiming unrun checks passed.
