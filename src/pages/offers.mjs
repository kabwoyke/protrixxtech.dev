// /offers/ — the landing page for the printed QR code. It must always exist:
// when no offers are live it shows a short message and links instead.
import { site, contacts, quoteHref } from '../data/site.mjs';
import { liveOffers } from '../data/offers.mjs';
import { html, map } from '../lib/html.mjs';
import { icon } from '../lib/icons.mjs';
import { ids } from '../lib/layout.mjs';
import { pageHero, ctaBand, offerCard } from '../lib/components.mjs';

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Offers', href: '/offers/' },
];

const empty = (hidden) => `<div class="card mx-auto max-w-2xl p-8 text-center sm:p-10" data-offers-empty${hidden ? ' hidden' : ''}>
  <span class="icon-tile mx-auto">${icon('tag')}</span>
  <h2 class="mt-5 text-2xl font-semibold tracking-tight">No offers running right now</h2>
  <p class="mt-3 leading-relaxed">Our latest offer has ended, but we are always happy to quote for your project. Follow us or check back soon for the next one.</p>
  <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
    <a href="${quoteHref()}" class="btn-primary">Request a Quote${icon('arrow-right')}</a>
    <a href="/#packages" class="btn-secondary">See our packages</a>
  </div>
</div>`;

const body = html`
${pageHero({
  crumbs,
  eyebrow: 'Offers',
  title: 'Current Offers',
  lead: 'Limited-time deals on websites, applications and software for your business. Claim an offer online or ask us about it on WhatsApp.',
  actions: liveOffers.length
    ? `<a href="#offers-list" class="btn-primary">See the offers${icon('arrow-down')}</a><a href="${contacts[0].waLinkWithMessage}" class="btn-secondary" target="_blank" rel="noopener">${icon('message-circle')}Chat on WhatsApp</a>`
    : '',
})}

<section id="offers-list" class="section scroll-mt-20" aria-label="Offers" data-offers>
  <div class="container space-y-10">
    ${liveOffers.length ? map(liveOffers, (o) => offerCard(o)) + empty(true) : empty(false)}
  </div>
</section>

${ctaBand({
  title: 'Need something different?',
  text: 'Tell us what your business needs and we will recommend the right website, app or system, with a clear quote.',
  primary: { label: 'Request a Quote', href: quoteHref() },
})}
`;

const amount = (text) => {
  const n = Number(String(text ?? '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

const imageUrl = (o) => (o.image ? ids.abs(`/assets/images/offers/${/\.\w+$/.test(o.image) ? o.image : `${o.image}-1536.webp`}`) : undefined);

export default {
  path: '/offers/',
  title: 'Offers & Deals on Websites and Software | Protrixx Tech Solutions',
  description:
    'Current offers from Protrixx Tech Solutions: limited-time deals on business websites, dynamic websites and custom applications in Kenya.',
  breadcrumbs: crumbs,
  schemaType: 'CollectionPage',
  ogImage: '/assets/images/og-offers.jpg',
  priority: '0.8',
  jsonLd: liveOffers.map((o) => ({
    '@type': 'Offer',
    '@id': `${ids.abs('/offers/')}#offer-${o.id}`,
    name: o.title,
    description: o.description,
    url: `${ids.abs('/offers/')}#offer-${o.id}`,
    image: imageUrl(o),
    price: amount(o.price),
    priceCurrency: amount(o.price) ? 'KES' : undefined,
    validThrough: o.validUntil,
    availability: 'https://schema.org/InStock',
    seller: { '@id': ids.orgId },
    areaServed: { '@type': 'Country', name: site.country },
  })),
  body,
};
