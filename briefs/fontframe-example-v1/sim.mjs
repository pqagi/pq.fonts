// FontFramePuzzle example — accelerated simulation.
// Model: tiles placed row-major into an r x c grid. Layout is the grid
// (wide) or its transpose (tall). Read is always row-major.
// Computer read: colour sequence -> glyph lookup (exact, deterministic).
import { readFileSync, writeFileSync } from 'fs';

const ex = JSON.parse(readFileSync(new URL('./example.json', import.meta.url)));
const tiles = ex.tiles_source_sequence;
const colourOf = ex.glyph_colours;
const glyphOf = {};
for (const [g, c] of Object.entries(colourOf)) glyphOf[c] = g;

function place(seq, rows, cols) {
  const g = [];
  for (let r = 0; r < rows; r++) g.push(seq.slice(r * cols, r * cols + cols));
  return g;
}
function transpose(g) {
  return g[0].map((_, c) => g.map(row => row[c]));
}
function readRowMajor(g) { return g.flat().join(''); }
function colourEncode(str) { return [...str].map(ch => colourOf[ch]); }
function colourDecode(cols) { return cols.map(c => glyphOf[c] ?? '?').join(''); }

const results = { checks: {}, capacity: {}, accelerated: {} };
let ok = true;
const assert = (name, cond) => { results.checks[name] = !!cond; if (!cond) ok = false; };

// 1. The two example sizes reproduce the expected reads.
const wide = place(tiles, 3, 4);
const tall = transpose(wide);
assert('wide_read', readRowMajor(wide) === ex.sizes[0].expected_read);
assert('tall_read', readRowMajor(tall) === ex.sizes[1].expected_read);

// 2. Determinism + reversibility over random resize walks.
const shapes = [[1, 12], [2, 6], [3, 4], [4, 3], [6, 2], [12, 1]];
const orderOf = new Map();
let detOk = true, revOk = true;
let seed = 42;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
for (let walk = 0; walk < 5000; walk++) {
  let cur = null;
  const visited = new Map();
  for (let step = 0; step < 8; step++) {
    const [r, c] = shapes[Math.floor(rnd() * shapes.length)];
    const tr = rnd() < 0.5;
    const key = `${r}x${c}${tr ? 'T' : ''}`;
    const grid = place(tiles, r, c);
    const ord = readRowMajor(tr ? transpose(grid) : grid);
    if (orderOf.has(key) && orderOf.get(key) !== ord) detOk = false;
    orderOf.set(key, ord);
    if (visited.has(key) && visited.get(key) !== ord) revOk = false;
    visited.set(key, ord);
    cur = ord;
  }
}
assert('determinism_5000_walks', detOk);
assert('reversibility_returns', revOk);
assert('transpose_twice_identity', readRowMajor(transpose(transpose(wide))) === readRowMajor(wide));

// 3. Capacity: distinct orders across all shapes x {placed, transposed}.
const distinct = new Set(orderOf.values());
results.capacity = { layouts_tested: orderOf.size, distinct_orders: distinct.size };

// 4. Colour round-trip on every layout, then accelerated: 200k random steps.
let rtOk = true;
for (const ord of distinct) if (colourDecode(colourEncode(ord)) !== ord) rtOk = false;
assert('colour_roundtrip_all_layouts', rtOk);

const t0 = Date.now();
let accOk = true;
for (let i = 0; i < 200000; i++) {
  const [r, c] = shapes[Math.floor(rnd() * shapes.length)];
  const grid = place(tiles, r, c);
  const ord = readRowMajor(rnd() < 0.5 ? transpose(grid) : grid);
  if (colourDecode(colourEncode(ord)) !== ord) { accOk = false; break; }
}
results.accelerated = { steps: 200000, ms: Date.now() - t0, all_exact: accOk };
assert('accelerated_200k_exact', accOk);

results.pass = ok;
writeFileSync(new URL('./results.json', import.meta.url), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
