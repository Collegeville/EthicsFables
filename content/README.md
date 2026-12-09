# EthicsFables content

> **Spoiler notice:** the puzzles and their answers are open content, and you're welcome to browse them. Reading ahead will spoil your own fun, so play first: [play EthicsFables](https://collegeville.github.io/EthicsFables/).

Every question lives here, one entry per question, in plain YAML you can edit on github.com.

- `types.yml`: the seven puzzle types, each with a name and badge. A new type is one entry here and one file in `questions/`.
- `styles.yml`: the three question styles (assumption check, scene, spot the flaw).
- `sources.yml`: every source a question may cite, with its link, the date it was checked, and whether it was verified.
- `questions/`: one file per type. Questions with an `origin` came from ResearchFables, already reviewed; their wording is unchanged.

## A question

```yaml
- id: fai-001                  # never change it once the question is published
  origin: ResearchFables ai-011  # only for questions moved from ResearchFables
  type: fairness               # fairness | privacy | accountability | transparency | authorship | work-and-people | research-integrity
  style: assumption-check      # assumption-check | scene | spot-the-flaw
  prompt: "The belief, scene, or study the player reads."
  ask: "Optional: replaces the style's usual question."
  choices:                     # two to four; exactly one has best: true. Order does not matter:
    - text: "The best answer." #   the game shuffles them, the same way every time.
      best: true
    - text: "A common mistake."
  research_shows: >
    The explanation, in our own words, naming what the source says.
  note: >
    Optional: an extra line, such as "journals word this differently".
  sources: [nist-ai-rmf-2023]  # ids from sources.yml
  moral: One line to remember.
  review: draft                # draft | reviewed
  reviewed_by: ""              # who reviewed it; required once review is reviewed
```

## Rules the build enforces

`node tools/build-bank.js` (and every test run) stops with a list of problems if any question:

- has no source, cites an unknown source, or has no `review` field;
- has an unknown type or style, a repeated id, or not exactly one best choice;
- is marked `reviewed` without `reviewed_by`, or cites a source marked `verified: no`;
- contains a percentage or an AI tool's name (every EthicsFables type is marked `ai_claims: true`).

## Rules for writers

1. Every question traces to a named source shown in the explanation: a professional code (ACM), a framework (NIST AI RMF, OECD AI Principles), a research-ethics report (Belmont), an editors' or publishers' policy (ICMJE, COPE), a well-documented study, or Mike's course material in Corpus. Write in our own words; never copy passages.
2. **Ethics rarely has one right answer.** Ask checkable things: what a named code says, which principle an argument relies on, who is missing from a decision, which harm was overlooked, which rule a situation falls under, what a framework says to do first. Never ask "what is the right thing to do?" when thoughtful people disagree; in debate areas such as Work and People, ask about the arguments, not the verdict.
3. Settled content only. If experts openly disagree, leave it out. A single blog, news article or tutoring site is not a source.
4. Policies carry a `checked` date. Word policy questions as "major editor and publisher policies such as ICMJE and COPE say...", never "all journals require...".
5. No percentages or AI tool names.
6. Wrong answers are common mistakes, not foolish ones. Use invented scenarios: no real papers, journals, organizations or people as bad examples. Real cases appear only as described in a published study, in words.
