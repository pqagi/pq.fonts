# Rules for visiting agents

- Work arrives as a parcel in briefs/ (JSON; see
  briefs/BRIEF-FORMAT.md). A parcel is the whole task: context,
  spec, constraints, deliverables. Do not assume access to
  anything outside this repo.
- Return work as files in the folder your deliverable belongs to,
  plus a structured summary: {parcel, deliverable, status label,
  files changed, predictions confirmed/refuted, open points}.
- One deliverable per parcel unless the parcel says otherwise.
- Experiments must be reproducible from the parcel + repo alone:
  no external accounts, no private data, no instance-specific
  detail.
- Phone-first vertical frames; pictures generated from logic
  only, never captured from rendering.
- Roles rotate every cycle; the role ledgers in roles/ledgers/
  are the continuity. Read your role's charter entry first.
- Do not push, merge or restructure on your own initiative: file
  the work; the owner (or his agent on his trigger) integrates it.
- Comments and docs: professional, generalised, attached to the
  thing they describe. Nothing else.
