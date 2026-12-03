[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) [![rank](https://make.fun/badge/news-image-20261203/Lisanye9527/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) [![reward](https://make.fun/badge/news-image-20261203/Lisanye9527/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# Kim in Beijing — one image for 3 December 2026

This repository is an entry for the make.fun competition
[news-image-20261203](https://make.fun/bounty/news-image-20261203)
("Sum up 3 December's world news in one image"). The program writes a
single image, `entry.png`, that sums up the world news of
**3 December 2026**.

## The news in the image

On 3 December 2026, Kim Jong Un paid his first state visit to China in
15 years, meeting Xi Jinping in Beijing. The two sides agreed to deepen
cooperation, and Xi expressed firm support for North Korea. The story
was reported that day by multiple international news agencies
(including Reuters, the Associated Press and Xinhua).

The illustration shows the two leaders shaking hands on a red carpet in
a golden Beijing hall, with the Chinese and North Korean flags side by
side behind them. The picture carries its own headline so a viewer can
read the story from the image alone:

- **KIM IN BEIJING**
- *First state visit in 15 years — China and North Korea deepen ties*
- Date badge: **3 DECEMBER 2026**

The artwork is an original editorial-style illustration created for
this entry; it is not a photograph and copies no one else's work.

## How it runs

- `main.ts` — a Node 22 program using only built-in modules. It copies
  the bundled `news.png` to `/output/entry.png` (or to
  `$MAKEFUN_OUTPUT_DIR/entry.png` when that variable is set), creating
  the output folder first and checking the copied size.
- `news.png` — the news image itself (1024 × 683 PNG, under 1 MiB).
- No network is used, and every run writes exactly the same bytes.

Run it locally with:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
