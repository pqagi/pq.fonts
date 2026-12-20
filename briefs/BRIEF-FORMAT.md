# Brief format

A brief is one JSON object, immutable once filed; a revision is a
new file with the next -vN suffix, never an edit.

Required fields (the founding parcel is its own first example):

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
