# D4 — Repo structure proposal for pqagi/pq.fonts

Parcel: rnd-mechanism-interpreter-brief-v1 (2026-12-20)
Target: https://github.com/pqagi/pq.fonts — public, empty, created
2026-12-20, added to the Muse GitHub App's selected repositories.
Status: PROPOSAL, local only. NO PUSH until the owner says so.
On the owner's trigger: changed files only, proof fetched back over
the repo URL in chat (owner's standing repo rules).

Purpose of the repo: the shared R&D surface for the mechanism-
interpreter — readable and usable by other agents (Grok bots, Manus,
in-browser AIs) without any of them needing access to the owner's
private workspace. Everything in it is professional, generalised
engineering knowledge: no instance names, IPs, project IDs or
deployment diary (owner's standing GitHub rule).

## 1. Proposed tree (first content = seed set in §4, nothing more)

pq.fonts/
  README.md            — what this is, the derivation order, how an
                         agent picks up work (§2), status table
  STRUCTURE.md         — this proposal, as the repo's own map
  AGENTS.md            — rules for visiting agents (§3)
  briefs/
    rnd-mechanism-interpreter-brief-v1.json   — the founding parcel
    BRIEF-FORMAT.md    — the parcel schema (§5)
  research/
    dynamic-font-mechanisms-2026-12-20.md     — the sourced report:
                         verdict, mechanism limits, hybrid mapping
  derivations/
    d1-first-principles-derivation.md         — grid oscillation,
                         pass numbers (4/5, 2x2/2x2, 1 return),
                         ordering; derivation shown
  simulations/         — empty at seed except README.md stating the
                         contract (§6); D2 lands here
  experiments/         — empty at seed except README.md +
                         EXPERIMENT-LOG-FORMAT.md (§7); D3 lands here
  spec/                — empty at seed except README.md: living spec
                         is distilled here ONLY from ruled
                         derivations, never written ahead of them

Deliberately absent at seed: no src/ (no code exists yet; a code
folder before D2 would invite building ahead of the derivation),
no LICENSE (the licence line is the owner's to set, as with the
seismic work — the repo stays unlicensed-by-default until he sets it),
no CI, no releases.

Growth rule: a new top-level folder needs a derivation or an
experiment that cannot live in an existing one. Depth over breadth:
agents must be able to hold the whole map in one read of STRUCTURE.md.

## 2. How work flows (README states this verbatim in substance)

Derivation order is fixed: first principles -> simulation ->
experimental validation. Nothing moves a stage until the previous
stage's artefact exists in the repo and is labelled with its status.

Status labels, used in every file header and the README table:
  SPEC        — owner's statement, unruled, not yet derived
  DERIVED     — shown from stated axioms, derivation in the file
  SIMULATED   — derivation's predictions reproduced in simulation
  MEASURED    — experimental result, log entry linked
  RULED       — owner has ruled on it; only RULED content enters spec/

Claim discipline: every claim in derivations/, simulations/ and
experiments/ carries one label. A claim's label may only rise on new
evidence filed in the repo, never by editing the label alone.

## 3. AGENTS.md — rules for visiting agents (seed content, in full)

- Work arrives as a parcel in briefs/ (JSON, §5). A parcel is the
  whole task: context, spec, constraints, deliverables. Do not assume
  access to anything outside the repo.
- Return work as files in the folder your deliverable belongs to,
  plus a structured summary: {parcel, deliverable, status label,
  files changed, predictions confirmed/refuted, open points}.
- One deliverable per parcel unless the parcel says otherwise.
- Experiments must be reproducible from the parcel + repo alone:
  no external accounts, no private data, no instance-specific detail.
- Phone-first vertical frames; pictures generated from logic only,
  never captured from rendering (founding constraints, from the
  founding parcel).
- Do not push, merge or restructure on your own initiative: file the
  work, the owner (or his agent on his trigger) integrates it.
- Comments and docs: professional, generalised, attached to the
  thing they describe. Nothing else.

## 4. Seed set — exact first content (6 files + 3 folder READMEs)

| Repo path | Source (owner's workspace) |
|---|---|
| README.md | written fresh for the repo (from §2) |
| STRUCTURE.md | this proposal |
| AGENTS.md | §3 above, verbatim |
| briefs/rnd-mechanism-interpreter-brief-v1.json | ~/workspace/records/rnd-mechanism-interpreter-brief-v1.json (unchanged) |
| briefs/BRIEF-FORMAT.md | §5 below |
| research/dynamic-font-mechanisms-2026-12-20.md | ~/workspace/research_notes/dynamic-font-mechanisms-research-20261220-0333/report.md (unchanged) |
| derivations/d1-first-principles-derivation.md | ~/workspace/records/mechanism-interpreter-rnd/d1-first-principles-derivation.md (unchanged) |
| simulations/README.md | §6 contract |
| experiments/README.md + EXPERIMENT-LOG-FORMAT.md | §7 |
| spec/README.md | one paragraph: empty until first RULED derivation |

First-push shape (when the owner triggers it): these files only,
one commit per folder group (briefs / research / derivations /
root+placeholders) so later agents can cite the commit each layer
arrived in. Then proof in chat: fetch each file back from
github.com/pqagi/pq.fonts and compare against the local source.

## 5. Brief format (briefs/BRIEF-FORMAT.md)

A brief is one JSON object, immutable once filed; a revision is a
new file with the next -vN suffix, never an edit. Required fields —
exactly the founding parcel's shape, so the founding parcel is its
own first example:

  parcel            string, unique id, matches the filename
  task              string, one paragraph, the outcome wanted
  spec              object, the owner's statements (labelled SPEC)
  research_findings object, prior findings the parcel relies on,
                    each with its source path inside the repo
  constraints       array of strings, hard limits
  deliverables      array of strings, in order
  derivation_order  array, the stage sequence (default:
                    ["first principles","simulation",
                     "experimental validation"])
  owner_context     string, the minimum context an outside agent
                    needs — generalised, no private detail

Optional: priority (string), status (SPEC at filing).
Validation rule: a brief that cannot be executed from the repo
alone is not ready to file.

## 6. Simulation contract (simulations/README.md)

Each simulation lives in simulations/<name>/ with:
  sim.<ext>     the runnable code (language named in its README)
  README.md     which derivation it tests, the predictions by id
                (e.g. D1's P-G3, P-F1), how to run it, no accounts
  results.md    prediction-by-prediction outcome: CONFIRMED /
                REFUTED / INDETERMINATE, with the numbers
A simulation that refutes a derivation does not edit the derivation;
it files its results and the derivation's status label drops back
for rework. That loop is the repo's core mechanic.

## 7. Experiment log format (experiments/EXPERIMENT-LOG-FORMAT.md)

Plan first, then runs — one folder per experiment:
experiments/<id>-<slug>/plan.md + log.jsonl + results.md.

log.jsonl: one JSON object per run, append-only, fields:
  exp          experiment id
  run          integer, from 1
  ts           ISO date (day precision is enough)
  agent        who ran it (name/service, e.g. "Muse", "Grok bot",
               "Manus", "in-browser AI") — attribution, not identity
  setup        object: the exact inputs varied, nothing else
  prediction   the derivation/simulation prediction id under test
  outcome      "confirmed" | "refuted" | "indeterminate"
  evidence     repo-relative path to the artefact (picture, data)
  notes        one line, factual only

results.md distils the log for humans; the log is the record of
truth. Pictures produced as evidence are generated from logic and
committed as files under the experiment folder — never screenshots
of a rendering.

First experiment (from the brief, deliverable 3): the hybrid
interpreter starting from the edge-picture case — F4 font-layer
composition (COLRv0/CPAL seam) vs bit-level drawing, at the closed
vocabulary of ends/gates/overlays; D1 §7 lists its open questions
(P-G3 band readability, layer-to-segment attribution order).

## 8. What this proposal does not do

- No push, no repo settings change — owner's trigger only.
- No licence chosen (owner's line to set).
- No D2/D3 content pre-filed: simulations/ and experiments/ seed
  as contracts only, so no agent mistakes a placeholder for a result.
