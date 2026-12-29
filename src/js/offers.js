// Hides offers whose data-valid-until date has passed, so expired offers
// disappear even before the site is rebuilt. When none remain, /offers/ shows
// its "no offers" message and the homepage section is removed. Running offers get
// a live countdown to the end of their last day (the visitor's local time).
export function initOffers() {
  const sections = document.querySelectorAll('[data-offers]');
  if (!sections.length) return;

  const tick = () => {
    const now = Date.now();
    sections.forEach((section) => {
      section.querySelectorAll('[data-valid-until]').forEach((card) => {
        // Midnight at the end of the last day of the offer.
        const end = new Date(`${card.dataset.validUntil}T00:00:00`);
        end.setDate(end.getDate() + 1);
        const left = Math.floor((end - now) / 1000);
        if (left <= 0) {
          card.remove();
          return;
        }
        const timer = card.querySelector('[data-countdown]');
        if (!timer) return;
        const values = {
          days: Math.floor(left / 86400),
          hours: Math.floor(left / 3600) % 24,
          mins: Math.floor(left / 60) % 60,
          secs: left % 60,
        };
        Object.entries(values).forEach(([unit, value]) => {
          timer.querySelector(`[data-unit="${unit}"]`).textContent = String(value).padStart(2, '0');
        });
        timer.hidden = false;
      });
      if (section.querySelector('[data-offer]')) return;
      const empty = section.querySelector('[data-offers-empty]');
      if (empty) empty.hidden = false;
      else section.remove();
    });
  };

  tick();
  setInterval(tick, 1000);
}
