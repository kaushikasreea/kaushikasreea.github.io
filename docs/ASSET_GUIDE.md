# Asset guide

[Handoff](CHATGPT_HANDOFF.md) · [Published assets](../assets/) · [Design system](DESIGN_SYSTEM.md)

The site uses the files in `assets/` and the markup in `index.html`. The reference artwork below lives in `docs/`.

## Design references

| Reference | Use |
| --- | --- |
| [GitHub avatar](github-avatar.png) | 512 × 512 PNG, 376,115 bytes. The selected peach-background GitHub profile export. Changing this file does not update the GitHub account. |
| [Circuit artwork](hero-circuit.svg) | Editable, static Corporate Hybrid circuit layer with the original masks and paths. The portrait is a separate asset. |
| [SVG symbol sheet](icons.svg) | All 26 inline symbols, each labeled with its HTML identifier. |

![Portfolio symbol sheet](icons.svg)

The live SVG definitions are in [index.html](../index.html). Edit those definitions first. Run `node docs/export-art.mjs` to refresh the two vector references. The [exporter](export-art.mjs) uses Node built-ins, resolves four hero colors and two symbol colors, and removes the photograph from the circuit export. Review those constants after a palette change. Preview the new SVGs before committing.

## Portrait and identity

| Source | Use and replacement details |
| --- | --- |
| [kaushika-v14.webp](../assets/kaushika-v14.webp) | Transparent 1,086 × 1,448 portrait. Referenced by image preload, `og:image`, the hero SVG image and four post avatars. For the approved contrast and fabric treatment see [the filter notes](DESIGN_SYSTEM.md). |
| [ks-v9.svg](../assets/ks-v9.svg) | Transparent browser icon with a dark-tab media query. The page logo uses the separate inline `#logo` symbol. |

## Professional highlights

| Source | Placement |
| --- | --- |
| [exchange.svg](../assets/exchange.svg) | Decorative network globe for the engineering exchange. |
| [signoff.svg](../assets/signoff.svg) | Decorative chip and checkmark for verification planning. |
| [formal.jpg](../assets/formal.jpg) · 800 × 1,067 | Book image in the first Technical perspectives card. |
| [three-cs.jpg](../assets/three-cs.jpg) · 800 × 800 | Original illustration in the second card. The other two cards use linked previews. |

Use descriptive alt text for meaningful images and empty alt text for decorative artwork. Review media and metadata for sensitive details. Keep the original source links with the posts. The licenses below apply to fonts only.

## Fonts

| Family | Files | License |
| --- | --- | --- |
| DM Sans | [400](../assets/fonts/DMSans_400Regular.woff) and [700](../assets/fonts/DMSans_700Bold.woff) | [SIL OFL 1.1](../assets/fonts/dm-sans-LICENSE.txt) |
| DM Mono | [400](../assets/fonts/DMMono_400Regular.woff) | [SIL OFL 1.1](../assets/fonts/dm-mono-LICENSE.txt) |
| Manrope | [700](../assets/fonts/Manrope_700Bold.woff) | [SIL OFL 1.1](../assets/fonts/manrope-LICENSE.txt) |

Head preloads point to DM Sans 400 and Manrope 700. Update them with any relevant `@font-face` change. Keep the corresponding licenses with the distributed files.

## Résumé requests

The two request links open a mail draft. Keep the document outside the public repository.

## Release ledgers

[RELEASES.csv](RELEASES.csv) lists archive sizes, entry counts and two SHA-256 values per version, one for the whole package and one for its HTML. [RELEASE_FILES.csv](RELEASE_FILES.csv) tracks additions, modifications and removals relative to the preceding package. Historical paths for retired private assets use neutral labels. Byte counts and release fingerprints are unchanged. Removed rows describe the previous file. These fingerprints let a maintainer check a separately held archive without distributing obsolete files.
