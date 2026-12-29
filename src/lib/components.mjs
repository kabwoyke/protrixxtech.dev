// Reusable page sections.
import { contacts, services, serviceBySlug, quoteHref } from '../data/site.mjs';
import { html, esc, map } from './html.mjs';
import { icon } from './icons.mjs';

export function breadcrumbs(crumbs) {
  return html`<nav aria-label="Breadcrumb">
  <ol class="flex flex-wrap items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
    ${map(crumbs, (c, i) => {
      const last = i === crumbs.length - 1;
      return `<li class="flex items-center gap-1.5">${
        last
          ? `<span aria-current="page" class="text-ink dark:text-slate-200">${esc(c.label)}</span>`
          : `<a class="hover:text-ink dark:hover:text-white" href="${c.href}">${esc(c.label)}</a>${icon('chevron-right', 'h-3.5 w-3.5 text-slate-400')}`
      }</li>`;
    })}
  </ol>
</nav>`;
}

/** Inner-page hero with breadcrumbs, H1, lead and optional actions/aside. */
export function pageHero({ crumbs, eyebrow, title, lead, actions = '', aside = '' }) {
  return html`<section class="relative overflow-hidden border-b border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-ink-950">
  <div class="bg-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true"><span></span><span></span></div>
  <div class="container relative pb-16 pt-10 sm:pb-20 lg:pb-24">
    ${crumbs ? breadcrumbs(crumbs) : ''}
    <div class="${aside ? 'grid items-center gap-12 lg:grid-cols-12' : ''} mt-10 sm:mt-14">
      <div class="hero-enter ${aside ? 'lg:col-span-7' : 'max-w-3xl'}">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
        <h1 class="mt-5 text-4xl font-semibold tracking-tightest sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">${title}</h1>
        <p class="mt-6 max-w-prose text-lg leading-relaxed text-slate-600 dark:text-slate-400">${lead}</p>
        ${actions ? `<div class="mt-9 flex flex-col gap-3 sm:flex-row">${actions}</div>` : ''}
      </div>
      ${aside ? `<div class="lg:col-span-5">${aside}</div>` : ''}
    </div>
  </div>
</section>`;
}

/** Section heading block. */
export function sectionHeader({ eyebrow, title, lead, id, center = false }) {
  return html`<div class="${center ? 'mx-auto max-w-3xl text-center [&_.section-lead]:mx-auto' : 'max-w-3xl'}" data-reveal>
  ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
  <h2 class="section-title"${id ? ` id="${id}"` : ''}>${title}</h2>
  ${lead ? `<p class="section-lead">${lead}</p>` : ''}
</div>`;
}

export function checkList(items, className = 'space-y-3') {
  return `<ul class="check-list ${className}">${map(items, (t) => `<li>${icon('check')}<span>${t}</span></li>`)}</ul>`;
}

