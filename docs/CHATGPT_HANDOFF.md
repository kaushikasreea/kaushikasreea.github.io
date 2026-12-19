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

A reader should reach an engineering question in one click. **View Projects** leads to six client projects. Each case explains the block, what Kaushika checked and how she debugged or established the result. The first example asks what happens after an APB write. The contact invitation is about discussing the work. The PDF is a secondary download.

## Pick the right starting point

| Request | Read first | Common dependency |
| --- | --- | --- |
| Change a technical claim | [Architecture](ARCHITECTURE.md) | Hero, highlights, both About versions, case text and README may describe the same work. |
| Add an endorsement or post | [Maintenance](MAINTENANCE.md) | Match the author and source, counts, control labels and mobile behavior. |
| Change a palette, spacing or portrait | [Design system](DESIGN_SYSTEM.md) | The displayed portrait combines a transparent photo, an SVG filter and CSS. |
| Replace a photo, résumé, icon or font | [Asset guide](ASSET_GUIDE.md) | Follow every reference, including metadata, previews, preload and download names. |
| Understand an old choice | [V1–V19 and migration](DEVELOPMENT_HISTORY.md) | Earlier ideas may have been superseded. The current branch shows the shipped implementation. |
| Add public code samples | [Roadmap](ROADMAP.md) | The writing rail has JavaScript dependencies. Remove them in the same change if retiring it. |

## First five minutes

1. Check the branch, recent commits, local changes and any newer owner instructions. The first Pages release is [d93cd50](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/d93cd50aa02397e83219033f331dc605c0e80081).
2. Run `python3 docs/check_site.py` from the root. Serve with `python3 -m http.server 8000 --bind 127.0.0.1`. Open [the local page](http://127.0.0.1:8000/).
3. Capture the behavior you plan to change at phone and desktop widths. Test the updated result against [the release checklist](MAINTENANCE.md).
4. Report the files touched, checks passed, anything untested and the commit or preview. A local edit, a commit and a successful Pages deployment are three distinct milestones.

## Publication boundary

This is a public repository. The approved PDF is the only exception for private project identifiers and phone details already present in it. Never copy them into page text, examples, history, issues, new assets or logs. Keep raw portraits, private previews, correspondence, exported conversations and account configuration outside the repository. Ask Kaushika for an approved replacement if an original is needed.
