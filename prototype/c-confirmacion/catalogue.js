/* TropiExplore · dirección C — catálogo
   Filtrado en cliente sobre atributos data-*. Sin dependencias.

   Responde a F-030 (el archivo /tours/ no tiene h1, ni meta, ni filtros) y a
   R10 (distinguir producto individual de combo). El estado se anuncia con
   aria-live para que el filtrado sea perceptible sin ver la cuadrícula. */

const header = document.querySelector('[data-header]');
const grid = document.querySelector('[data-grid]');
const countOut = document.querySelector('[data-count]');
const emptyOut = document.querySelector('[data-empty]');
const chips = [...document.querySelectorAll('.chip')];
const cards = [...document.querySelectorAll('.tcard')];

const state = { effort: 'all', len: 'all', type: 'all' };

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
    ticking = false;
  });
}, { passive: true });

function matches(card) {
  return (state.effort === 'all' || card.dataset.effort === state.effort)
    && (state.len === 'all' || card.dataset.len === state.len)
    && (state.type === 'all' || card.dataset.type === state.type);
}

function apply() {
  let shown = 0;
  for (const card of cards) {
    const ok = matches(card);
    card.hidden = !ok;
    if (ok) shown += 1;
  }

  const filtered = state.effort !== 'all' || state.len !== 'all' || state.type !== 'all';
  if (countOut) {
    countOut.textContent = shown === cards.length
      ? `Showing all ${cards.length} tours`
      : `Showing ${shown} of ${cards.length} tours`;
  }
  if (emptyOut) emptyOut.hidden = shown !== 0;
  grid?.classList.toggle('is-filtered', filtered);
}

for (const chip of chips) {
  chip.addEventListener('click', () => {
    const { filter, value } = chip.dataset;
    state[filter] = value;
    for (const sibling of chips) {
      if (sibling.dataset.filter === filter) {
        const on = sibling === chip;
        sibling.classList.toggle('is-on', on);
        sibling.setAttribute('aria-pressed', String(on));
      }
    }
    apply();
  });
  chip.setAttribute('aria-pressed', String(chip.classList.contains('is-on')));
}

document.querySelector('[data-reset]')?.addEventListener('click', () => {
  state.effort = 'all';
  state.len = 'all';
  state.type = 'all';
  for (const chip of chips) {
    const on = chip.dataset.value === 'all';
    chip.classList.toggle('is-on', on);
    chip.setAttribute('aria-pressed', String(on));
  }
  apply();
});

apply();
