# Maintenance and release checklist

[Handoff](CHATGPT_HANDOFF.md) · [Architecture](ARCHITECTURE.md) · [Asset guide](ASSET_GUIDE.md) · [Pages runs](https://github.com/kaushikasreea/kaushikasreea.github.io/actions)

## Local preview

Use a clean checkout of the current branch. Check `git status --short` and `git log -3 --oneline` before changing files. A downloaded ZIP also works for a local preview. Run from the directory containing `index.html`.

```sh
python3 docs/check_site.py
node --check portfolio-v14.js
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/). Stop the server with Ctrl+C. On Windows, `py -3` can replace `python3`. Python 3.9+ is sufficient. Node is only used for optional JS syntax checking and SVG exports. No dependency installation is needed.

## Common edits

| Change | Procedure |
| --- | --- |
| Project | Find the applicable `details` under `#project-list`. Give the case a real engineering question, scope, individual actions, evidence and tool tags. Keep approved names, omit timelines and internal identifiers. Reconcile client and case counts across the page and README. |
| Endorsement | Copy a `.quote.slide`, preserve the source wording and attribution, update labels and count, add the matching zero-based `data-slide` button and keep only the first slide visible at startup. Test variable-height cards. |
| Visit photo | Update the gallery slide, alternative text and launch label. Update JS dialog indices, wrap counts and both tape-out launch points together. See [interaction contracts](ARCHITECTURE.md). |
| LinkedIn or email | Check the two profile buttons, six recommendation sources, seven activity links, README and PDF link annotation. Preserve the activity IDs. Keep the visible email and mail action synchronized. |
| Résumé | Use the approved PDF, update both `href` and `download` attributes if renamed and remove the obsolete public copy. Check both downloads against the original, including links inside the PDF. |
| Theme or artwork | Change CSS tokens or the inline SVG. Review the [palette and portrait](DESIGN_SYSTEM.md) and regenerate the visual references if needed. |
| File revision | Follow the current tags in `index.html`. CSS and JavaScript revisions are independent. If renaming, change every reference including preload, Open Graph, documentation and CSS URLs. |

## Manual acceptance checks

- **Phone** at 360 and 390 px. Check the full portrait, role, hero actions, About disclosure, readable skills rows, touch scrolling, dialog close control and footer. Look for sideways page overflow.
- **Tablet and desktop** around 760/761, 955/956 and 1100/1101 px, then 1440 and 1920 px. Check the menu transition, hero alignment, table and project spacing.
- **All four themes.** Check contrast on title punctuation, icons and controls. Confirm original client colors on hybrid and hover reveal on dark. Change the theme, reload and check Corporate Hybrid. Check browser Back after leaving the page.
- **Project links.** Open `#nxp` directly and try the three logos. A second individual selection closes the first. Expand all, collapse all and check scroll position. Try an old `#experience` fragment.
- **Interactions.** Cycle six endorsements and three visit photos, then open the separate tape-out note. Try swipe, arrow keys, Escape, focus return, the post rail, email copy, résumé links and the return arrow. Check reduced motion.
- **External links.** Open relevant LinkedIn sources and check the destination. A sign-in requirement may prevent an anonymous content check. Report any unverifiable target. Review the browser console for new errors.

## Publish and verify

1. Inspect `git diff --check` and `git diff`. Stage only the intended paths and review `git diff --cached`. Avoid staging local archives, temporary screenshots or credentials.
2. Use a reviewed branch or an authorized direct commit. The publishing source is **Settings → Pages → Deploy from a branch → main → /(root)**. Keep `.nojekyll` and `index.html` in the root. A documentation commit can also trigger a deployment.
3. Match the latest Pages run to the intended commit SHA. Once it succeeds, use a checkout of that exact commit and run `python3 docs/check_site.py --live`. Open [the public page](https://kaushikasreea.github.io/) and repeat the checks relevant to the edit.
4. Report the commit and deployment result separately. Record behavior changes in [development history](DEVELOPMENT_HISTORY.md). No second hosting upload or redirect is required.

The [checker](check_site.py) reads local source and checks structure, references, theme options, counts, public links and the PDF signature. Live mode compares the homepage, CSS, JS and every file in `assets/` with published bytes. Use a clean checkout with unchanged line endings for a byte comparison. The checker does not run JavaScript, validate PDF annotations or sign in to external services. Intentionally changed counts or routes require a matching review of the checks.

## Recovery

If the deployment fails, inspect its first failed step, the publishing source and case-sensitive paths. If a live file differs, confirm the run SHA and allow the Pages cache to refresh before editing again. A previous successful deployment can still be visible.

For a faulty published change, identify its commit in [history](https://github.com/kaushikasreea/kaushikasreea.github.io/commits/main/). On a clean branch based on current `main`, use `git revert <commit-sha>` for an ordinary commit. Review conflicts, particularly shared assets and recent content, and run the checks again. Publish the reviewed revert through the same workflow. Avoid rewriting shared history or restoring a retired preview archive.
