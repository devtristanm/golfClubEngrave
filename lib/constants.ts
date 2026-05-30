export const SITE = {
  name: 'Forged Fairway',
  wordmark: 'FORGED FAIRWAY',
  tagline: 'Precision Engraving, Enduring Legacy',
  description:
    'Bespoke precision engraving for golf clubs, firearms, and custom items. Every mark made with intention. Handcrafted in Boise, Idaho.',
  email: 'hello@forgedfairway.com',
  phone: '+1 (480) 000-0000',
  location: 'Boise, Idaho',
  hours: 'Mon – Fri, 9am – 5pm MST',
  instagram: 'https://instagram.com/forgedfairway',
  url: 'https://forgedfairway.com',
} as const

export const NAV_LINKS = [
  { href: '/gallery', label: 'Gallery' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export const SERVICES = [
  {
    title: 'Golf Club Engraving',
    description:
      'Tournament victories, memorial tributes, personal milestones — engraved on the clubs that matter most. Irons, wedges, putters, and full sets. Precision tooling on forged steel.',
  },
  {
    title: 'Firearm Personalization',
    description:
      'Frames, slides, barrels, receivers, and long guns. Custom artwork, text, and commemorative engravings on precision instruments. Executed with the care they deserve.',
  },
  {
    title: 'Corporate & Event Gifting',
    description:
      'Branded commissions for clients, executives, and events. Consistent quality at any quantity. We handle the logistics — you take the credit.',
  },
  {
    title: 'Custom Commissions',
    description:
      'Knives, blades, trophies, jewelry, and anything worth marking permanently. If it can be engraved, we can engrave it. No templates. Every job bespoke.',
  },
] as const

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'Share your vision, timeline, and requirements. We listen before we mark anything.',
  },
  {
    number: '02',
    title: 'Digital Proof',
    description:
      'We deliver a design proof for your approval. Nothing proceeds without your sign-off.',
  },
  {
    number: '03',
    title: 'Engraving',
    description:
      'Executed with precision tooling. Every stroke calibrated, every depth measured, every angle intentional.',
  },
  {
    number: '04',
    title: 'Inspection',
    description:
      'Every detail verified under magnification before anything leaves our hands.',
  },
  {
    number: '05',
    title: 'Delivery',
    description:
      'White-glove packaging, trackable shipping, on-time arrival. Always.',
  },
] as const

export const FAQ_ITEMS = [
  {
    question: 'What items can you engrave?',
    answer:
      'Golf clubs (irons, wedges, putters, drivers, full sets), firearms (pistol frames, slides, barrels, rifles, shotguns), knives and blades, trophies, awards, and most metal surfaces. If you have something specific in mind, ask — the answer is usually yes.',
  },
  {
    question: 'Do I need any special permits for firearm engraving?',
    answer:
      'No additional permits are required for decorative engraving on legally owned firearms. We do not perform engraving that would alter serial numbers or impair function. All work complies with applicable federal and state regulations.',
  },
  {
    question: 'How long does the process take?',
    answer:
      'Standard turnaround is 3–4 weeks from approved proof. Rush orders (1–2 weeks) are available for an additional fee. Flexible timelines (6+ weeks) are available for larger commissions.',
  },
  {
    question: 'Do you work with items I already own?',
    answer:
      'Yes. Ship your item to us, we engrave and return it. We handle everything carefully. Full shipping instructions are provided after your quote is approved.',
  },
  {
    question: 'What file formats do you accept for custom artwork?',
    answer:
      'SVG, PDF, AI, EPS, and high-resolution PNG/JPG. Vector formats produce the cleanest engravings. Our team will advise if your artwork needs adaptation.',
  },
  {
    question: 'Is there a minimum order quantity?',
    answer:
      'No minimum. We engrave a single item with the same care and precision as a large fleet order.',
  },
  {
    question: 'Do you offer a warranty on your work?',
    answer:
      'Yes. If any engraving does not match the approved proof, we re-engrave or refund at no cost. Our work is guaranteed.',
  },
  {
    question: 'Can I see examples before committing?',
    answer:
      'Our gallery shows representative completed work. We also provide a digital proof specific to your commission before any physical work begins.',
  },
] as const

/** Golf club item types */
export const GOLF_ITEM_TYPES = [
  { value: 'driver', label: 'Driver' },
  { value: 'iron-set', label: 'Iron Set' },
  { value: 'wedge', label: 'Wedge' },
  { value: 'putter', label: 'Putter' },
  { value: 'full-set', label: 'Full Set' },
  { value: 'golf-other', label: 'Other' },
] as const

/** Firearm item types */
export const FIREARM_ITEM_TYPES = [
  { value: 'pistol-frame', label: 'Pistol Frame' },
  { value: 'pistol-slide', label: 'Slide / Barrel' },
  { value: 'rifle', label: 'Rifle / Long Gun' },
  { value: 'shotgun', label: 'Shotgun' },
] as const

/** Other / custom item types */
export const OTHER_ITEM_TYPES = [
  { value: 'knife-blade', label: 'Knife / Blade' },
  { value: 'trophy', label: 'Trophy / Award' },
  { value: 'jewelry', label: 'Jewelry' },
  { value: 'other-item', label: 'Other Item' },
] as const

/** All item categories, used in the quote form */
export const ITEM_CATEGORIES = [
  { key: 'golf', label: 'Golf Clubs', items: GOLF_ITEM_TYPES },
  { key: 'firearms', label: 'Firearms', items: FIREARM_ITEM_TYPES },
  { key: 'other', label: 'Custom / Other', items: OTHER_ITEM_TYPES },
] as const

/** Legacy alias — kept so existing imports don't break during transition */
export const CLUB_TYPES = GOLF_ITEM_TYPES

export const TIMELINE_OPTIONS = [
  { value: 'rush', label: 'Rush', detail: '1 – 2 weeks' },
  { value: 'standard', label: 'Standard', detail: '3 – 4 weeks' },
  { value: 'flexible', label: 'Flexible', detail: '6+ weeks' },
] as const

export const BUDGET_OPTIONS = [
  { value: 'under-200', label: 'Under $200' },
  { value: '200-500', label: '$200 – $500' },
  { value: '500-1000', label: '$500 – $1,000' },
  { value: '1000-2500', label: '$1,000 – $2,500' },
  { value: '2500-plus', label: '$2,500+' },
] as const

export const MARQUEE_ITEMS = [
  'Forged Fairway',
  'Golf Clubs',
  'Firearms',
  'Custom Items',
  'Precision Engraving',
  'Boise, Idaho',
  'Handcrafted',
  'Every Mark Intentional',
] as const
