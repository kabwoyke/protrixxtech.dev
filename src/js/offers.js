// Hides offers whose data-valid-until date has passed, so expired offers
// disappear even before the site is rebuilt. When none remain, /offers/ shows
// its "no offers" message and the homepage section is removed.
export function initOffers() {
  const sections = document.querySelectorAll('[data-offers]');
  if (!sections.length) return;
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  sections.forEach((section) => {
    section.querySelectorAll('[data-valid-until]').forEach((card) => {
      if (card.dataset.validUntil < today) card.remove();
    });
    if (section.querySelector('[data-offer]')) return;
    const empty = section.querySelector('[data-offers-empty]');
    if (empty) empty.hidden = false;
    else section.remove();
  });
}
