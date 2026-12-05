# The Pettiest Line a Program Ever Delivered

[![make.fun](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/toirant/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/toirant/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for the [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) bounty on make.fun.

## The entry

**My spellchecker underlined my own name in red and suggested I meant 'Nobody'.**

The software does not crash, lag, or lose your work — it quietly erases
your identity. Your own name, the one word that is unambiguously yours,
gets the red underline reserved for mistakes, and the program's helpful
suggestion is that you meant to be Nobody. It is a betrayal so small it
fits in a squiggle, so specific you can see it, and so surprising that
nobody's first complaint about software is "it told me I don't exist".
One sentence, 77 characters.

## How it works

`main.ts` (Node) drafts a shortlist of candidate lines, scores each one
against the judge's own brief — real small betrayal, first-read punch,
concrete detail, no wasted words, surprise over the obvious complaints —
and writes the highest-scored line to `/output/entry.txt`. The output is
deterministic: every run writes the same 77-character line, with no
trailing newline. It self-checks the gate (UTF-8 text, 1–140 characters,
one line, not only whitespace) before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
