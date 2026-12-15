# Grow Token Export (Figma plugin)

Read-only plugin that exports Figma variables in the raw format the token scripts expect. Works without Figma Enterprise.

## Install (once per designer)
1. Figma desktop → *Plugins → Development → Import plugin from manifest…*
2. Pick `tools/figma-token-export/manifest.json`.

## Use
1. Open **Grow - Colors** → *Plugins → Development → Grow Token Export* → **Download** → save as `tokens/figma-export/grow-colors.raw.json`.
2. Open **Grow - DS** → run it again → save as `tokens/figma-export/grow-ds.raw.json`.
3. Run `npm run tokens` and open a PR with the changes.

The plugin detects which file it runs in by the `Theme Tokens` collection. It skips the `Dataset` collection and empty collections.
If a token points at a new collection the scripts don't know, the export stops with a clear message — update `encodeAlias()` here and `aliasRef()` in `scripts/figma-ds-to-dtcg.mjs`.
