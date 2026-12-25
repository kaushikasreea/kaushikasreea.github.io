# Continue Kaushika’s portfolio

[Live portfolio](https://kaushikasreea.github.io/) · [Source](../index.html) · [Development history](DEVELOPMENT_HISTORY.md) · [Maintenance](MAINTENANCE.md)

A new maintainer can start here with a clean checkout. No earlier conversation, design account, hosting login or build service is needed to work locally.

## Start a new ChatGPT session

Give the new session read access to [the repository](https://github.com/kaushikasreea/kaushikasreea.github.io), or upload a fresh ZIP from **Code → Download ZIP**. Give it this prompt and replace the last line.

> I’m maintaining Kaushika Sree A’s portfolio. Read the current default branch, starting with AGENTS.md and docs/CHATGPT_HANDOFF.md. Check the actual HTML, CSS, JS and assets relevant to my change. Use the history to understand decisions. Preserve unrelated edits and the existing public content boundaries. Run the documented checks, tell me which screens and interactions you tested and call out any uncertainty. Publish only when I ask you to and verify the live result.
>
> My change for this session is …

A ZIP gives the assistant a snapshot. Publishing to this repository needs a collaborator or owner with write access. Keep credentials out of the conversation. A new account can use the material here without access to the previous account.

## What matters to the visitor

**View Projects** opens Kaushika’s GitHub work, starting with the RISC-V Formal SVA Suite. The waveform illustrates a memory write and the code tour links to the source. The verification questions grouped by topic follow, starting with register readback. Preserve the practical examples, professional qualifications and source links. Visitors request a résumé by email.

## Pick the right starting point

| Request | Read first | Common dependency |
| --- | --- | --- |
| Change a technical claim | [Architecture](ARCHITECTURE.md) | Hero, highlights, both About versions, case text and README may describe the same work. |
| Add an endorsement or post | [Maintenance](MAINTENANCE.md) | Confirm permission, preserve verbatim excerpts and source links, and review labels, controls and mobile behavior. |
| Change a palette, spacing or portrait | [Design system](DESIGN_SYSTEM.md) | The displayed portrait combines a transparent photo, an SVG filter and CSS. |
| Replace a portrait, illustration, icon or font | [Asset guide](ASSET_GUIDE.md) | Check references, metadata, previews and preload. |
| Understand an old choice | [Development history](DEVELOPMENT_HISTORY.md) | The current branch shows the shipped implementation. |
| Add public code samples | [Roadmap](ROADMAP.md) | The writing rail has JavaScript dependencies. Remove them in the same change if retiring it. |

## First five minutes

1. Check the branch, recent commits, local changes and any newer owner instructions.
2. Run `python3 docs/check_site.py` from the root. Serve with `python3 -m http.server 8000 --bind 127.0.0.1`. Open [the local page](http://127.0.0.1:8000/).
3. Capture the behavior you plan to change at phone and desktop widths. Test the updated result against [the release checklist](MAINTENANCE.md).
4. Report the files touched, checks passed, anything untested and the commit or preview. A local edit, a commit and a successful Pages deployment are three distinct milestones.

## Publication boundary

Describe professional work at the domain level. Omit client names, logos, engagement totals, nonpublic identifiers, internal designs and product-specific results. Review the full public tree, including documentation and assets. Keep résumés, phone numbers, home addresses, group photos, private notes and raw source materials outside the repository. Preserve role-only attributions and link to the original recommendations.
