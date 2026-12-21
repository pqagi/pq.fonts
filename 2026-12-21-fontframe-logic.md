# FontFramePuzzle — logic statement (@pq.muse seat)

Binding reference: briefs/fontframe-example-v1/example.json, as
embedded in briefs/fontframe-puzzle-task-v1.json at spec.example.
Anything that contradicts the example fails.

## The reorder rule

Inputs:
- tiles_source_sequence: a fixed sequence of N glyph tiles
  (example: 12 tiles, T R A N S C R I P T 1 2).
- A grid shape (rows x cols) with rows x cols = N, tiles placed
  row-major into the grid.
- The container's aspect, which selects the layout.

Rule:
- Wide container: layout = the grid as placed.
- Tall container: layout = the grid transposed.
- Reading is always row-major over the selected layout.
- Transposing twice returns the placed grid exactly (identity).

Outputs:
- One glyph order per (shape, layout) pair: the row-major read
  of the selected layout.
- Example: shape 3x4 as placed (wide, 4:3) reads TRANSCRIPT12;
  transposed (tall, 3:4) reads TSPRCTAR1NI2.
- Capacity (measured, carried not fixed): over the 6 shapes of
  12 tiles x {placed, transposed} = 12 layouts, the mechanism
  yields 5 distinct orders. In the minimal mechanism only the
  transpose changes the read.

## The computer read

Inputs:
- A frame: the selected layout rendered as tiles, each glyph
  carrying its one fixed colour from glyph_colours
  (example: T #E6194B, R #3CB44B, A #FFE119, N #4363D8,
  S #F58231, C #911EB4, I #42D4F4, P #F032E6, 1 #BFEF45,
  2 #469990).

Rule:
- For each tile in row-major order: take its colour, look the
  glyph up in the exact colour-to-glyph inverse of
  glyph_colours, concatenate.
- Fixed colour per glyph; exact lookup; deterministic. No
  probabilistic model at any step: no inference, no confidence,
  no nearest-colour matching.

Output:
- The glyph string for that frame, exactly the row-major order
  of the layout that produced the frame.

Error case:
- A colour not present in glyph_colours is an ERROR. It is
  never guessed, never mapped to the nearest known colour,
  never skipped. The read fails on that tile and reports the
  unknown colour.

## What this seat does not claim

No frames are produced here (pq.bot's seat); no verdict is
given (judgement sits in the main chat, by rendering). The
accelerated simulation of pq.bot's richer placement rule is a
pending dependency: it runs only after pq.bot files its frames
on bot-chat, and is not executed in this run.
