# Same words, different meaning

An English interactive article about permutation equivariance and positional encoding. Created for a deep learning assignment.

- Website: https://yoon-bottle.github.io/attention-needs-position/
- No build or dependencies: `python3 -m http.server 4173`, then open http://localhost:4173.
- Numerical tests: `npm test` (Node.js 18+).
- GitHub Pages: `main`, `/ (root)`.

## One experiment, three conditions
`app.js` holds one sentence order across three radio controls: no positions, positions fixed to seats, and original positions carried with words. Reorder by drag, tapping two words, keyboard arrows, or the cat/mouse swap button. Reset restores the original order and no-position condition. The former standalone position lab has been merged and its script removed.

One heatmap displays query-by-key attention probabilities. Rows and columns stay aligned as cat/chases/mouse; both axes map through the current sentence order. Colors have a fixed 0–100% scale. Outlined cells differ from the original sentence under the SAME condition (tolerance 1e-12). Percentages round to one decimal.

The visible result independently checks whether any token-aligned attention weight changed. Expand details for each word's maximum absolute feature difference. No output color strips, connection diagrams, or separate bar graphs compete with the heatmap.

## Numerical model
`model.js` computes a single unmasked attention head with D=8. Embeddings and projection matrices are deterministic trigonometric fixtures, not trained representations. Position uses sinusoidal vectors at positions 0,1,2. All conditions share embeddings/projections. Values below 1e-12 are displayed as zero to suppress floating-point noise. Changed weights or outputs do not demonstrate grammatical or semantic understanding.

## Validation
Four Node tests check all six permutations, carried-position equivariance, fixed-position sensitivity, finite outputs, and normalized rows. Browser checks cover all three modes, preserved order across mode changes, drag, keyboard moves, tap swaps, reset, numerical details, and mobile overflow. Rendered text including controls, expanded details and references is approximately 800 words.

## Assignment follow-up
Review the explanation, record your own experiments and decisions, prepare the English AI Collaboration Report (maximum 3 pages), and retain actual AI chat logs separately. `docs/collaboration-notes.md` is a factual working record, not a final report or verbatim chat log. The lecture PDF and private chat history are not included in this public repository.

## Position-vector visualization
`vectors.js` embeds a minimal figure in the article below “Give each seat an address.” Three small position controls select the actual vector; no separate panel or preview charts are shown. The cat embedding, chosen position vector, and sum share a fixed [-2,2] scale. Numeric components remain available in an expandable table. `wordVector`, `positionVector`, and `inputVector` are shared with the attention model. Five numerical tests and browser checks pass.

## Word-limit verification (2026-12-05)
The assignment specifies 1,200 English words excluding references, not 1,200 characters. Browser-rendered `main` text was counted with references hidden and all details expanded, including UI labels, chart labels and numeric tables. Across 18 combinations (original/swapped order × three attention conditions × three vector positions), the maximum was **832 whitespace-delimited words**, **5,079 characters including normalized spaces**, or **4,248 non-whitespace characters**. The word limit passes with a 368-word margin. Desktop and 390px mobile layouts, position selection, fixed cat vector, keyboard navigation and existing experiment were checked.