/** Closing call-to-action band. */
export function ctaBand({
  title = 'Have a Business Idea or Process You Want to Digitize?',
  text = "Let's build a practical software solution that works for your business today and scales with you tomorrow.",
  primary = { label: 'Talk to Us', href: '/contact/' },
} = {}) {
  const wa = contacts[0];
  return html`<section class="bg-white py-16 sm:py-20 dark:bg-ink-950" aria-labelledby="cta-title">
  <div class="container">
    <div class="relative overflow-hidden rounded-xl bg-primary-700 px-6 py-14 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16 dark:bg-primary-800" data-reveal>
      <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" aria-hidden="true"></div>
      <div class="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" aria-hidden="true"></div>
      <div class="relative max-w-2xl">
        <h2 id="cta-title" class="text-3xl font-semibold tracking-tight text-white sm:text-4xl">${title}</h2>
        <p class="mt-4 text-lg leading-relaxed text-primary-100">${text}</p>
      </div>
      <div class="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
        <a href="${primary.href}" class="btn-inverse">${primary.label}${icon('arrow-right')}</a>
        <a href="${wa.waLinkWithMessage}" class="btn-outline-inverse" target="_blank" rel="noopener">${icon('message-circle')}Chat on WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;
}

/** Browser-window frame for a portfolio project: its screenshot, or an abstract illustration if it has none. */
export function browserMock(project, { large = false } = {}) {
  const variants = {
    Agriculture: { accent: 'bg-emerald-600', soft: 'bg-emerald-50 dark:bg-emerald-950/40' },
    Education: { accent: 'bg-amber-500', soft: 'bg-amber-50 dark:bg-amber-950/30' },
    'Real Estate': { accent: 'bg-primary', soft: 'bg-primary-50 dark:bg-primary-950/50' },
  };
  const v = variants[project.category] ?? variants['Real Estate'];
  const bar = 'rounded-sm bg-slate-200 dark:bg-slate-700';
  const chrome = html`<div class="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-700/80 dark:bg-slate-800/60">
    <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
    <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
    <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
    <span class="ml-2 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded bg-white px-2.5 py-1 text-[0.6875rem] text-slate-500 dark:bg-slate-900 dark:text-slate-400">${icon('lock', 'h-3 w-3 shrink-0')}${esc(project.domain)}</span>
  </div>`;
  const frame = 'overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(23,32,51,0.06)] dark:border-slate-700/80 dark:bg-slate-900';
  if (project.screenshot) {
    const sizes = large ? '(min-width: 1024px) 600px, 100vw' : '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw';
    return html`<div class="${frame}">
  ${chrome}
  <img src="${project.screenshot}-800.webp" srcset="${project.screenshot}-800.webp 800w, ${project.screenshot}-1600.webp 1600w" sizes="${sizes}" width="1600" height="700" loading="lazy" decoding="async" alt="Homepage of the ${esc(project.name)} website" class="block h-auto w-full">
</div>`;
  }
  return html`<div class="${frame}" role="img" aria-label="Illustrated preview of the ${esc(project.name)} website">
  ${chrome}
  <div class="${large ? 'p-6 sm:p-8' : 'p-5'}">
    <div class="flex items-center justify-between">
      <span class="text-sm font-semibold text-ink dark:text-white">${esc(project.name)}</span>
      <span class="hidden gap-2 sm:flex"><span class="h-1.5 w-8 ${bar}"></span><span class="h-1.5 w-8 ${bar}"></span><span class="h-1.5 w-8 ${bar}"></span></span>
    </div>
    <div class="mt-5 rounded-md ${v.soft} ${large ? 'p-6 sm:p-8' : 'p-4'}">
      <span class="block h-1.5 w-12 rounded-sm ${v.accent}"></span>
      <span class="mt-3 block h-3 w-3/4 ${bar}"></span>
      <span class="mt-2 block h-3 w-1/2 ${bar}"></span>
      <span class="mt-4 inline-block h-6 w-20 rounded ${v.accent}"></span>
    </div>
    <div class="mt-4 grid grid-cols-3 gap-3">
      ${map([0, 1, 2], () => `<div class="rounded-md border border-slate-100 p-2.5 dark:border-slate-800"><span class="block h-8 rounded-sm ${v.soft}"></span><span class="mt-2 block h-1.5 w-3/4 ${bar}"></span><span class="mt-1.5 block h-1.5 w-1/2 ${bar}"></span></div>`)}
    </div>
  </div>
</div>`;
}

/** Links to related services, used at the bottom of service pages. */
export function relatedServices(slugs, title = 'Related services') {
  const items = slugs.map((s) => serviceBySlug[s]);
  return html`<section class="section border-t border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/30" aria-labelledby="related-title">
  <div class="container">
    ${sectionHeader({ eyebrow: 'Keep exploring', title, id: 'related-title' })}
    <div class="mt-12 grid gap-5 ${items.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}">
      ${map(
        items,
        (s, i) => `<a href="${s.href}" class="card card-hover group flex flex-col p-6" data-reveal style="--reveal-delay:${i * 60}ms">
        <span class="icon-tile">${icon(s.icon)}</span>
        <h3 class="mt-5 text-lg font-semibold">${s.name}</h3>
        <p class="mt-2 flex-1 leading-relaxed">${s.summary}</p>
        <span class="link-arrow mt-5">Explore ${s.shortName.toLowerCase()}${icon('arrow-right')}</span>
      </a>`,
      )}
    </div>
  </div>
</section>`;
}

/** FAQ list using native <details> for accessible disclosure without JS. */
export function faqSection(faqs, title = 'Frequently asked questions') {
  return html`<section class="section" aria-labelledby="faq-title">
  <div class="container grid gap-12 lg:grid-cols-12">
    <div class="lg:col-span-4">
      ${sectionHeader({ eyebrow: 'FAQ', title, id: 'faq-title' })}
    </div>
    <div class="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800 lg:col-span-8">
      ${map(
        faqs,
        (f) => `<details class="group py-5" data-reveal>
        <summary class="flex cursor-pointer list-none items-start justify-between gap-6 rounded-sm text-left text-lg font-semibold text-ink dark:text-white [&::-webkit-details-marker]:hidden">
          <span>${f.q}</span>
          <span class="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-transform group-open:rotate-45 dark:border-slate-700">${icon('plus', 'h-3.5 w-3.5')}</span>
        </summary>
        <p class="mt-3 max-w-prose leading-relaxed">${f.a}</p>
      </details>`,
      )}
    </div>
  </div>
</section>`;
}

export function faqJsonLd(faqs) {
  const strip = (s) => s.replace(/<[^>]+>/g, '');
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: strip(f.q),
      acceptedAnswer: { '@type': 'Answer', text: strip(f.a) },
    })),
  };
}

export { services };

/** Desktop screenshot of a page inside a browser frame, with a caption. */
export function pageShot({ src, alt, domain, caption, href }) {
  return html`<figure class="flex flex-col">
  <div class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(23,32,51,0.06)] dark:border-slate-700/80 dark:bg-slate-900">
    <div class="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-700/80 dark:bg-slate-800/60">
      <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
      <span class="ml-2 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded bg-white px-2.5 py-1 text-[0.6875rem] text-slate-500 dark:bg-slate-900 dark:text-slate-400">${icon('lock', 'h-3 w-3 shrink-0')}${esc(domain)}</span>
    </div>
    <img src="${src}-800.webp" srcset="${src}-800.webp 800w, ${src}-1600.webp 1600w" sizes="(min-width: 1024px) 560px, 100vw" width="1600" height="1000" loading="lazy" decoding="async" alt="${esc(alt)}" class="block h-auto w-full">
  </div>
  <figcaption class="mt-3 flex items-start justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
    <span>${caption}</span>
    ${href ? `<a href="${href}" class="inline-flex shrink-0 items-center gap-1 font-medium text-primary-700 hover:text-primary-900 dark:text-primary-300 dark:hover:text-primary-200" target="_blank" rel="noopener">View page${icon('arrow-up-right', 'h-3.5 w-3.5')}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}
  </figcaption>
</figure>`;
}

