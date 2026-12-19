# Design system

[Handoff](CHATGPT_HANDOFF.md) · [Stylesheet](../portfolio-v18.css) · [Assets](ASSET_GUIDE.md)

## Four palettes

Corporate Hybrid is the initial choice on every new visit. A manual change applies to the current visit. Keep the two members of a pair visually consistent above the fold. The page and card surfaces distinguish the hybrid and dark variants.

| Menu label | `data-theme` | Hero | Hero accent | Page | Body accent |
| --- | --- | --- | --- | --- | --- |
| Corporate Hybrid | `corporate-hybrid` | `#101b36` | `#42c5ff` | `#ffffff` | `#0068ba` |
| Corporate Dark | `corporate-dark` | `#101b36` | `#42c5ff` | `#101729` | `#42c5ff` |
| Professional Hybrid | `hybrid` | `#081523` | `#58e6c9` | `#ffffff` | `#006d65` |
| Midnight Navy | `midnight` | `#081523` | `#58e6c9` | `#091626` | `#58e6c9` |

`.hero-colors` maps local text, button and line variables to the hero palette. Use `--accent` for body icons, the waveform marker, active controls and title punctuation. The corporate pair intentionally uses two blues so accents stay legible on navy and white. LinkedIn buttons use brand blue. Client marks show original colors on both hybrids. Dark modes use light marks with a color reveal on hover-capable devices.

## Typography and layout

- Manrope 700 sets headings, DM Sans 400/700 sets body and UI text, and DM Mono 400 sets compact technical labels. Use the local files and keep fallbacks.
- The main wrapper uses a 1,240 px maximum width, 6% default gutters and a 76 px default header. Sections use fluid spacing. White hybrid panels, light rules and restrained shadows separate the skills table and project details.
- Check around 1,100 px for the navigation menu, 955 px for narrower layouts and 760 px for the stacked portrait. At 380 px and below verify the role line, primary buttons, contact area and full-story disclosure.
- Prefer flat surfaces. Reserve fading for the circuitry. Avoid tinted white backgrounds or a full-screen color cast.

## Anatomy of the hero

![Editable circuit artwork in the default palette](hero-circuit.svg)

The inline SVG uses a `-170 54 980 481` viewBox. The circuit is the layer behind the photo. The disc is centered at `(320,393)` so the head rises above it. A crop near the baseline is deliberate. The two fade masks soften the horizontal entry points near the name and edges. Three timing paths, rotating rings and trace pulses provide the engineering motif. Keep motion optional through `prefers-reduced-motion`.

The cutout uses `x=137`, `y=58`, `width=366` and `height=488`. Its source is the lighting-corrected WebP. The filter `#portrait-tone` applies 1.08 contrast around mid-gray, a deeper shadow curve and a warm-tone blend. It then selects light blue pixels in the lower 57% of the frame and blends in a saturation factor of 1.24. The final appearance depends on the filter as well as the file.

`#portrait-source` and `.post-avatar img` both reference that filter. A pre-graded replacement could receive the adjustment twice. Inspect hair edges, skin and shirt in the hero and post avatars at desktop and mobile widths. Open Graph uses the source image directly, without CSS or SVG filters.

## Interaction and accessibility

Keep visible keyboard focus, useful image descriptions, a descriptive menu label, logical reading order and predictable Escape behavior. Keep the carousels reader-paced. When adding motion use the existing no-preference media query. Recheck the still composition, keyboard path and forced-colors treatment.
