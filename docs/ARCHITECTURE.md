# Architecture

[Handoff](CHATGPT_HANDOFF.md) · [Maintenance](MAINTENANCE.md) · [Live page](https://kaushikasreea.github.io/)

GitHub Pages serves `main` from `/(root)`. The page runs directly in the browser. There is no package manager, backend, database, server-side include or build command. Serving the root over HTTP is enough for a local preview.

| Source | Responsibility |
| --- | --- |
| [index.html](../index.html) | Content, metadata, section order, inline SVG symbols, portrait scene, reusable controls and outbound links. |
| [portfolio-v18.css](../portfolio-v18.css) | Local fonts, color variables, section layouts, motion, responsive breakpoints, reduced motion and forced colors. |
| [portfolio-v14.js](../portfolio-v14.js) | Deferred interaction code. It queries the DOM once during startup and attaches listeners. |
| [assets](../assets/) | Approved media, logos, favicon, fonts, licenses and the single résumé. |
| [.nojekyll](../.nojekyll) | Empty file retained for direct static publishing. |
| [docs](./) and [AGENTS.md](../AGENTS.md) | Public maintenance material. The visitor page has no dependency on these files. |

## Find the right markup

Search for an ID in `index.html`. The JS scroll tracker uses `main > section`. Keep new top-level sections in the same order as their navigation links.

| Anchor | Related selectors and behavior |
| --- | --- |
| `#overview` | `.hero-copy`, `.portrait-scene`, `.hero-meta` and `.stats`. The hero contains the filter reused by the post avatars. |
| `#about` | `.story` on desktop, `.mobile-story` on compact screens, `.contributions` and `.client-list`. Update both stories together. |
| `#expertise` | `table.skills` has area, skills and application columns. Preserve header scopes and mobile labels. |
| `#projects` | `#project-list` contains five disclosures. `#microsoft` has one case, `#nxp` four and `#blue-cheetah` one. `#training` and `#internship` are additional work and sit outside the six-client-project count. |
| `#endorsements` | `.reviews` holds six sourced quotes. The first is Salem Boudjelel’s. Arrows, swipe, keyboard, individually labeled dots and a live counter share the same index. |
| `#certifications` and `#education` | Separate credential areas, certification first. One certificate and two education cards at handover. |
| `#highlights` | The three-picture client visit, tape-out note and four Technical perspectives cards are independent components. |
| `#contact` | The mail link, visible copy target and LinkedIn link sit here. The footer repeats the résumé link. The floating arrow targets `#overview`. |

## Interaction contracts

**Header and theme.** `navState` and `themeState` update menu state, focus and accessibility attributes. `applyTheme` matches a `data-choice` and updates the root attribute, checked item, button label and browser color. The initial value comes from HTML. A persisted `pageshow` reapplies the default. `spy` updates the current location and shows the return arrow after 250 pixels.

**Projects.** `displayOne` handles an individual selection. Opening a client via its logo or URL reveals the matching case. The explicit bulk button controls the multi-open state. The summary handler measures the scroll shift after another disclosure closes. `syncButton` updates the button label. Preserve IDs for shared deep links.

| Old fragment | Current destination |
| --- | --- |
| `#experience` or `#timeline` | `#projects` |
| `#credentials` | `#certifications` |
| `#spotlight` | `#about` |
| `#recommendation` or `#recommendations` | `#endorsements` |

These are in-page aliases handled by `goToHash`. They require no old domain or server redirects.

**Photos and endorsements.** `carousel` applies `hidden`, counter and dot state. `swipe` and `arrows` handle gestures and keys. The gallery builds a list from its three images. The separate tape-out note is appended at index 3. `showPhoto`, `changePhoto` and the dialog close listener use the literal value 3. Update them and both `data-photo="3"` triggers if the photo count changes.

**Writing and contact.** `articleLayout` calculates spacing from the first two `.paper` elements. `updateRange` updates the visible range. The script assumes both cards and `.post-window` exist. Removing them without updating the script can interrupt startup before `.copy-btn` is bound. The clipboard fallback selects the address for manual copying.

## External boundaries

The canonical and Open Graph URLs use the public GitHub Pages origin. LinkedIn pages are outbound links. Content is stored locally and never pulled from a live LinkedIn feed. The email action invokes the visitor’s mail app. Search visibility is restricted by the existing robots directive. Anyone with the public link can still access the files.
