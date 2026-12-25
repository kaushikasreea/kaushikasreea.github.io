# Maintenance and release checklist

[Handoff](CHATGPT_HANDOFF.md) · [Architecture](ARCHITECTURE.md) · [Asset guide](ASSET_GUIDE.md) · [Pages runs](https://github.com/kaushikasreea/kaushikasreea.github.io/actions)

## Local preview

Use a clean checkout of the current branch. Check `git status --short` and `git log -3 --oneline` before changing files. A downloaded ZIP also works for a local preview. Run from the directory containing `index.html`.

```sh
python3 docs/check_site.py
node --check portfolio-v20.js
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/). Stop the server with Ctrl+C. On Windows, `py -3` can replace `python3`. Python 3.9+ is sufficient. Node is only used for optional JS syntax checking and SVG exports. No dependency installation is needed.

## Common edits

| Change | Procedure |
| --- | --- |
| Project | Use a neutral subject in `#project-list`. Give the question, actions and tools. Omit engagement counts, proprietary identifiers, architecture details and internal results. Review About, metadata and README together. |
| Endorsement | Keep the original wording, a professional role and the LinkedIn source. Confirm public use. Check `.quote.slide` labels, visible state, counter and zero-based `data-slide` controls. |
| Milestone | Use neutral illustrations. Keep source links on LinkedIn. Check file metadata, alt text, hostnames and paths before publication. |
| LinkedIn or email | Check both profile buttons, six recommendation sources, six activity links and README. Keep the contact, copy and request addresses synchronized. |
| Résumé | Keep the file private. Verify that the header area and footer open an email request with the same subject. |
| Theme or artwork | Change CSS tokens or the inline SVG. Review the [palette and portrait](DESIGN_SYSTEM.md) and regenerate the visual references if needed. |
| File revision | When CSS or JavaScript changes, update its `?v=` value in `index.html` with the first ten characters of its Git blob ID so returning visitors get matching assets. If renaming, change every reference including preload, Open Graph, documentation and CSS URLs. |

## Manual acceptance checks

- **Phone** at 360 and 390 px. Check portrait, role, actions, About disclosure, skills, touch scrolling, email requests and footer. Look for sideways overflow.
- **Tablet and desktop** around 760/761, 955/956 and 1100/1101 px, then 1440 and 1920 px. Check the menu transition, hero alignment, table and project spacing.
- **All four themes.** Check punctuation, icons, illustrations and control contrast. Reload and check Corporate Hybrid. Check browser Back after leaving the page.
- **Project links.** Try `#safety` and `#experience`. Selecting a second topic closes the first. Expand all, collapse all and check scroll position.
- **Interactions.** Cycle all endorsements. Try swipe, arrow keys, Escape, the post rail, email copy, résumé requests and the return arrow. Check reduced motion.
- **External links.** Open relevant LinkedIn sources and check the destination. A sign-in requirement may prevent an anonymous content check. Report any unverifiable target. Review the browser console for new errors.

## Publish and verify

1. Inspect `git diff --check` and `git diff`. Stage only the intended paths and review `git diff --cached`. Avoid staging local archives, temporary screenshots or credentials.
2. Use a reviewed branch or an authorized direct commit. The publishing source is **Settings → Pages → Deploy from a branch → main → /(root)**. Keep `.nojekyll` and `index.html` in the root. A documentation commit can also trigger a deployment.
3. Match the latest Pages run to the intended commit SHA. Once it succeeds, use a checkout of that exact commit and run `python3 docs/check_site.py --live`. Open [the public page](https://kaushikasreea.github.io/) and repeat the checks relevant to the edit.
4. Report the commit and deployment result separately. Record behavior changes in [development history](DEVELOPMENT_HISTORY.md). No second hosting upload or redirect is required.

The [checker](check_site.py) checks structure, links, asset use, topic IDs, the lack of public downloads and request destinations. Live mode compares the page, CSS, JS and assets with published bytes. Use the original Git line endings. Check retired URLs separately. The checker does not run JavaScript or sign in to other services.

## Recovery

If the deployment fails, inspect its first failed step, the publishing source and case-sensitive paths. If a live file differs, confirm the run SHA and allow the Pages cache to refresh before editing again. A previous successful deployment can still be visible.

Fix faults on the current branch, review the changes and repeat the checks. Older releases contain superseded material. Avoid rolling back to versions that would republish private documents, details or photographs.
