# Portfolio contributor guide

Start with [the handoff](docs/CHATGPT_HANDOFF.md). Read the files in the current branch and the latest request before changing anything. Earlier decisions are context. Kaushika can revise them.

## Work in the source

- The root is the deployed site. Edit `index.html`, its linked stylesheet and deferred script, or the relevant files in `assets/`. There is no separate build output.
- A change on `main` can go live automatically. Use the requested publication scope. Review the current diff and preserve unrelated edits. Never force push or commit login details, scratch files or backups.
- Keep claims attributable to approved work. The public client list is Microsoft, NXP Semiconductors and Blue Cheetah Analog Design. Keep client codes, confidential implementation details and phone numbers out of page content and documentation. Use only the approved downloadable PDF. Do not recreate it from the site.
- Preserve project-first navigation, readable mobile copy, keyboard controls, reduced motion and Corporate Hybrid on fresh visits. Keep the existing anchor links working. The owner can request a change to any of these.
- For edits to photos, icons, fonts or the résumé, see [the asset guide](docs/ASSET_GUIDE.md). For DOM and script dependencies see [architecture](docs/ARCHITECTURE.md).

## Verify and hand back

Run `python3 docs/check_site.py` and `node --check portfolio-v14.js` when available. Test affected interactions on phone and desktop using [the checklist](docs/MAINTENANCE.md). After an authorized deployment, compare the published files with the deployed checkout using `python3 docs/check_site.py --live`. Report test gaps explicitly.

Record meaningful behavior changes in [development history](docs/DEVELOPMENT_HISTORY.md), with the reason and verification. Keep relevant guides and SVG exports in sync. Do not rewrite the historical release fingerprints.