/** Phone-frame screenshot (390x844 viewport, exported at 360 and 720px wide). */
export function phoneShot({ src, alt, className = '' }) {
  return html`<div class="${className} mx-auto w-full max-w-[15rem] rounded-[2rem] border border-slate-300 bg-slate-900 p-2 shadow-[0_24px_48px_-24px_rgba(23,32,51,0.35)] dark:border-slate-700 dark:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
  <img src="${src}-360.webp" srcset="${src}-360.webp 360w, ${src}-720.webp 720w" sizes="240px" width="720" height="1558" loading="lazy" decoding="async" alt="${esc(alt)}" class="block h-auto w-full rounded-[1.5rem]">
</div>`;
}

/** Illustrative online-store interface for the e-commerce sections. Decorative sample content. */
export function storeMock() {
  const products = [
    ['bg-amber-100 dark:bg-amber-900/40', 'text-amber-600 dark:text-amber-300', 'shopping-bag', 'Leather tote', 'KES 3,500'],
    ['bg-emerald-100 dark:bg-emerald-900/40', 'text-emerald-600 dark:text-emerald-300', 'sprout', 'Plant pot set', 'KES 1,800'],
    ['bg-primary-100 dark:bg-primary-900/40', 'text-primary-600 dark:text-primary-300', 'headphones', 'Headphones', 'KES 4,200'],
  ];
  return html`<div class="relative mx-auto max-w-lg lg:max-w-none" role="img" aria-label="Illustration of an online store showing a product catalog, a shopping cart and a new paid order notification">
  <div class="card overflow-hidden shadow-[0_24px_48px_-24px_rgba(23,32,51,0.25)] dark:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
    <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
      <div class="flex items-center gap-3">
        <span class="icon-tile h-9 w-9">${icon('store')}</span>
        <p class="text-sm font-semibold text-ink dark:text-white">Your Store</p>
      </div>
      <div class="flex items-center gap-3 text-slate-500 dark:text-slate-400">
        <span class="hidden items-center gap-2 rounded-md border border-slate-200 px-3 py-1.5 text-xs sm:flex dark:border-slate-700">${icon('search', 'h-3.5 w-3.5')}Search products</span>
        <span class="relative">${icon('shopping-cart', 'h-5 w-5')}<span class="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[0.625rem] font-semibold text-white">2</span></span>
      </div>
    </div>
    <div class="flex gap-2 border-b border-slate-100 px-5 py-3 text-xs dark:border-slate-800">
      ${map(['All', 'Fashion', 'Home', 'Electronics'], (c, i) => `<span class="rounded-full px-3 py-1 ${i === 0 ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'}">${c}</span>`)}
    </div>
    <div class="grid grid-cols-3 gap-3 p-5">
      ${map(
        products,
        ([bg, fg, ic, name, price]) => `<div class="rounded-md border border-slate-100 p-2.5 dark:border-slate-800">
        <span class="flex aspect-square items-center justify-center rounded ${bg}">${icon(ic, `h-7 w-7 ${fg}`)}</span>
        <p class="mt-2 truncate text-xs font-medium text-ink dark:text-slate-200">${name}</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">${price}</p>
        <span class="mt-2 block rounded bg-primary py-1 text-center text-[0.625rem] font-semibold text-white">Add to cart</span>
      </div>`,
      )}
    </div>
  </div>
  <div class="float-soft card absolute -bottom-16 -right-3 hidden w-60 items-start gap-3 p-4 dark:bg-slate-900 shadow-[0_16px_32px_-16px_rgba(23,32,51,0.25)] sm:flex lg:-right-8 dark:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.7)]">
    <span class="icon-tile h-9 w-9">${icon('package-check')}</span>
    <div>
      <p class="text-sm font-semibold text-ink dark:text-white">New order received</p>
      <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">2 items · Paid online · Ready to pack</p>
    </div>
  </div>
</div>`;
}

const offerDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' });

/** Offer image, shown uncropped so text on flyers stays readable. */
function offerImage(o, sizes) {
  if (!o.image) {
    return `<div class="flex aspect-[3/2] w-full items-center justify-center bg-primary-50 dark:bg-primary-950/50">${icon('tag', 'h-12 w-12 text-primary dark:text-primary-400')}</div>`;
  }
  const base = `/assets/images/offers/${o.image}`;
  const hasExt = /\.\w+$/.test(o.image);
  const src = hasExt ? base : `${base}-800.webp`;
  const srcset = hasExt ? '' : ` srcset="${base}-800.webp 800w, ${base}-1536.webp 1536w" sizes="${sizes}"`;
  return `<img src="${src}"${srcset} width="${o.imageWidth ?? 1536}" height="${o.imageHeight ?? 1024}" loading="lazy" decoding="async" alt="${esc(o.imageAlt ?? o.title)}" class="block h-auto ${portrait(o) ? 'mx-auto w-full max-w-[19rem] rounded-xl shadow-lg ring-1 ring-slate-900/10 sm:max-w-sm' : 'w-full'}">`;
}

/** Flyers taller than wide (portrait) are shown at a limited width on a padded panel so they never dominate the page. */
const portrait = (o) => (o.imageHeight ?? 1024) > (o.imageWidth ?? 1536);

/**
 * Offer card. `compact` (homepage) stacks the image above a short summary;
 * the full version (/offers/) puts the image beside the details on large screens.
 */
