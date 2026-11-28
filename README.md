# makefun-black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/983022631/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/983022631/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with 25 deals checked by hand on 2026-11-28. Every price was read on the retailer's own product or listing page, or in the retailer's official Black Friday release, and each deal shows its store, direct store link, sale price, usual price as printed by the store, discount, check time, and an honest signal (strong, fair, or weak) with the evidence and caveats behind it. Search and filters cover text, category, store, minimum discount, and sorting by discount, price, or saving. The site is static files under `app/` with no network requests at runtime, and it works on desktop and phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. To produce the entry output: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=76bwm2a6&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
