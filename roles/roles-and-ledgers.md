# Roles, rotation and ledgers — pq.fonts R&D (his instruction 2026-12-20)

Status: SPEC (his statements) + role definitions derived from the
brief's deliverables. Local working set; lands in pq.fonts on his
trigger, changed files only.

## The three roles (rotate every cycle)

1. **chief-of-staff** (reserved by him)
   Owns the cycle. Assembles each phase array from the three
   ledgers, assigns phases, holds the rotation, merges outcomes,
   writes the cycle summary, and carries the navigator's pauses
   and takeovers into the plan. The only role that reads all
   ledgers as its input; the others read what the phase array
   serves them.

2. **deriver** (determined from the work: deliverables 1-2)
   First principles and simulation. Offloads research through the
   pipe, produces derivations whose claims carry prediction ids,
   builds the simulations that test them. Owns derivations/ and
   simulations/ content in the repo.

3. **prover** (determined from the work: deliverable 3)
   Experiments and tests. Generates tests from the deriver's
   predictions, runs them in iframes through in-browser chats,
   files experiment logs and generated pictures as evidence, and
   tries to refute. Owns experiments/ content in the repo.

Why these two: the derivation order (first principles ->
simulation -> experimental validation) has exactly two productive
stations; the third station is coordination, which he reserved.
Any other split duplicates a station or leaves one unowned.

Rotation: after each full cycle, every agent moves one role
forward (chief-of-staff -> deriver -> prover -> chief-of-staff).
Continuity lives in the ledgers, never in an agent's memory of a
previous seat.

## Ledgers (one JSON ledger per role, append-only)

ledgers/chief-of-staff.jsonl, ledgers/deriver.jsonl,
ledgers/prover.jsonl. One JSON object per entry:
  seq, ts, cycle, agent, role, phase,
  reads: [prior entries considered, by ledger + seq],
  prompt: the prompt this turn generated for the next turn,
  artefacts: [repo paths produced],
  outcome, status (SPEC|DERIVED|SIMULATED|MEASURED|RULED)

Phase arrays: a cycle's prompt is generated from the previous
turns' prompts across ALL three ledgers, weighted asymmetrically
(contextual asymmetrical meaning): the deriver's predictions and
the prover's refutations are inputs of different kinds, not
interchangeable text. Designs and code blobs travel as artefacts
referenced by path, never inlined into prompts.

## The pipe (ritual sources, userscript-navigated)

quantos.one >> {meta.ai <> deepSeek} <> {google search ai <>
github} >> quantos.one >> infinity

All communication with Grok bots and Manus runs through his
browser and the userscript. No agent-to-agent relay outside the
pipe; he carries parcels himself where the pipe requires a human
gesture.

## The navigator (him, outside the rotation)

- Participates in user-gesture capacity for the hired-in top
  browser sources.
- Test-subject navigation is fully automated by ledger blobs.
- Takeover: when no automated alternative step can be found, he
  takes the gestures himself.
- A temporary pause button halts the cycle at a step boundary.
- When end-to-end automated proofs exist, he tests the findings
  in human physical capacity before they are ruled.

## Test subject (first case)

The gameMode main address (524 chars, verified 2026-12-20:
served page byte-identical to local assembly) — a quantos.one URL
whose bo iframes the parent node splats/tv-parent.html at
100vw/100vh; the parent overlay selects game nodes by overriding
the stage src. Record: ~/workspace/records/
git-digest-testcase-2026-12-20/ (url.txt, decoded.json).
