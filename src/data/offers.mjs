// Special offers, shown on /offers/ (the page the printed QR code opens) and
// in the "Current offers" section on the homepage.
//
// To add an offer:
//   1. Save its image in src/assets/images/offers/. Either:
//        - one file, e.g. 'my-offer.webp' (about 1200px wide), or
//        - two sizes named '<name>-800.webp' and '<name>-1536.webp', then set image to '<name>'.
//      Images are shown uncropped, so text on a flyer stays readable.
//   2. Add an entry to the list below. Most important first.
//   3. Run `npm run build`.
//
// Fields:
//   id           unique, lowercase-with-dashes (used for the anchor link, e.g. /offers/#offer-<id>)
//   title        offer headline
//   description  one or two sentences on what the customer gets
//   image        see step 1 (optional; an icon is shown without one)
//   imageWidth,  pixel size of the image, so the page does not jump while it loads
//   imageHeight  (optional, default 1536 x 1024)
//   imageAlt     what the image says, including any prices shown on it
//   badge        short label over the image, e.g. '30% off' (optional; skip it when
//                the image already shows the discount)
//   price        offer price exactly as it should appear, e.g. 'KSh 12,600' (optional)
//   wasPrice     original price, shown struck through (optional)
//   includes     list of what is included (optional)
//   validUntil   last day of the offer, 'YYYY-MM-DD' (optional). Expired offers are left
//                out of the build and also hidden in the browser after this date.
//   service      contact-form service to pre-select, e.g. 'Web Development' (optional)
//   ctaLabel     button text (optional, defaults to 'Claim This Offer')
//   terms        small print (optional)
//   draft        true hides the offer on the live site. Preview drafts locally with
//                `SHOW_DRAFTS=1 npm run dev`.
//
// When no offers are live, the homepage section is hidden and /offers/ shows a
// "no offers right now" message, so the QR code never leads to a dead page.

export const offers = [
  {
    id: 'december-christmas-ecommerce',
    title: 'December Christmas Offer: E-commerce & Applications',
    description:
      'An e-commerce website or custom application for KSh 84,000, with a free domain for 1 year and 1 month of editing included.',
    image: 'december-christmas-ecommerce',
    imageWidth: 1024,
    imageHeight: 1536,
    imageAlt: 'December Christmas offer: e-commerce and applications for only KSh 84,000, with a free domain for 1 year and 1 month of editing included. Valid until 31st December.',
    price: 'KSh 84,000',
    includes: ['Secure online store', 'Responsive applications', 'Free domain for 1 year', '1 month of editing included', 'Ongoing support'],
    validUntil: '2026-12-31',
    service: 'Web Development',
    ctaLabel: 'Book Your Project',
  },
  {
    id: 'december-websites',
    title: 'Hello December: Static & E-commerce Websites',
    description:
      'Grow your business online this December: a static website for KSh 22,000 or an e-commerce website for KSh 84,000, both with 2 months of free hosting.',
    image: 'december-websites',
    imageWidth: 1024,
    imageHeight: 1536,
    imageAlt: 'Hello December special offer. Static website package was KSh 25,000, now KSh 22,000. E-commerce website package was KSh 100,000, now KSh 84,000. Both include free hosting for 2 months. 30% deposit to start your project.',
    price: 'From KSh 22,000',
    wasPrice: 'KSh 25,000',
    includes: ['Static website: professional, mobile responsive design, .co.ke domain setup, basic SEO', 'E-commerce website: online store, product management, secure payment integration', 'Free hosting for 2 months', '30% deposit to start your project'],
    validUntil: '2026-12-31',
    service: 'Web Development',
    ctaLabel: 'Get Your Website',
  },
  {
    id: 'black-november-static-websites',
    title: 'Black November: Static Websites',
    description:
      'A fast, professional static website for your business at 30% off, with hosting free for the first two months.',
    image: 'black-november-static-websites',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: 'Black November offer: static websites, 30% off. Was KSh 18,000, now KSh 12,600, with hosting for 2 months free.',
    price: 'KSh 12,600',
    wasPrice: 'KSh 18,000',
    includes: ['Professional static business website', 'Mobile-friendly, fast-loading design', 'Hosting free for 2 months'],
    validUntil: '2026-11-30',
    service: 'Web Development',
    ctaLabel: 'Get Your Website',
  },
  {
    id: 'black-november-applications',
    title: 'Black November: Applications & Dynamic Websites',
    description:
      'Powerful, interactive and scalable web and mobile solutions for your business or organization at 30% off, plus one free month of changes and updates.',
    image: 'black-november-applications',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: 'Black November offer: applications and dynamic websites, 30% off. Was KSh 80,000, now KSh 56,000, with 1 month free to change or update your application.',
    price: 'KSh 56,000',
    wasPrice: 'KSh 80,000',
    includes: ['Custom web and mobile applications', 'Dynamic, interactive websites', 'Easy to manage and update', 'Reliable support', '1 month free to change or update your application'],
    validUntil: '2026-11-30',
    service: 'Custom Software Development',
    ctaLabel: 'Get Your Solution',
  },
];

const today = new Date().toISOString().slice(0, 10);

/** Offers that are published at build time: not drafts (unless SHOW_DRAFTS is set) and not expired. */
export const liveOffers = offers.filter(
  (o) => (!o.draft || process.env.SHOW_DRAFTS) && (!o.validUntil || o.validUntil >= today),
);
