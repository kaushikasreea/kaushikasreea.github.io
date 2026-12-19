# Asset guide

[Handoff](CHATGPT_HANDOFF.md) · [Published assets](../assets/) · [Design system](DESIGN_SYSTEM.md)

The migration kept 19 files under `assets/`. The site depends on those files and the markup in `index.html`. The three design references below live in `docs/` and can be downloaded independently.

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
| [ms-v12.svg](../assets/ms-v12.svg) and [nxp-v12.svg](../assets/nxp-v12.svg) | Vector marks linking to `#microsoft` and `#nxp`. Check the light and dark behavior. |
| [blue-cheetah-v12.jpg](../assets/blue-cheetah-v12.jpg) | 800 × 600 image cropped in an inline SVG. `#bc-art`, `#bc-mono` and `#bc-colour` control the dark-surface versions. |

## Professional highlights

| Source and size | Placement |
| --- | --- |
| [office.jpg](../assets/office.jpg) · 800 × 600 | Team photograph, visit gallery index 0. |
| [gathering.jpg](../assets/gathering.jpg) · 800 × 600 | Colleague gathering, index 1. |
| [visit.jpg](../assets/visit.jpg) · 480 × 640 | Office exterior, index 2. Keep the vertical composition. |
| [tape-out.jpg](../assets/tape-out.jpg) · 800 × 800 | Original note displayed by two index 3 controls. The banner artwork is inline SVG. The dialog source also occurs in JavaScript. |
| [formal.jpg](../assets/formal.jpg) · 800 × 1,067 | Book image in the first Technical perspectives card. |
| [three-cs.jpg](../assets/three-cs.jpg) · 800 × 800 | Original illustration in the second card. The other two cards use linked previews. |

Keep the approved attribution, descriptive alt text and source link with each photo or quote. Confirm permission for new third-party material before publishing. These photos and brand marks have their own rights. The font licenses apply to fonts only.

## Fonts

| Family | Files | License |
| --- | --- | --- |
| DM Sans | [400](../assets/fonts/DMSans_400Regular.woff) and [700](../assets/fonts/DMSans_700Bold.woff) | [SIL OFL 1.1](../assets/fonts/dm-sans-LICENSE.txt) |
| DM Mono | [400](../assets/fonts/DMMono_400Regular.woff) | [SIL OFL 1.1](../assets/fonts/dm-mono-LICENSE.txt) |
| Manrope | [700](../assets/fonts/Manrope_700Bold.woff) | [SIL OFL 1.1](../assets/fonts/manrope-LICENSE.txt) |

Head preloads point to DM Sans 400 and Manrope 700. Update them with any relevant `@font-face` change. Keep the corresponding licenses with the distributed files.

## Owner-supplied résumé

[Approved three-page PDF](../assets/Kaushika_Sree_A___Senior_Design_Verification_Engineer_Resume.pdf) · 192,102 bytes at migration

SHA-256 at migration is `51a065f3a6cb68e12247a0edbdfa184ce1fd5dfc3d59293b01a71eb886c58fa9`.

The public exception applies only to the approved document. It contains the updated LinkedIn text and annotation. Keep one PDF with both links pointing to it. A new file needs owner approval for the exact public content. Check its page count, filename, link destination and visual appearance. Avoid copying its body into commits or documentation.

## Release ledgers

[RELEASES.csv](RELEASES.csv) lists archive sizes, entry counts and two SHA-256 values per version, one for the whole package and one for its HTML. [RELEASE_FILES.csv](RELEASE_FILES.csv) tracks additions, modifications and removals relative to the preceding package. Paths are relative to the old package’s site folder. Removed rows describe the previous file. These fingerprints let a maintainer check a separately held archive without distributing obsolete files.
