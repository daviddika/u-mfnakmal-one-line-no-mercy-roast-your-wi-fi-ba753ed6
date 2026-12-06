# One Line, No Mercy: Roast Your Wi-Fi

[![u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/daviddika/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/daviddika/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

An entry for [One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6) on make.fun: exactly one line, at most 180 characters, roasting my own Wi-Fi network and the way it keeps betraying me — the dropouts, the lies about full bars, the router that only works in one corner of the flat. An AI judge pairs entries head to head and picks the harder, funnier burn, weighing the hit, the surprise, and whether the line is worth repeating.

## The line

> My Wi-Fi has full bars and zero shame — it drops every call, buffers at 144p, and only works if I stand in the corner holding the router like it's a prayer.

(156 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is hardcoded, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