export function offerCard(o, { compact = false } = {}) {
  const claim = quoteHref({ service: o.service, offer: o.title });
  const price = o.price
    ? `<p class="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span class="text-2xl font-semibold tracking-tight text-ink dark:text-white">${esc(o.price)}</span>
        ${o.wasPrice ? `<span class="text-slate-500 line-through dark:text-slate-400"><span class="sr-only">was </span>${esc(o.wasPrice)}</span>` : ''}
      </p>`
    : '';
  // Filled in and revealed by src/js/offers.js. Not a live region, so screen readers are not interrupted every second.
  const countdown = `<div class="mt-3 flex gap-2 [&[hidden]]:hidden" role="timer" aria-label="Time left on this offer" data-countdown hidden>${['days', 'hours', 'mins', 'secs']
    .map((unit) => `<div class="min-w-[3.75rem] rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5 text-center dark:border-amber-900/60 dark:bg-amber-950/40"><span class="block text-xl font-semibold tabular-nums text-ink dark:text-white" data-unit="${unit}">00</span><span class="block text-xs text-amber-700 dark:text-amber-300">${unit}</span></div>`)
    .join('')}</div>`;
  const ends = o.validUntil
    ? `<p class="flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-300">${icon('clock', 'h-4 w-4')}Offer ends ${offerDate(o.validUntil)}</p>${countdown}`
    : '';
  const badge = o.badge ? `<span class="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-sm">${esc(o.badge)}</span>` : '';
  const attrs = `id="offer-${o.id}" data-offer${o.validUntil ? ` data-valid-until="${o.validUntil}"` : ''} data-reveal`;

  if (compact) {
    return `<article class="card flex flex-col overflow-hidden" ${attrs}>
    <a href="/offers/#offer-${o.id}" class="relative block border-b border-slate-200 dark:border-slate-800${portrait(o) ? ' bg-slate-50 p-5 sm:p-6 dark:bg-slate-900/40' : ''}">${offerImage(o, portrait(o) ? '384px' : '(min-width: 768px) 600px, 100vw')}${badge}</a>
    <div class="flex flex-1 flex-col p-6 sm:p-7">
      ${ends}
      <h3 class="mt-3 text-xl font-semibold tracking-tight">${esc(o.title)}</h3>
      <p class="mt-2 leading-relaxed">${esc(o.description)}</p>
      ${price}
      <div class="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:gap-6">
        <a href="${claim}" class="btn-primary">${esc(o.ctaLabel ?? 'Claim This Offer')}${icon('arrow-right')}</a>
        <a href="/offers/#offer-${o.id}" class="link-arrow text-sm">Offer details${icon('arrow-right')}</a>
      </div>
    </div>
  </article>`;
  }

  return `<article class="card grid scroll-mt-24 overflow-hidden lg:grid-cols-12" ${attrs}>
    <div class="relative border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 lg:flex lg:items-center lg:border-b-0 lg:border-r ${portrait(o) ? 'p-5 sm:p-8 lg:col-span-5 lg:p-10' : 'lg:col-span-7'}">${offerImage(o, portrait(o) ? '384px' : '(min-width: 1024px) 720px, 100vw')}${badge}</div>
    <div class="flex flex-col p-6 sm:p-8 lg:justify-center ${portrait(o) ? 'lg:col-span-7 lg:p-10' : 'lg:col-span-5'}">
      ${ends}
      <h2 class="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">${esc(o.title)}</h2>
      <p class="mt-3 text-lg leading-relaxed">${esc(o.description)}</p>
      ${price}
      ${o.includes?.length ? checkList(o.includes.map(esc), 'mt-6 space-y-2.5 border-t border-slate-200 pt-6 text-[0.9375rem] dark:border-slate-800') : ''}
      <div class="mt-auto pt-8">
        <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="${claim}" class="btn-primary">${esc(o.ctaLabel ?? 'Claim This Offer')}${icon('arrow-right')}</a>
          <a href="${contacts[0].waLink}?text=${encodeURIComponent(`Hello Protrixx Tech Solutions, I'm interested in the offer: ${o.title}`)}" class="btn-secondary" target="_blank" rel="noopener">${icon('message-circle')}Ask on WhatsApp</a>
        </div>
        ${o.terms ? `<p class="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">${esc(o.terms)}</p>` : ''}
      </div>
    </div>
  </article>`;
}
