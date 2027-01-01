# CambridgePrep 2.0

[Open the study studio](https://zk-1x.github.io/CambridgePrep/)

An independent computer science revision app built for IGCSE 0478 and A Level 9618 learners. Everything runs locally in one HTML file. No account, build process, external fonts or analytics.

## A ten-minute study session

1. Choose a course. IGCSE shows 12 core topics. A Level includes five extension topics as well.
2. Read a topic and answer the recall prompts before expanding them.
3. Try a lab. In Circuit builder, set A=1, B=0 and C=1. Predict the final output of the example, then flip B.
4. Take a five-minute mini-mock. Retry missed questions from Mistakes.

## Features

- 17 short lessons and 51 flashcards. Self-rated cards stay out of the default deck once learned.
- Mixed and topic practice with original questions, numeric variations and explanations.
- Five-, ten- and twenty-minute multiple-choice mocks. Flag questions and review the last ten results.
- Unsigned byte conversion, addition, logical shifts and signed interpretation.
- A combinational logic board with three inputs, six gate types, up to eight gates and a live truth table. Drop a gate or tap it. Each port accepts an input or earlier gate.
- Bounded pseudocode runner with assignment tracing and five sample programs. Supports integer arithmetic, integer arrays, INPUT, OUTPUT, IF, FOR, WHILE and REPEAT. Use the in-app syntax guide. It does not implement a full exam language or validate every unreachable branch.
- Daily goals, XP, streaks, achievements and topic scores with CSV export.

## Running and publishing

Open index.html locally or serve the folder with a static web server. For GitHub Pages, place index.html at the root of the configured publishing branch. Keep the existing LICENSE. README.md and smoke.cjs are documentation and tests. No ZIP file is needed on the site.

## Data and limits

Progress, practice history, the current draft and active mock are stored in this browser, shared between the two course filters. Use a different browser profile per learner. Use one active tab. Clearing site data removes saved progress. CSV is a report, not a backup. Avoid entering personal information. The first run imports v1 topic totals or earlier cpStats on the same origin and browser. No historic study dates are inferred.

The timer uses the device clock. It continues while away and expires on return. Sessions are informal self-study exercises. These are selected topics and original questions, with no official past papers, grade prediction or affiliation with Cambridge International.

## Contribute

Run `node smoke.cjs` with Node 18 or later. For UI changes, also test at a narrow mobile width and with a keyboard. Report issues with the selected course, example input, expected result and actual result. For new questions, contribute original wording, a correct answer, plausible alternatives and an explanation.

MIT license. See LICENSE in this repository.
