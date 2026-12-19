# Portfolio roadmap

[Handoff](CHATGPT_HANDOFF.md) · [Current projects](https://kaushikasreea.github.io/#projects)

## Next content decision

Keep the four Technical perspectives cards until Kaushika has original, public work ready to show. The planned replacement is a small selection of her own repositories. An empty repository or a “coming soon” card would take attention away from existing verification work.

A useful first entry would let a reader understand and reproduce one verification result. Use a personal example with permission to publish every file. Include a question, a short description of what Kaushika built, a runnable test command, expected output and a link to the specific repository or release. Keep employer code, proprietary waveforms and client-specific data out of the example.

## When replacing Technical perspectives

1. Keep the client visit and tape-out cards inside `#highlights`. Replace only the writing rail if the owner still wants that swap.
2. Update `.writing`, `.post-window`, `.paper` and the related CSS. The existing range calculation assumes two or more cards. A single project can use a static card.
3. Remove or guard `articleLayout`, `updateRange`, the article arrow binding and the scroll and resize listeners if retiring the rail. Verify email copy and the image viewer still work.
4. Check for unused post media and update [the inventory](ASSET_GUIDE.md) and link checks. Use the [release checklist](MAINTENANCE.md).

## Decisions reserved for the owner

- **Search visibility.** The current public page requests no indexing or archiving. Reconsider discovery and the public résumé together before changing that directive.
- **New evidence.** Refresh client counts, endorsements, professional milestones and credentials only from approved sources. Never infer an outcome, endorsement or role change.
- **Domain.** The GitHub Pages address is the permanent link at handover. A future domain change would require revisiting canonical, Open Graph, README and live verification URLs.

These are options for future work. No additional host, paid service, tracker or content feed is required.
