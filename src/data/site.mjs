import { liveOffers } from './offers.mjs';

// Central site data. Update company details, contacts, services and projects here;
// every page, the footer, JSON-LD and the sitemap read from this file.

export const site = {
  name: 'Protrixx Tech Solutions',
  shortName: 'Protrixx',
  url: 'https://www.protrixxtechsolutions.dev',
  country: 'Kenya',
  countryCode: 'KE',
  locale: 'en_KE',
  email: 'protrixxtechsolutions@gmail.com',
  tagline: 'Software solutions that grow with your business',
  summary:
    'Protrixx Tech Solutions is a Kenyan software development company building scalable web, mobile and custom software solutions for SMEs, growing businesses and organizations.',
  mission:
    'To digitize SMEs, medium-sized businesses, and large businesses by providing software solutions that scale with their business needs.',
  ogImage: '/assets/images/og-default.png',
  year: 2026,
};

const waText = encodeURIComponent('Hello Protrixx Tech Solutions, I would like to discuss a software project.');

export const contacts = [
  {
    name: 'Kennedy Mutiria',
    role: 'Co-Founder',
    phoneDisplay: '+254 799 967606',
    phoneE164: '+254799967606',
    whatsapp: '254799967606',
  },
  {
    name: 'Edward Kaboi',
    role: 'Co-Founder',
    phoneDisplay: '0758262427',
    phoneE164: '+254758262427',
    whatsapp: '254758262427',
  },
].map((c) => ({
  ...c,
  tel: `tel:${c.phoneE164}`,
  waLink: `https://wa.me/${c.whatsapp}`,
  waLinkWithMessage: `https://wa.me/${c.whatsapp}?text=${waText}`,
}));

// The primary WhatsApp contact used by general "Chat on WhatsApp" buttons.
export const primaryContact = contacts[0];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Portfolio', href: '/portfolio/' },
  // Shown only while at least one offer is live (see src/data/offers.mjs).
  ...(liveOffers.length ? [{ label: 'Offers', href: '/offers/' }] : []),
  { label: 'Contact', href: '/contact/' },
];

// Summary data for each service. Full page content lives in src/pages/services/.
export const services = [
  {
    slug: 'web-development',
    name: 'Web Development',
    icon: 'globe',
    summary:
      'Fast, responsive and professional websites and web applications designed around your business goals.',
    capabilities: ['Corporate and business websites', 'E-commerce websites', 'Custom web applications', 'SEO-friendly, fast-loading builds'],
  },
  {
    slug: 'ecommerce-development',
    name: 'E-commerce Development',
    shortName: 'E-commerce',
    icon: 'shopping-cart',
    // Matches an option in the contact form's service list.
    formOption: 'E-commerce Website',
    summary:
      'Online stores that let customers browse your products, order and pay from their phones, with an admin area your team can run.',
    capabilities: ['Product catalogs and search', 'Cart, checkout and online payments', 'Order and stock management', 'Delivery and customer notifications'],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    icon: 'smartphone',
    summary:
      'Modern mobile applications that help businesses serve customers and manage operations more effectively.',
    capabilities: ['Android and iOS applications', 'Cross-platform applications', 'Customer-facing and internal apps', 'API and backend integration'],
  },
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    icon: 'layers',
    summary:
      'Software designed around the unique workflows, requirements and processes of your organization.',
    capabilities: ['Business management systems', 'Internal tools and dashboards', 'Workflow systems', 'Integrations between systems'],
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    icon: 'workflow',
    summary:
      'Digitize repetitive processes and improve efficiency through business process automation.',
    capabilities: ['Workflow and approval automation', 'Digital records', 'Automated reports and notifications', 'System integrations'],
  },
  {
    slug: 'software-maintenance',
    name: 'Software Maintenance & Support',
    shortName: 'Software Maintenance',
    icon: 'shield-check',
    summary:
      'Keep your software secure, reliable, updated and ready to evolve.',
    capabilities: ['Bug fixes and security updates', 'Performance optimization', 'Feature improvements', 'Monitoring and technical support'],
  },
].map((s) => ({
  ...s,
  href: `/services/${s.slug}/`,
  shortName: s.shortName ?? s.name,
  formOption: s.formOption ?? s.shortName ?? s.name,
}));

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

// Options for the contact form's "Service" select. Quote links pre-select one
// of these through the ?service= query parameter (see src/js/contact-form.js).
export const serviceOptions = [...services.map((s) => s.formOption), 'Other'];

/** Link to the quote form on /contact/, optionally pre-filling the service and a package or offer. */
export function quoteHref({ service, pkg, offer } = {}) {
  const params = new URLSearchParams();
  if (service) params.set('service', service);
  if (pkg) params.set('package', pkg);
  if (offer) params.set('offer', offer);
  const query = params.toString();
  return `/contact/${query ? `?${query.replace(/\+/g, '%20')}` : ''}#quote`;
}

// Packages shown on the homepage. Prices are quoted per project, so no
// figures are published; each package links to the quote form instead.
export const packages = [
  {
    name: 'Starter Website',
    icon: 'rocket',
    service: 'Web Development',
    audience: 'For new businesses and professionals who need a credible online presence quickly.',
    includes: ['A small, focused set of pages', 'Mobile-friendly, fast-loading design', 'Contact form, call and WhatsApp buttons', 'Basic SEO setup so customers can find you'],
  },
  {
    name: 'Business Website',
    icon: 'building-2',
    service: 'Web Development',
    featured: true,
    audience: 'For growing SMEs that want to explain their services, show their work and win enquiries.',
    includes: ['Service, about, portfolio and contact pages', 'Quote and enquiry forms', 'On-page SEO and sitemap', 'Content you can update as you grow'],
  },
  {
    name: 'Online Store',
    icon: 'shopping-cart',
    service: 'E-commerce Website',
    audience: 'For businesses ready to sell products online and take orders around the clock.',
    includes: ['Product catalog with categories and search', 'Cart, checkout and online payments', 'Order management dashboard', 'Order notifications for you and your customers'],
  },
  {
    name: 'Custom System',
    icon: 'layers',
    service: 'Custom Software Development',
    audience: 'For organizations that need software built around their own workflows and data.',
    includes: ['Discovery of your processes and requirements', 'Web or mobile system with user roles', 'Dashboards, reports and integrations', 'Ongoing support and improvements'],
  },
];

