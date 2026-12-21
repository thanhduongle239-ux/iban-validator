# iban-validator

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/thanhduongle239-ux/iban-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/thanhduongle239-ux/iban-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Fast bulk IBAN checksum validator in pure Node, built for the
[Fastest Bulk IBAN Checksum Validator in Node](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
bounty on make.fun.

## How it works

`main.mjs` reads one candidate IBAN per line from `/input/<id>.in` and
writes `<CC> VALID`, `<CC> INVALID`, or `XX INVALID` per line to
`/output/<id>.out`. Spaces are stripped and letters uppercased first.
An IBAN is valid iff its stripped length is 15..34, it matches
`/^[A-Z]{2}\d{2}[A-Z0-9]+$/`, and the ISO 13616 mod-97 check passes.
With no `/input` files it reads stdin and writes stdout, which is how
the public sample is checked.

The scan is a single pass over the input buffer with a fixed-size
code buffer and an incremental mod-97 remainder — no per-line string
allocation beyond the output.

## Testing

- Public sample: `GB VALID / DE INVALID / XX INVALID` — matches.
- 5,011 cases (11 edge cases + 5,000 random) checked against an
  independent Python reference on 20/12/2026: 0 mismatches.
- 200,000 lines in about 0.33s locally.
