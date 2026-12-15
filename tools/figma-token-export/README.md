# Grow Token Export (Figma plugin)

Read-only plugin that exports Figma variables in the raw format the token scripts expect. Works without Figma Enterprise.

## Install (once per designer)
1. Figma desktop → *Plugins → Development → Import plugin from manifest…*
2. Pick `tools/figma-token-export/manifest.json`.

## Use
1. Open **Grow - Colors** → *Plugins → Development → Grow Token Export* → **Download** → save as `tokens/figma-export/grow-colors.raw.json`.
2. Open **Grow - DS** → *Export variables* → save as `tokens/figma-export/grow-ds.raw.json`.
3. In **Grow - DS** → *Export component layout* → save as `tokens/figma-export/grow-ds-components.raw.json`.
   It reads padding, gap, radius, sizes and bound variables of every variant on the component pages.
4. Run `npm run tokens` and open a PR with the changes. Check `reports/component-spacing-audit.md` for
   values Figma should bind to Grow variables.

Which layer and field becomes which component token is set in `scripts/component-map.mjs`.

The plugin detects which file it runs in by the `Theme Tokens` collection. It skips the `Dataset` collection and empty collections.
If a token points at a new collection the scripts don't know, the export stops with a clear message — update `encodeAlias()` here and `aliasRef()` in `scripts/figma-ds-to-dtcg.mjs`.
