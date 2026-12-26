# Portfolio roadmap

[Handoff](CHATGPT_HANDOFF.md) · [Current projects](https://kaushikasreea.github.io/#projects)

## Adding another GitHub project

**My GitHub Projects** already features the [RISC-V Formal SVA Suite](https://github.com/kaushikasreea/riscv-formal-sva-suite) in `#projects`. The three Technical perspectives articles remain in `#highlights`. The current site has no placeholder projects.

The design for additional work keeps one featured project. For example, five approved repositories would mean one feature followed by four compact cards before the domain examples. Each card would have a project-specific image or diagram, a title, a two-line explanation of the verification question and method, and a **View on GitHub** link. Omit a separate “More Projects” heading. This layout is a proposal for future additions.

Use Kaushika’s own public examples with permission to publish the material. Check the repository link and, where available, the command and expected result a visitor can use to reproduce the example. Keep employer code, proprietary waveforms and client-specific data private.

## If the owner later retires Technical perspectives

1. Keep the engineering exchange and verification planning cards inside `#highlights`. Leave `#projects` intact.
2. Update `.writing`, `.post-window`, `.paper` and the related CSS. The existing range calculation assumes two or more cards.
3. Remove or guard `articleLayout`, `updateRange`, the article arrow binding and the scroll and resize listeners if retiring the rail. Verify email copy and the endorsement controls still work.
4. Check for unused post media and update [the inventory](ASSET_GUIDE.md) and link checks. Use the [release checklist](MAINTENANCE.md).

## Decisions reserved for the owner

- **Search visibility.** The current public page requests no indexing or archiving. Keep résumés private regardless of indexing preferences.
- **New evidence.** Refresh endorsements, professional milestones and credentials only from approved sources. Never infer an outcome, endorsement or role change.
- **Domain.** The GitHub Pages address is the permanent link at handover. A future domain change would require revisiting canonical, Open Graph, README and live verification URLs.

These are options for future work. No additional host, paid service, tracker or content feed is required.
