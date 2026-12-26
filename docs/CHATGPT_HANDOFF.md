# Continue Kaushika’s portfolio

[Live portfolio](https://kaushikasreea.github.io/) · [Source](../index.html) · [Development history](DEVELOPMENT_HISTORY.md) · [Maintenance](MAINTENANCE.md)

A new maintainer can start here with a clean checkout. No earlier conversation, design account, hosting login or build service is needed to work locally.

## Start a new ChatGPT session

Give the new session read access to [the repository](https://github.com/kaushikasreea/kaushikasreea.github.io), or upload a fresh ZIP from **Code → Download ZIP**. Give it this prompt and replace the last line.

> I’m maintaining Kaushika Sree A’s portfolio. Read the current default branch, starting with AGENTS.md and docs/CHATGPT_HANDOFF.md. Check the actual HTML, CSS, JS and assets relevant to my change. Use the history to understand decisions. Preserve unrelated edits and the existing public content boundaries. Run the documented checks, tell me which screens and interactions you tested and call out any uncertainty. Publish only when I ask you to and verify the live result.
>
> My change for this session is …

A ZIP gives the assistant a snapshot. Publishing to this repository needs a collaborator or owner with write access. Keep credentials out of the conversation. A new account can use the material here without access to the previous account.

## Published changes · 25–26 December 2026

All five updates below are live. The 15 files checked on GitHub Pages matched [`c2d11f4`](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/c2d11f40f5b13d5741782b70cd9673a5bfe08b7a), the last change to the visitor page. Start from the latest `main` for new work. [Development history](DEVELOPMENT_HISTORY.md) links each update to its deployment.

- **[Hero](https://kaushikasreea.github.io/#overview).** The second sentence now reads “I test how hardware responds to register writes, a timing violation and electrical faults.” This replaces “timing changes” in `.lede`. **View Projects** remains the primary action.
- **[My GitHub Projects](https://kaushikasreea.github.io/#projects).** [PR #1](https://github.com/kaushikasreea/kaushikasreea.github.io/pull/1) introduced one featured repository, [RISC-V Formal SVA Suite](https://github.com/kaushikasreea/riscv-formal-sva-suite), credited to [@kaushikasreea](https://github.com/kaushikasreea). The **Waveform** illustration opens on **Seeded bug**. Switch to **Expected** to see the write address hold at `0x1000` instead of shifting to `0x1004`. Cycle labels, signals and addresses share one grid. **Code tour** links the assertion and bug excerpts to their source. The seven domain examples follow in `#project-list`, starting with register readback.
- **[Technical perspectives](https://kaushikasreea.github.io/#highlights).** Removed only “The three C’s of verification” and its image. The three aligned cards retain their LinkedIn links in this order — “Why formal verification matters”, “Verification in the chiplet era” and “AI-assisted verification”. Arrows and the counter appear only when the cards need horizontal scrolling.
- **Returning visitors.** The stylesheet and script URLs in `index.html` now carry version tags so browsers pick up the article layout and navigation together. When either file changes, refresh its `?v=` value using the first ten characters of its Git blob ID. See [Maintenance](MAINTENANCE.md).
- **[Contact](https://kaushikasreea.github.io/#contact).** Under “Let’s talk verification.” the complete line is “Have a verification question? Send me an email or connect with me on LinkedIn.” Keep the focus on engineering work. The hero and footer both use **Request Resume** with plain English letters. Both links open the same email request. The resume stays private and there is no public download.

### If another repository is ready

The four sample cards were design examples only. The current page has one feature and no “More Projects” heading. For a future approved repository, see the [card layout notes](ROADMAP.md). Keep the GitHub projects and the LinkedIn articles in separate sections.

## Pick the right starting point

| Request | Read first | Common dependency |
| --- | --- | --- |
| Change a technical claim | [Architecture](ARCHITECTURE.md) | Hero, highlights, both About versions, case text and README may describe the same work. |
| Add an endorsement or post | [Maintenance](MAINTENANCE.md) | Confirm permission, preserve verbatim excerpts and source links, and review labels, controls and mobile behavior. |
| Change a palette, spacing or portrait | [Design system](DESIGN_SYSTEM.md) | The displayed portrait combines a transparent photo, an SVG filter and CSS. |
| Replace a portrait, illustration, icon or font | [Asset guide](ASSET_GUIDE.md) | Check references, metadata, previews and preload. |
| Understand an old choice | [Development history](DEVELOPMENT_HISTORY.md) | The current branch shows the shipped implementation. |
| Add another GitHub project | [Roadmap](ROADMAP.md) | Keep the featured demo and the domain examples working. Check the repository and source links. |

## First five minutes

1. Check the branch, recent commits, local changes and any newer owner instructions.
2. Run `python3 docs/check_site.py` from the root. Serve with `python3 -m http.server 8000 --bind 127.0.0.1`. Open [the local page](http://127.0.0.1:8000/).
3. Capture the behavior you plan to change at phone and desktop widths. Test the updated result against [the release checklist](MAINTENANCE.md).
4. Report the files touched, checks passed, anything untested and the commit or preview. A local edit, a commit and a successful Pages deployment are three distinct milestones.

## Publication boundary

Describe professional work at the domain level. Omit client names, logos, engagement totals, nonpublic identifiers, internal designs and product-specific results. Review the full public tree, including documentation and assets. Keep résumés, phone numbers, home addresses, group photos, private notes and raw source materials outside the repository. Preserve role-only attributions and link to the original recommendations.
