---
title: The ratchet
description: How Ashlar's baseline holds each file's breaks as they are today, fails any change that adds one, and only ever shrinks.
---

## In a repository

A repository keeps its baseline at its root, beside `ashlar.config.ts`:

```json title="ashlar.baseline.json"
{
  "no-comment": {
    "src/cart.ts": 2,
    "src/total.ts": 1
  }
}
```

It holds three old comments: two in `src/cart.ts` and one in `src/total.ts`. On a branch, an agent adds
`src/discount.ts`, with a comment of its own:

```console title="Terminal"
$ pnpm exec ashlar check
Ashlar checked 3 files in 0.1 s: 1 count rose.

no-comment in src/discount.ts: 1, up from 0
  src/discount.ts:3:1
```

:::note
The three old comments pass. The new one fails, because the baseline holds no comment for `src/discount.ts`.
:::

## Why a ratchet

Most repositories already break some rules. Fixing every break before turning a rule on would stop all other
work, and leaving the rule off lets every file get worse.
