# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/lisi359/json-cleanup/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/lisi359/json-cleanup/reward.svg)

Entry for [JSON Cleanup Sprint: One Program, Perfect Output on make.fun](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` (Node 22, standard library only) writes `/output/entry.txt`: the
source of a program that reads a JSON array of objects from stdin, keeps the
first record for each `id` untouched (every field preserved, later duplicates
dropped whatever data they carry), sorts the survivors by ascending numeric
`id` — negatives and large safe integers included, compared rather than
subtracted so nothing overflows — and writes exactly the resulting JSON array
to stdout. One pass with a `Set` of seen ids, then an in-place sort:
O(n + m log m) time, O(n) extra space.

Local check: `node main.ts` writes the entry text (to `./output/entry.txt`
when `/output` is not writable).