// Portfolio projects. Descriptions are kept to publicly visible context only.
export const projects = [
  {
    slug: 'scopus-agro-solutions',
    name: 'Scopus Agro Solutions',
    category: 'Agriculture',
    type: 'Business website',
    url: 'https://scopusagrosolutions.com/',
    domain: 'scopusagrosolutions.com',
    summary:
      'A business website for a Kenyan supplier of fertilizers and crop protection products, presenting its product range and making it easy for customers to request quotes.',
    pages: ['Home', 'Product catalog', 'Product details', 'About', 'Contact'],
    features: ['Searchable product catalog with categories', 'Detailed product pages with benefits and suitable crops', 'Prices and pack sizes shown in KES', 'Cart for building a product order', 'Light and dark mode', 'Direct phone and contact options'],
    gallery: [
      { file: 'products', caption: 'Product catalog with search and category filters', page: 'products.html' },
      { file: 'product', caption: 'Product detail page with key benefits and pricing', page: 'product-detail.html?id=1' },
    ],
  },
  {
    slug: 'rijeetech',
    name: 'Rijeetech',
    category: 'Education',
    type: 'Organization website',
    url: 'https://www.rijeetech.co.ke/',
    domain: 'rijeetech.co.ke',
    summary:
      'A website for a Kenyan coding and robotics education program for young learners, presenting its programs and helping parents get in touch.',
    pages: ['Home', 'About', 'Programs', 'Book a free trial', 'Contact'],
    features: ['Program pages written for parents', 'Free trial class booking form', 'Booking details sent straight to WhatsApp', 'Clear calls to action on every page', 'Responsive layout for phones'],
    gallery: [
      { file: 'programs', caption: 'Programs page introducing each course for young learners', page: 'programs.html' },
      { file: 'book-trial', caption: 'Free trial booking form that sends details via WhatsApp', page: 'book-trial.html' },
    ],
  },
  {
    slug: 'flora-prime-properties',
    name: 'Flora Prime Properties',
    category: 'Real Estate',
    type: 'Property website',
    url: 'https://www.floraprimeproperties.com/',
    domain: 'floraprimeproperties.com',
    summary:
      'A real estate website for a Kenyan property business, showcasing land and residential properties and connecting buyers with the team.',
    pages: ['Home', 'About', 'Properties', 'Contact'],
    features: ['Property listings with photos, size and price', 'Search by location with type and price filters', 'Availability and title status badges', 'Enquire buttons on every listing', 'Contact page with map and enquiry form'],
    gallery: [
      { file: 'properties', caption: 'Property listings with search, filters and enquiry buttons', page: 'properties.html' },
      { file: 'contact', caption: 'Contact page with office details, map and enquiry form', page: 'contact.html' },
    ],
  },
  {
    slug: 'narris-international',
    name: 'Narris International',
    category: 'Consulting',
    type: 'Corporate website',
    url: 'https://narrisinternational.com/',
    domain: 'narrisinternational.com',
    summary:
      'A corporate website for a Nairobi-based strategy and communication consultancy, presenting its services and philosophy and inviting leaders to start a conversation.',
    pages: ['Home', 'About', 'Services', 'Contact'],
    features: ['Full-screen hero with rotating messages', 'Service overview for strategy, design and brand communication', 'Philosophy and guiding-principles sections', 'Audience sections for leaders and business owners', 'Enquiry form with phone and WhatsApp options', 'Cookie notice and responsive layout'],
    gallery: [
      { file: 'services', caption: 'Services overview with strategy, design and brand communication', page: '' },
      { file: 'contact', caption: 'Contact section with enquiry form, phone and WhatsApp', page: '' },
    ],
    noMobile: true,
  },
  {
    slug: 'branham-samwel',
    name: 'Branham Samwel',
    category: 'Publishing',
    type: 'Blogging website',
    url: 'https://branhamsamwel.com/',
    domain: 'branhamsamwel.com',
    summary:
      'A personal blogging website with a searchable article library, topic filters and article types, built for readable long-form writing.',
    pages: ['Home', 'Articles', 'Featured', 'About', 'Contact'],
    features: ['Search across titles, summaries and full text', 'Topic category filters', 'Filter by article type', 'Article cards with date and reading time', 'Featured articles section', 'Responsive layout'],
    gallery: [],
    noMobile: true,
  },
].map((p) => ({
  ...p,
  href: `/portfolio/${p.slug}/`,
  // Homepage screenshot, exported at 800 and 1600px wide (16:7) in src/assets/images/portfolio/.
  screenshot: `/assets/images/portfolio/${p.slug}`,
  // Inner-page screenshots: <slug>-<file>-800.webp and -1600.webp (16:10, desktop).
  gallery: (p.gallery ?? []).map((g) => ({ ...g, src: `/assets/images/portfolio/${p.slug}-${g.file}`, url: new URL(g.page, p.url).href })),
  // Phone screenshot of the homepage: <slug>-mobile-360.webp and -720.webp (390x844 viewport).
  mobileScreenshot: p.noMobile ? null : `/assets/images/portfolio/${p.slug}-mobile`,
}));
