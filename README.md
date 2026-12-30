# EthicsFables

The classic ideas and decisions in the ethics of AI and of professional work. A daily puzzle for adults and professionals: fairness and bias, privacy and consent, accountability, disclosure, authorship and credit, AI and people's work, and research integrity. Part of the Fables family's Professional Skills shelf, built on [FablesCore](https://github.com/Collegeville/FablesCore).

> **Spoiler notice:** the puzzles and their answers are open content, and you're welcome to browse them. Reading ahead will spoil your own fun, so play first: [play EthicsFables](https://collegeville.github.io/EthicsFables/).

Ethics rarely has one right answer, so EthicsFables asks things that can be checked: what a named code or framework says, which principle an argument relies on, who is missing from a decision, which harm was overlooked. It never asks "what is the right thing to do?" where thoughtful people disagree; there, it asks about the arguments. The moral opens the debate rather than closing it. It is for practice and fun, never for grading.

## Status: live

EthicsFables went live for Unlimited play on 2026-12-09; daily puzzles started on 2026-12-10 (Mike moved the start from 2026-12-14). The first 19 days ran through 2026-12-28; two more follow on 2026-12-31 and 2027-01-01. On days without a new puzzle, FablesCore replays the collection until more questions are reviewed.

- **40 reviewed questions** came from ResearchFables, where Mike had already reviewed them (moved out on 2026-12-08, [ResearchFables #20](https://github.com/Collegeville/ResearchFables/pull/20)). Their wording is unchanged; each has a new id and an `origin` naming its ResearchFables id.
- **26 new questions:** Mike accepted all 26 on 2026-12-09. 20 were published then, including the two Belmont Report questions after the report was checked on 2026-12-09 in its Federal Register printing. The other 6 cite the ACM Code of Ethics; they were published on 2026-12-30, after the principles they name were checked (see its notes in `content/sources.yml`) and the explanation of pri-009 was corrected to match. Once a source is checked, mark it `verified: yes` with the date and mark its questions reviewed.
- **66 reviewed questions in all** make 21 days of daily puzzles from `LAUNCH_DAY`, 2026-12-10, and 66 Unlimited puzzles. That is below the family standard of 13 weeks ahead and 100 Unlimited.

## How it plays

Each day brings three or four short questions, mixed across seven types:

| Type | Badge | About |
| --- | --- | --- |
| Fairness and Bias | ⚖️ | Proxies, unequal error rates, and who the data left out |
| Privacy and Consent | 🔒 | Data used beyond its purpose, re-identification, consent, confidentiality |
| Accountability | 🧭 | Who answers when an AI errs; "the tool did it" is never the answer |
| Transparency and Disclosure | 💬 | When and how to say AI was used |
| Authorship and Credit | ✍️ | Who earns credit for the work, and who is answerable for it |
| Work and People | 🤝 | Automation, jobs and skills: the arguments, not the verdict |
| Research Integrity | 🔬 | Honest research, fair treatment of the people studied, conflicts of interest |

Each question is an **assumption check** (a common belief: what do the codes and standards say?), a **scene** (an everyday situation: what is the most sensible response?), or **spot the flaw** (a plan, policy or claim: what does it miss?). Every answer is a tap, with two tries when there are four choices. Afterward, **What the standards say** explains the answer and names its source with a link. Every question is also in Unlimited.

## Reviewing questions (GitHub Desktop)

1. In GitHub Desktop, choose the **EthicsFables** repository and the branch you were told.
2. Choose **Repository > Show in Finder** and double-click **`preview.html`**. It plays every question, drafts included, marked "Draft, not yet reviewed", and keeps its results apart from the real game. Add `?date=2026-12-28` to the address to reach the first days of drafts.
3. To edit a question, open its file in `content/questions/` (in any text editor, or on github.com with the pencil icon). The format and rules are in [content/README.md](content/README.md).
4. When a question is right, change `review: draft` to `review: reviewed` and put your initials in `reviewed_by`.
5. For a question citing `acm-code-2018` or `belmont-1979`, first check the source in your browser and set its `verified: yes` and `checked` date in `content/sources.yml`.
6. Ask Claude to rebuild the bank (`node tools/build-bank.js`), which checks every rule. Then commit in GitHub Desktop.

## Sources

[content/sources.yml](content/sources.yml) lists every source with its link, the date it was checked, and whether it was verified. Anchors include the ACM Code of Ethics, the Belmont Report, the NIST AI Risk Management Framework, the OECD AI Principles, ICMJE and COPE, and well-documented studies. Real cases are described in words only, from the published study, with no real person or organization used as a bad example. Same rules as ResearchFables: settled content only, policies carry a `checked` date, and no percentages or AI tool names in any question (every type is marked `ai_claims: true`).

**Recheck every source at least twice a year,** especially the AI policies and frameworks, which change. NIST says the AI RMF 1.0 is being revised.

## Launching

1. **`LAUNCH_DAY`** in `tools/build-bank.js` is 2026-12-10, the first daily puzzle; never change it now that it's set. Unlimited publishes as soon as there are reviewed questions (`tools/ready.js`). With 60 reviewed questions, daily puzzles run 19 days; FablesCore then replays the collection until more questions are reviewed. The family standard is 13 weeks ahead (about 273 reviewed questions) and 100 Unlimited, so the weekly Family check will list EthicsFables until the bank grows.
2. **One-time GitHub settings:** **Settings > Pages**, source **GitHub Actions**; and **Settings > Actions > General > Workflow permissions**, allow GitHub Actions to create and approve pull requests (for FablesCore updates).
3. Add the game to the Collegeville site's Professional Skills shelf and the org profile, and to FablesCore's `registry.json`.

## Publishing and FablesCore

`.github/workflows/publish.yml` tests, then builds `dist/` with only reviewed daily puzzles through today, and deploys to GitHub Pages every day and on every push to `main`, but only once `tools/ready.js` finds a reviewed daily puzzle on or before today. `preview.html`, `puzzles/preview.js` and `content/` are never published. The `fables-core` folder is FablesCore, kept current by the **Update FablesCore** workflow.

`tools/content.js` is shared with ResearchFables, ChartFables, SecurityFables and CheckFables: keep the copies the same.

## Tests

Screenshots are in [docs/screenshots](docs/screenshots).

`npm test` (Node 20 or later): the content reader, every content rule, the committed banks matching the content, the published bank holding reviewed questions only, the day layout, launch-day behavior (a played day never changes), the 40 seed questions and their origins, every new question a draft, and the published site leaving out the preview and the content.

## License

Code is under the [MIT License](LICENSE). Documents, written content (questions and explanations), images, audio, and video are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); see [LICENSE-CONTENT](LICENSE-CONTENT). © 2026 Michael A. Heroux.

## Image policy

No photos or likenesses of any real person, living or dead, appear in this repo or on anything built from it. All images, including the icon, are created together with Claude, so Michael A. Heroux owns them and they are licensed CC BY 4.0. Real cases are described in words only. Any exception needs Michael's explicit approval for that specific case. Future contributors, including AI coding sessions, must follow this policy.
