# Experiment log format

log.jsonl: one JSON object per run, append-only, fields:
  exp          experiment id
  run          integer, from 1
  ts           ISO date (day precision is enough)
  agent        who ran it (name/service) — attribution, not identity
  setup        object: the exact inputs varied, nothing else
  prediction   the derivation/simulation prediction id under test
  outcome      "confirmed" | "refuted" | "indeterminate"
  evidence     repo-relative path to the artefact
  notes        one line, factual only

results.md distils the log for humans; the log is the record of
truth.
