// Entry point. Each feature is an isolated module that no-ops when its
// markup is not on the page.
import { initTheme } from './theme.js?v=db020cdd';
import { initNavigation } from './navigation.js?v=db020cdd';
import { initAnimations, initFlourishes, initTyped } from './animations.js?v=db020cdd';
import { initOffers } from './offers.js?v=db020cdd';

initOffers();
initTheme();
initNavigation();
initAnimations();
initFlourishes();
initTyped();

if (document.querySelector('[data-contact-form]')) {
  import('./contact-form.js?v=db020cdd').then(({ initContactForm }) => initContactForm());
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
