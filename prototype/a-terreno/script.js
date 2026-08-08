/* TropiExplore prototype — direction A
   Two behaviours only, both answering findings from the audit:
     1. A live total, so the price is resolved before checkout (F-002).
     2. A single sticky booking bar on mobile, replacing the two floating
        overlays that currently cover body copy on tour pages (F-027).
   No framework, no web fonts, no scroll-jacking. */

const header = document.querySelector('[data-header]');
const bar = document.querySelector('[data-mobile-bar]');
const booking = document.querySelector('[data-booking]');

/* ---- header state + mobile bar visibility ------------------------------ */
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 12);

  if (bar && booking) {
    // Show the bar once the hero is behind us, and hide it again when the real
    // booking panel is on screen — two competing calls to action is the defect
    // we are fixing, so the prototype must not reproduce it.
    const panel = booking.getBoundingClientRect();
    const panelVisible = panel.top < window.innerHeight && panel.bottom > 0;
    bar.classList.toggle('is-visible', y > window.innerHeight * 0.5 && !panelVisible);
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(onScroll);
}, { passive: true });

onScroll();

/* ---- live total -------------------------------------------------------- */
const typeField = document.querySelector('[data-type]');
const adultsField = document.querySelector('[data-adults]');
const childrenField = document.querySelector('[data-children]');
const totalOut = document.querySelector('[data-total]');
const grandOut = document.querySelector('[data-grand]');
const grandMobileOut = document.querySelector('[data-grand-mobile]');
const breakdownOut = document.querySelector('[data-breakdown]');

// Child rate observed on the client's own checkout: children are charged, at a
// reduced rate. The exact rule is an open question for the client (see D6).
const CHILD_RATE = 0.7;

const money = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0
});

function updateTotal() {
  if (!typeField) return;

  const unit = Number(typeField.value) || 0;
  const adults = Math.max(1, Number(adultsField?.value) || 1);
  const children = Math.max(0, Number(childrenField?.value) || 0);
  const isPrivate = typeField.options[typeField.selectedIndex]?.text.startsWith('Private');

  // A private departure is priced per group, not per person.
  const total = isPrivate ? unit : unit * adults + unit * CHILD_RATE * children;

  if (totalOut) totalOut.textContent = money.format(unit);
  if (grandOut) grandOut.textContent = `${money.format(total)} USD`;
  if (grandMobileOut) grandMobileOut.textContent = `${money.format(total)} USD`;

  if (breakdownOut) {
    breakdownOut.textContent = isPrivate
      ? 'Private tour · whole group · taxes included'
      : `Regular tour · ${adults} adult${adults > 1 ? 's' : ''}${children ? ` + ${children} child${children > 1 ? 'ren' : ''}` : ''} · taxes included`;
  }
}

for (const field of [typeField, adultsField, childrenField]) {
  field?.addEventListener('input', updateTotal);
  field?.addEventListener('change', updateTotal);
}

updateTotal();

/* ---- prototype guard --------------------------------------------------- */
booking?.addEventListener('submit', (event) => {
  event.preventDefault();
  const notice = booking.querySelector('.booking__outcome');
  if (notice) {
    notice.textContent = 'Prototype — no booking is created. In production this step goes straight to the existing Tilopay checkout.';
    notice.style.background = 'rgba(140, 198, 63, 0.14)';
    notice.style.borderColor = 'rgba(140, 198, 63, 0.4)';
  }
});

/* Date input: prevent past dates without replacing the native picker, which is
   the accessible default. The current site uses a free-text field (F-009). */
const dateField = document.getElementById('tour-date');
if (dateField) {
  const today = new Date();
  today.setDate(today.getDate() + 1);
  dateField.min = today.toISOString().slice(0, 10);
}
