# Architecture

[Handoff](CHATGPT_HANDOFF.md) · [Maintenance](MAINTENANCE.md) · [Live page](https://kaushikasreea.github.io/)

GitHub Pages serves `main` from `/(root)`. The page runs directly in the browser. There is no package manager, backend, database, server-side include or build command. Serving the root over HTTP is enough for a local preview.

| Source | Responsibility |
| --- | --- |
| [index.html](../index.html) | Content, metadata, section order, inline SVG symbols, portrait scene, reusable controls and outbound links. |
| [portfolio-v20.css](../portfolio-v20.css) | Local fonts, color variables, section layouts, motion, responsive breakpoints, reduced motion and forced colors. |
| [portfolio-v20.js](../portfolio-v20.js) | Deferred interaction code. It queries the DOM once during startup and attaches listeners. |
| [assets](../assets/) | Portrait, local illustrations, article images, favicon, fonts and licenses. |
| [.nojekyll](../.nojekyll) | Empty file retained for direct static publishing. |
| [docs](./) and [AGENTS.md](../AGENTS.md) | Public maintenance material. The visitor page has no dependency on these files. |

## Find the right markup

Search for an ID in `index.html`. The JS scroll tracker uses `main > section`. Keep new top-level sections in the same order as their navigation links.

| Anchor | Related selectors and behavior |
| --- | --- |
| `#overview` | `.hero-copy`, `.portrait-scene`, `.hero-meta` and `.skills-strip`. The portrait and post avatars share a filter. |
| `#about` | Update the desktop `.story`, compact `.mobile-story` and `.contributions` together. |
| `#expertise` | `table.skills` has area, skills and application columns. Preserve header scopes and mobile labels. |
| `#projects` | Topic links open `#registers`, `#power`, `#safety`, `#coverage` and `#interfaces`. Design and testbench work uses `#training` and `#internship`. |
| `#endorsements` | Six LinkedIn excerpts with role-based attribution and source links. Arrows, swipe, keyboard and dots share a live counter. |
| `#certifications` and `#education` | Separate credential areas, certification first. One certificate and two education cards at handover. |
| `#highlights` | Two illustrated milestones and three Technical perspectives cards. Navigation appears when the cards need more than one screen. |
| `#contact` | Email, copy control, LinkedIn and GitHub. Both `.resume-request` links open the same email address with a subject. |

## Interaction contracts

**Header and theme.** `navState` and `themeState` update menu state, focus and accessibility attributes. `applyTheme` matches a `data-choice` and updates the root attribute, checked item, button label and browser color. The initial value comes from HTML. A persisted `pageshow` reapplies the default. `spy` updates the current location and shows the return arrow after 250 pixels.

**Projects.** The featured GitHub project appears before `#project-list`. The waveform and code tour use local content and buttons inside `.project-demo`. The cycle labels, signals and addresses share the same grid. When updating the excerpts, check the linked source lines and the accessible timing description.

`displayOne` handles selection by summary or topic URL. The bulk button expands and collapses all topics. The summary handler maintains scroll position. Old links with an unknown fragment fall back to the projects section.

| Old fragment | Current destination |
| --- | --- |
| `#experience` or `#timeline` | `#projects` |
| `#credentials` | `#certifications` |
| `#spotlight` | `#about` |
| `#recommendation` or `#recommendations` | `#endorsements` |

These are in-page aliases handled by `goToHash`. They require no old domain or server redirects.

**Endorsements.** `endorsements` sets the visible excerpt, counter and dot state. `swipe` and `arrows` handle gestures and keys.

**Writing and contact.** `articleLayout` calculates spacing from the first two `.paper` elements. `updateRange` updates the visible range. The script assumes both cards and `.post-window` exist. Removing them without updating the script can interrupt startup before `.copy-btn` is bound. The clipboard fallback selects the address for manual copying.

## External boundaries

The canonical and Open Graph URLs use the public GitHub Pages origin. LinkedIn pages are outbound links. Content is stored locally and never pulled from a live LinkedIn feed. The email action invokes the visitor’s mail app. Search visibility is restricted by the existing robots directive. Anyone with the public link can still access the files.
