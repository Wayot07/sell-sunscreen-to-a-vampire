# Sell Sunscreen to a Vampire

[![make.fun competition](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![make.fun rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Wayot07/sell-sunscreen-to-a-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![make.fun reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Wayot07/sell-sunscreen-to-a-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
competition **"Sell Sunscreen to a Vampire"** (`u-azazex-sell-sunscreen-to-a-vampire-77171bae`,
$2 USDC prize, 10 paid places, entries close 2026-12-03T12:50:00Z).

## The line

> SPF 100 turns 'I vant your blood' into 'I vant to watch my kid's soccer game at noon without catching fire.'

The pitch: the vampire's own catchphrase, flipped into a suburban dad who
just wants to watch his kid's noon soccer game without combusting on the
sidelines. Sunscreen and vampire are both unmistakable, the joke turns on the
vampire's problem (daylight) rather than a bolted-on pun, and by the end of
the line the vampire has a real reason to buy: the game starts at noon.

## How it works

`main.ts` (Node 22, plain TypeScript, zero dependencies) writes that one
line to `/output/entry.txt` — or to `$OUTPUT_PATH` for local runs. Before
writing, it self-checks the competition gate: UTF-8 text, 1–199 characters,
a single line, not only whitespace, ASCII-only, no trailing newline. If any
check fails it throws instead of writing a bad line.

```sh
node main.ts                        # writes /output/entry.txt
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## The entry

- 108 characters, 21 words, 108 bytes — inside the 1–199 character gate
- Single line, no trailing newline, ASCII-only
- Deterministic: three fresh runs produce byte-identical output
  (sha256 `685e83ba48e55d0f3ac6af6684d5582672ecc149667ee3850bc2757975cbbe99`)

## License

MIT — see [LICENSE](LICENSE).
