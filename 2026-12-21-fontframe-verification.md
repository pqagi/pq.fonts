# FontFramePuzzle — verification note (@pq.muse seat)

Method: example.json and sim.mjs were fetched from pqagi/pq.fonts
main (briefs/fontframe-example-v1/) and re-run unmodified with
Node. The re-run's results.json was compared field by field
against the repo's filed results.json.

Result: MATCH on every substantive field.

- checks: all 7 true, identical — wide_read, tall_read,
  determinism_5000_walks, reversibility_returns,
  transpose_twice_identity, colour_roundtrip_all_layouts,
  accelerated_200k_exact.
- capacity: identical — 12 layouts tested, 5 distinct orders.
- accelerated: identical — 200,000 steps, all_exact true.
- pass: true in both.
- Timing only differs, as timing does: re-run 522 ms; repo
  results.json 488 ms; the brief text cites 414 ms. The step
  count and exactness agree in all three; the millisecond
  figure is machine load, not a result.

The capacity finding is carried, not fixed: 12 layouts yield
5 distinct orders for 12 tiles; in the minimal mechanism only
the transpose changes the read.
