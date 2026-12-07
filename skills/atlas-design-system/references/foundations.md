# Foundations (full spec: `design.md`; values: `assets/atlas/styles/tokens.css`)

- **Type**: composite tokens, use as `[font:var(--bodySm)]`. Display (Manrope 700): `--displayXl/Lg/Md`. Inter 600: `--headingLg/Md/Sm`, `--titleMd/Sm`, `--subtitleMd/Sm`. Inter 400: `--bodyLg/Md/Sm`, `--captionMd/Sm`. Inter 500: `--labelMd/Sm`, `--overlineBase`. Inter weights are only 400/500/600, so never `font-bold` outside Manrope Display. Body default is `--bodyMd` (16); `--bodySm` for tables and secondary text.
- **Spacing**: `--spacing4xs`=2, `3xs`=4, `2xs`=8, `Xs`=12, `Sm`=16, `Md`=20, `Lg`=24, `Xl`=32, `2xl`=40 ... `9xl`=256px. Sizes: `--size*`.
- **Radius**: `--border4xs`=2 up to `--border4xl`=56 (`3xs`=4, `2xs`=8 component default, `Xs`=12, `Sm`=16), `--borderFull`=999px.
- **Elevation**: `--level1` cards/panels, `--level2` dropdowns, `--level3` popovers/tooltips, `--level4` modals/toasts. Level 0 is flat. No other shadows.
- **Color**: semantic tokens (`--text-*`, `--icon-*`, `--surface-*`, `--border-*` with `weak|default|medium|strong`) over raw steps. Status colors: info, success, warning, danger. White on filled surfaces is `--neutral0`. No gradient tokens: solid `--primary500`.
- **Avatar**: "Initial" is a filled circle, white semibold initials, background `--{neutral|primary|info|success|danger|warning}500`, sizes 16/20/24/32/36/40/48/56/64/72/80px.
- **Icons**: design.md specifies Material Symbols; components draw a few inline SVGs (`lib/icons.tsx`) and accept any icon component. Flags are SVGs, never emoji.
- **Dark theme**: Figma has no dark tokens; `theme.css` is a code-side addition.
