# AI collaboration working notes

These are implementation notes, not a finished student report or a verbatim chat log.

## Decisions explicitly made by the student in conversation
- Chose the Transformer topic after providing lecture slides.
- Selected the positional-encoding experiment.
- Emphasized moving words and seeing immediate intuitive results.
- Requested a GitHub Pages draft and a repository under yoon-bottle.

## AI contributions in this draft
- Proposed paired position-OFF/ON panels and the carried-position control.
- Drafted English explanations, visual design, model, UI and tests.
- Added identity-aligned output comparisons to avoid mistaking row permutation for changed representations.
- Explicitly distinguished changing vectors from semantic understanding and limited the equivariance claim to unmasked attention.

## Student review still needed
Run the experiments yourself and record your own predictions, observations, questions, corrections, and decisions. Do not claim the AI's numerical checks as experiments you personally performed. Retain the original conversation/export for the required chat-log submission.

## Attention heatmap follow-up
The student asked what the output strips meant, then explicitly requested an attention-weight heatmap. AI added 3×3 probability tables, query/key labels, a shared 0–100% color scale, and selected-row highlighting. Both axes remain aligned by token identity so mere reordering cannot look like a weight change. Browser checks verified all displayed cells against the numerical model after reordering, unchanged OFF weights, changed ON weights, recovery with carried positions, and mobile width.

## Standalone position-pair experiment
The student found the small collapsed control insufficient and requested a new interactive visual below the original. AI replaced the checkbox with an independent paired experiment: fixed slot vectors versus carried word–position bundles. It shows selected-token input expressions and token-aligned output deltas using the same numerical model. Browser checks covered independent state, swap/reset, drag, keyboard, mobile buttons, and correct zero deltas when pairs travel together.

## Consolidation into one compact experiment (2026-12-05)
The student judged the two experiments too information-dense and asked to combine them. AI replaced the paired labs with one shared sentence and three conditions: no position, fixed positions, carried positions. A single identity-aligned heatmap remains visible; detailed output deltas are expandable. Connection diagrams, output strips, duplicate controls and bar charts were removed. Every comparison uses the original sentence under the currently selected condition, avoiding a misleading cross-condition baseline. Browser verification covered state preservation, all three expected outcomes, drag, keyboard, tap-to-swap, reset, expanded details, and mobile layout. Student feedback drove the simplification; these automated checks are AI contributions, not student-performed experiments.

## Example choice (2026-12-05)
The student selected “cat chases mouse” instead of the lecture sentence. The interface, prose, accessible labels and model token names now consistently use cat/chases/mouse. Numerical fixtures remain illustrative and untrained.

## Review corrections (2026-12-05)
Following the student's request to apply feedback, the visible conclusion now uses independently computed attention-weight differences; output-vector deltas remain in the details. A reversible original-sentence comparison displays the baseline under the active condition without changing the user's sentence. The untrained-model limitation is now directly above the experiment. Browser checks confirmed baseline equality, restoring the current heatmap, keeping sentence order, mode-switch behavior, and mobile width. Additional explanatory visuals were discussed as candidates, not implemented.

## Follow-up simplification (2026-12-05)
The student requested removal of the original-sentence toggle and the extra pre-experiment model notice. Both were removed; the active-condition baseline calculation, attention-weight conclusion, and explanatory limitations in the article remain. Position-vector visualization is being discussed, not yet implemented.

## Position vectors made visible (2026-12-05)
The student explicitly approved focusing the next visualization on position vectors and vector addition. AI implemented three selectable position-vector previews followed by cat embedding + position vector = attention input. Word and position vectors are shared with the actual attention calculation. The position previews use [-1,1]; all three addition charts use [-2,2] because sums can exceed 1. Numeric tests and browser checks verified the unchanged cat embedding, every selected position, exact component addition, keyboard access, and responsive layout. No new trained-model or semantic-understanding claim was introduced.

## Minimal inline figure and length audit (2026-12-05)
The student requested a cleaner vector visualization integrated into the article. AI removed the panel, large heading, duplicated position previews and boxed result. The three-position selector, actual vector addition and optional numbers remain. Verified the assignment's 1,200-word requirement (not a character limit): references excluded, all details expanded and UI included, maximum 832 words across 18 UI states. Character counts were also reported separately to avoid conflating the two limits.
