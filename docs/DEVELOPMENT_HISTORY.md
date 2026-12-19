# Development history

[Handoff](CHATGPT_HANDOFF.md) · [Release fingerprints](RELEASES.csv) · [File changes](RELEASE_FILES.csv) · [Git commits](https://github.com/kaushikasreea/kaushikasreea.github.io/commits/main/)

## How to read this record

The original brief was a single page a senior engineer could share with technical leaders and recruiters. Review shifted the emphasis to concrete engineering questions, observations and verification methods. That decision explains why the primary action leads to projects and the résumé sits beside the location and in the footer.

The first 19 versions were reviewed as static packages before the GitHub Pages release. This retrospective compares all 19 ZIPs and records the design decisions behind them. Dates below group archive creation in UTC. The two CSVs identify the archives and file-level changes by SHA-256. An unchanged asset keeps its earlier name. Historical packages remain outside the public repository because they include superseded portraits, links and résumé versions. The first reproducible GitHub site snapshot is [d93cd50](https://github.com/kaushikasreea/kaushikasreea.github.io/tree/d93cd50aa02397e83219033f331dc605c0e80081).

## 18 December 2026 · Composition and evidence

| Version | Decision and reason | Implementation evidence |
| --- | --- | --- |
| V1 | Establish the verification specialty at first glance. A dark hero paired a portrait with circuits. An interactive regulator example illustrated fault testing. | One recommendation, a combined education and certification area, project history, local fonts and an early résumé. The initial files were `styles.css` and `portfolio.js`. |
| V2 | Make evidence easier to scan. The interactive example competed with the actual projects, so project detail, skills and endorsements took priority. | Four palettes, expanded About and skills, six recommendation quotes, separate Certifications and Education, client visit photos, a tape-out milestone and a floating return control. |
| V3 | Give long recommendations a clear source and use genuine professional material. Revisit the close crop and allow more of the upper body to show. | Source links on recommendation cards, formal verification and three-C’s artwork, a five-option palette experiment and a separate theme bootstrap. |
| V4 | Use a lower, partly cropped circular frame so the ring sits behind the torso. Improve the opening About paragraph and label the carousel Endorsements. | New cutout, `#endorsements`, Corporate Hybrid and Corporate Dark, plus a short-lived Plum option. |
| V5 | Align the head with the VLSI label and soften the sudden start of the circuit paths. | Rescaled SVG scene, trace masks, orderly timing tracks and responsive positioning. |
| V6 | Correct the first portrait’s cropped sleeve, make About shorter on phones and cover more of the engineering domains in Contact. | A separate sleeve layer and mobile disclosure appeared. The layer belonged to the earlier portrait and was later removed. |
| V7 | Let the introduction cover ASIC and SoC work, security, mixed-signal, automotive power, fail-safe and battery systems. | Updated hero lead and adjusted line breaks and button sizes at intermediate widths. |

## 18 December 2026 · Palette and identity

| Version | Decision and reason | Implementation evidence |
| --- | --- | --- |
| V8 | Reduce the theme list to two pairs. Try LinkedIn blue for the corporate accent and improve KS visibility in a tab. | Plum retired, four choices retained, favicon and theme bootstrap changed. |
| V9 | Give each related pair a consistent navy hero. Remove the box around the favicon and try a lighter same-hue blue. | Shared navy and accent variables, transparent `ks-v9.svg` with a dark-tab override. |
| V10 | The pale blue looked inactive next to white. Restore visibly blue accents on the navy hero. | Corporate light became `#42c5ff` against `#101b36`. |
| V11 | Carry the visual emphasis of the teal icons into the corporate version on white. | Corporate Hybrid body accent became `#0068ba`. The header keeps the lighter blue. |
| V12 | Make client identities recognizable in both hybrid themes while preserving contrast on dark surfaces. | Local Microsoft and NXP vectors, Blue Cheetah artwork, original colors on white and hover reveal on dark. |

## 19 December 2026 · Work, portrait and résumé

| Version | Decision and reason | Implementation evidence |
| --- | --- | --- |
| V13 | Present a portfolio of work. Replace employment timelines with verification questions. Remove recruitment and relocation wording, promote View Projects and try the new blue-shirt photo. | `#projects` replaced `#experience`, with old hash compatibility. The new cutout replaced the blazer and sleeve. The earlier résumé was withdrawn. |
| V14 | Match the outdoor portrait to the cooler hero. Begin every visit in Corporate Hybrid, even after a previous palette choice. | Higher-resolution transparent WebP, a root theme default, a persisted-page reset and one deferred script. The separate theme bootstrap disappeared. |
| V15 | Test slightly deeper blacks while preserving warm skin tones. | Shared SVG filter for the portrait and post avatars, slope `1.04` and intercept `-0.02`. |
| V16 | Compare a stronger treatment against the lighting-only baseline. | The filter moved to `1.08` and `-0.04`. The underlying WebP stayed unchanged. |
| V17 | Keep the selected +8 contrast and bring out the blue shirt without shifting the whole image. | A lower-region fabric mask blends saturation `1.24` into selected blue pixels. The comparison controls remained review tools. |
| V18 | Restore access to the owner-supplied three-page résumé while keeping View Projects primary. | Two download links point to one PDF. Responsive styles for the links are in `portfolio-v18.css`. |
| V19 | Switch to the short LinkedIn handle everywhere. Remove the obsolete handle embedded in a post URL. | Updated profile and recommendation links, seven activity-based links and the résumé’s visible LinkedIn text and clickable annotation. |

## 19 December 2026 · GitHub Pages migration

| Commit | What changed |
| --- | --- |
| [800b0e8](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/800b0e89a1a9ea9e22ffa2e7c668a4fff36c0f5a) and [e9d8049](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/e9d8049543b70b28bdb8e69a565bd48155904f71) | Established and revised the repository README. |
| [4397662](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/439766247d4d1a9b4cb5a82556c01917767c61c4) and [7d4e24a](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/7d4e24a00404efd978938bfa39ff4fbd93c51cef) | Added local fonts and the three font licenses. |
| [61d2ce7](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/61d2ce7257d05b4906388b7429c502f4c98faae8) | Corrected the README profile link. |
| [5adfedd](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/5adfedd0cab15d0c3237167bcf3e7ff53b7cde78) | Published the approved images, client marks and three-page PDF. |
| [d93cd50](https://github.com/kaushikasreea/kaushikasreea.github.io/commit/d93cd50aa02397e83219033f331dc605c0e80081) | Published the root page, stylesheet, script and `.nojekyll` and connected the README to the live portfolio. |

The Pages port moved V19 to the repository root, omitted the preview server’s Apache configuration, added the canonical URL and updated the Open Graph URLs. The body, actions and assets stayed intact. The homepage and 21 linked files were checked against the published files, including both download references and the PDF’s LinkedIn target.

## Handover and future entries

The public source of truth is [GitHub Pages](https://kaushikasreea.github.io/). The earlier preview was temporary. The move requires no old-domain redirect, external asset bucket or second deployment. This handover adds contributor guidance, design references, a release ledger and repeatable checks without changing the visitor-facing site.

For the next release, append a dated entry with the request, reason, relevant files, tests, deployment result and commit or pull request link. Keep the original archive ledgers fixed.
