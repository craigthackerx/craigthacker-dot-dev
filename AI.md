# Instructions for AI coding assistants

This file is for Claude Code, GitHub Copilot, OpenAI Codex and any other assistant working in
this repository. `CLAUDE.md` imports it.

## What this is

The source of [craigthacker.dev](https://www.craigthacker.dev): Craig Thacker's personal site.
Who he is, what he works on, the open source he publishes as Libre DevOps, and a page of
memes. Next.js (App Router, static export) with Tailwind, served by GitHub Pages. A push to
`main` builds and deploys the live site.

## Working here

- `npm ci` once, then `npm run dev`. Before a pull request: `npm run build`,
  `npx tsc --noEmit`, `npm run lint`, `npm test`.
- `npm run prose` prints every break of the wording rules below. `npm test` fails on the hard
  ones.
- Every change is a branch and a pull request. Commit messages are plain and say what
  changed: "Show ldo 0.18.0", "Read the release figures at build time".
- The versions and counts on the open source cards are read at build time by
  `scripts/fetch-figures.mjs`. Never type one into a page.
- A new meme needs `npm run memes` and a line in `lib/memes.ts` that says plainly what the
  picture shows. That line is its alt text.

## Words

This is the most personal of Craig's sites, and every word on it is in the first person. He
is direct, plain and practical, says what he thinks, and is dry about it.

- Never invent anything about Craig: no job title, employer, experience, opinion, date or
  number he has not given. If a better sentence needs something only he knows, ask him.
  Never name his employer.
- UK English: colour, organisation, behaviour, centre, licence as a noun and license as a
  verb, -ise. A vendor's own spelling of its product, command or output stays as the vendor
  writes it.
- Never an em dash or an en dash, in any file: prose, code comments, commit messages. Use a
  comma, a colon, brackets or a plain hyphen. Straight quotes. Three full stops, not the
  single character.
- Never an attribution: no "Microsoft says", "According to the docs". State the fact and link
  the source.
- No sales words: robust, seamless, comprehensive, powerful, passionate, cutting-edge,
  world-class, leverage, empower. No lists of three for the sound of it, no contrast for
  rhythm ("X rather than Y"), no closing aphorism.
- Short beats long. Say what he does and link to the proof.

`scripts/check-prose.mjs` holds the lists the check uses. A tool's own output that it flags
goes in `ALLOWED` there, in the same pull request.

## Words on screen

Labels, buttons and messages are written as an engineering team writes them. A label is a
short noun, a button is a verb, a message says what happened and then what to do.

## Facts

- Every link answers. Every project named exists under that name today, and what the card
  says it does is what it does.
- The commands in the terminal animation are real commands, and each output is something
  that command prints.
- Nothing from a real tenant, subscription or employer goes on the site.

## Commits and pull requests

- Do not commit, push or merge until the person asks. Use their own git identity and signing
  key, and a plain message.
- No AI attribution in a commit, a pull request or a page: no `Co-Authored-By`, no "Generated
  with" line, no session link.
- Do not merge with a red build. Do not force-push `main`.
