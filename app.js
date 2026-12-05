import {tokens, attention, delta} from './model.js?v=cat-5';

let order = [0, 1, 2];
let mode = 'none';
let picked = null;
let dragged = null;
let showOriginal = false;
const $ = selector => document.querySelector(selector);
const positionLabel = id => ['p₁', 'p₂', 'p₃'][id];
const format = value => value < 1e-12 ? '0.000000' : value.toFixed(6);
const descriptions = {
  none: 'Only word vectors. Attention gets no position information.',
  fixed: 'Words move; position vectors stay with their seats.',
  carried: 'Each word takes its original position vector along.'
};

function weightColor(value) {
  return `rgb(${[245, 247, 252].map((c, i) => Math.round(c + ([39, 68, 161][i] - c) * value)).join(',')})`;
}
function focusWord(id) {
  $(`[data-word="${id}"]`).focus({preventScroll: true});
}
function move(id, target) {
  const from = order.indexOf(id);
  if (from === target) return;
  order.splice(from, 1);
  order.splice(target, 0, id);
  picked = null;
  showOriginal = false;
  render();
  focusWord(id);
}
function swap(a, b) {
  const i = order.indexOf(a), j = order.indexOf(b);
  [order[i], order[j]] = [order[j], order[i]];
  picked = null;
  showOriginal = false;
  render();
}
function render() {
  const positional = mode !== 'none', carry = mode === 'carried';
  const result = attention(order, positional, carry);
  // Always compare with the original sentence under the CURRENT condition.
  const baseline = attention([0, 1, 2], positional, carry);
  const differences = tokens.map((_, id) => delta(result.outputs[order.indexOf(id)], baseline.outputs[id]));
  const original = order.every((id, slot) => id === slot);
  const weightChanged = tokens.some((_, id) => tokens.some((_, keyId) =>
    Math.abs(result.weights[order.indexOf(id)][order.indexOf(keyId)] - baseline.weights[id][keyId]) > 1e-12));
  $('#compare').disabled = original;
  $('#compare').textContent = showOriginal ? 'Back to your sentence' : 'Show original sentence';
  $('#compare').setAttribute('aria-pressed', String(showOriginal));
  $('#map-sentence').textContent = `${showOriginal ? 'Original' : 'Your sentence'}: ${showOriginal ? tokens.join(' ') : order.map(id => tokens[id]).join(' ')}`;
  $('#map-condition').textContent = `Same condition: ${$('input[name="mode"]:checked + span').textContent}`;
  $('#mode-note').textContent = descriptions[mode];
  $('#slots').innerHTML = order.map((id, slot) => `<div class="slot" data-slot="${slot}"><span class="seat">SEAT ${slot + 1}</span><div class="word-bundle ${carry ? 'carried' : ''}"><button class="word ${picked === id ? 'picked' : ''}" draggable="true" data-word="${id}" aria-pressed="${picked === id}" aria-label="${tokens[id]}, seat ${slot + 1}. Tap another word to swap or use arrow keys.">${tokens[id]}${carry ? `<span class="position-tag">+ ${positionLabel(id)}</span>` : ''}</button>${mode === 'fixed' ? `<span class="position-tag fixed-tag">+ ${positionLabel(slot)}</span>` : ''}</div></div>`).join('');
  $('#move-help').textContent = picked === null ? 'Drag to move, tap two words to swap, or use ← / → on a word.' : `“${tokens[picked]}” selected. Tap another word to swap; tap it again to cancel.`;
  document.querySelectorAll('.word').forEach(button => {
    const id = Number(button.dataset.word);
    button.onclick = () => {
      if (picked !== null && picked !== id) swap(picked, id);
      else { picked = picked === id ? null : id; render(); }
      focusWord(id);
    };
    button.onkeydown = event => {
      if (event.key === 'Escape') { picked = null; render(); focusWord(id); }
      if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
        move(id, Math.max(0, Math.min(2, order.indexOf(id) + (event.key === 'ArrowLeft' ? -1 : 1))));
      }
    };
    button.ondragstart = event => {
      dragged = id;
      event.dataTransfer.setData('text/plain', String(id));
      event.dataTransfer.effectAllowed = 'move';
    };
    button.ondragend = () => {
      dragged = null;
      document.querySelectorAll('.over').forEach(el => el.classList.remove('over'));
    };
  });
  document.querySelectorAll('.slot').forEach(slot => {
    slot.ondragover = event => { event.preventDefault(); slot.classList.add('over'); };
    slot.ondragleave = () => slot.classList.remove('over');
    slot.ondrop = event => {
      event.preventDefault();
      if (dragged !== null) move(dragged, Number(slot.dataset.slot));
      dragged = null;
    };
  });
  $('#heatmap').innerHTML = `<table class="weight-table"><caption class="sr-only">Attention weights, rows are queries and columns are keys. Fixed word order: cat, chases, mouse.</caption><thead><tr><th scope="col"><span class="sr-only">Query / Key</span></th>${tokens.map(word => `<th scope="col">${word}</th>`).join('')}</tr></thead><tbody>${tokens.map((word, id) => `<tr><th scope="row">${word}</th>${tokens.map((key, keyId) => {
    const value = showOriginal ? baseline.weights[id][keyId] : result.weights[order.indexOf(id)][order.indexOf(keyId)];
    const before = baseline.weights[id][keyId];
    const changed = Math.abs(value - before) > 1e-12;
    return `<td class="${changed ? 'weight-changed' : ''}" style="background:${weightColor(value)};color:${value > .55 ? '#fff' : '#17264b'}" title="${word} → ${key}: ${(value * 100).toFixed(4)}%. Original: ${(before * 100).toFixed(4)}%.">${(value * 100).toFixed(1)}%</td>`;
  }).join('')}</tr>`).join('')}</tbody></table>`;
  const headline = original ? 'Start with a swap.' : weightChanged ? 'Different order. Different attention weights.' : 'Different order. Same attention weights.';
  const explanation = original ? 'Then switch conditions to see what makes the difference.' : mode === 'none' ? 'Each word keeps the same query–key relationships despite moving seats.' : carry ? 'The word–position pairs are unchanged. Attention only sees those vectors.' : 'New seats assign new position vectors, changing the computation.';
  $('#finding').classList.toggle('changed', weightChanged);
  $('#finding').innerHTML = `<strong>${headline}</strong><span>${explanation}</span>`;
  $('#output-deltas').innerHTML = `<table class="delta-table"><caption>Output change vs. original sentence</caption><thead><tr>${tokens.map(word => `<th scope="col">${word}</th>`).join('')}</tr></thead><tbody><tr>${differences.map(d => `<td>Δ ${format(d)}</td>`).join('')}</tr></tbody></table>`;
}
$('fieldset.modes').onchange = event => {
  mode = event.target.value;
  picked = null;
  showOriginal = false;
  render();
};
$('#compare').onclick = () => { showOriginal = !showOriginal; render(); };
$('#swap').onclick = () => swap(0, 2);
$('#reset').onclick = () => {
  order = [0, 1, 2]; mode = 'none'; picked = null; showOriginal = false;
  $('input[value="none"]').checked = true;
  render();
};
render();
