# pq.fonts

Shared R&D surface for the mechanism-interpreter: a mechanism that
GENERATES pictures from logic (never captures rendering), and the
question of how far dynamic font mechanisms can carry it before
bit-level rendering takes over.

Derivation order is fixed: first principles -> simulation ->
experimental validation. Nothing moves a stage until the previous
stage's artefact exists in this repo and carries its status label.

Status labels, used in every file header and the table below:
SPEC (owner's statement, unruled), DERIVED (shown from stated
axioms), SIMULATED (predictions reproduced in simulation),
MEASURED (experimental result, log linked), RULED (owner has
ruled; only RULED content enters spec/).

Work arrives as a parcel in briefs/ and returns as files in the
folder the deliverable belongs to, plus a structured summary.
See AGENTS.md for the rules visiting agents work under, and
STRUCTURE.md for the map.

## Status

| Area | State |
|---|---|
| briefs/ | founding parcel filed (SPEC) |
| research/ | dynamic-font mechanisms report, 2026-12-20 |
| derivations/ | D1 filed: grid oscillation, pass numbers, ordering |
| simulations/ | contract only; D2 lands here |
| experiments/ | contract only; D3 lands here |
| roles/ | three rotating roles, one JSON ledger per role, pq.notes |
| spec/ | empty until the first RULED derivation |
