// Single source of truth for business details and page content.
// All facts below come from the original Ravi Enterprises Carrd site unless marked TODO.

export const business = {
  name: 'Ravi Enterprises',
  tagline: 'Sanitary · Hardware · Interior · Pump · Paint',
  locality: 'Mopka',
  city: 'Bilaspur',
  region: 'Chhattisgarh',
  postalCode: '495006',
  country: 'IN',
  streetLines: ['Shop No. 14, Nikhil Tower', 'In front of Gulab Nagar Gate, Seepat Road'],
  streetAddress: 'Shop No. 14, Nikhil Tower, In front of Gulab Nagar Gate, Seepat Road, Mopka',
  phones: [
    { display: '88843 69639', tel: '+918884369639' },
    { display: '98068 03321', tel: '+919806803321' },
  ],
  whatsapp: '918884369639', // wa.me link used on the original site
  email: 'ravibiz2021@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=61566165125503',
  mapsUrl: 'https://maps.app.goo.gl/u5vXe5womjDHvYZd9', // "Google Map Navigate" link from the original site
  // TODO (owner): opening hours are not on the original site. Leave empty until confirmed.
  openingHours: '',
  // TODO (owner): create a Google Form and paste its public link here to show an enquiry form on the Contact page.
  enquiryFormUrl: '',
};

// Domain is injected at build time: SITE_URL=https://your-domain node build.mjs
export const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '');

export const images = {
  logo: { src: 'logo.webp', w: 270, h: 269 },
  bathroom: { src: 'bathroom.webp', w: 668, h: 930 },
  finolexParryware: { src: 'finolex-parryware.webp', w: 900, h: 900 },
  accessories: { src: 'bath-accessories-mirrors.webp', w: 900, h: 900 },
  paints: { src: 'paints-nerolac-birla.webp', w: 900, h: 900 },
  hardware: { src: 'hardware-locks-doors.webp', w: 900, h: 900 },
  services: { src: 'services-plumber-painter-carpenter.webp', w: 1200, h: 698 },
  storefront: { src: 'storefront-night.webp', w: 373, h: 266 },
  show1: { src: 'showroom-basins-1.webp', w: 369, h: 266 },
  show2: { src: 'showroom-basins-2.webp', w: 354, h: 266 },
  show3: { src: 'showroom-wall-displays.webp', w: 355, h: 266 },
  show4: { src: 'showroom-basins-3.webp', w: 372, h: 266 },
  pumps: { src: 'crompton-pumps.webp', w: 191, h: 191 },
  doorLock: { src: 'door-lock.webp', w: 246, h: 191 },
  ledMirror: { src: 'led-mirror.webp', w: 191, h: 191 },
  purifier: { src: 'water-purifier.webp', w: 181, h: 191 },
  plaster: { src: 'plaster-work.webp', w: 202, h: 191 },
};

export const categories = [
  {
    slug: 'sanitaryware-plumbing',
    nav: 'Sanitaryware & Plumbing',
    short: 'Taps, showers, commodes, wash basins, pipes, fittings and water tanks.',
    cardImage: 'finolexParryware',
    cardAlt: 'Finolex plumbing pipes and fittings with a Parryware sanitaryware showroom display',
    title: 'Sanitaryware & Plumbing in Bilaspur | Ravi Enterprises',
    description:
      'Sanitaryware, taps, showers, wash basins, pipes and fittings in Mopka, Bilaspur. Parryware, Hindware, Somex, Finolex and Sintex at Ravi Enterprises.',
    h1: 'Sanitaryware & plumbing supplies in Bilaspur',
    intro:
      'Ravi Enterprises is a multi-brand store on Seepat Road, Mopka, for complete bathroom and plumbing needs. Browse taps, showers, commodes, wash basins, pipes, fittings and water tanks from well-known manufacturers, and ask us to help you choose what suits your bathroom or site.',
    heroImage: 'bathroom',
    heroAlt: 'A finished bathroom with shower area, wall-hung commode and wash basin',
    secondImage: 'finolexParryware',
    secondAlt: 'Finolex pipes and fittings below a Parryware showroom display',
    groups: [
      { title: 'Taps & faucets', items: ['Wall mixer', 'Diverter', 'Short body and long body taps', 'Angle cock', 'Pillar tap', 'Sink cock', 'Swan neck', 'Plastic taps and faucets'] },
      { title: 'Showers', items: ['Circular, rectangular and square showers', 'Rain showers', 'Shower panels', 'Health faucets and jet sprays'] },
      { title: 'Commodes & wash basins', items: ['Indian, Western, wall-hung, one-piece and coloured commodes', 'Cisterns, seat covers and spray guns', 'Designer, table-top, wall-hung and pedestal wash basins', 'Urinals'] },
      { title: 'Pipes, solvents & fittings', items: ['PVC, UPVC, CPVC, SWR, GI and agri pipes', 'Solvents', 'Ball valves', 'Fittings'] },
      { title: 'Water tanks', items: ['5000, 2000, 1000, 750 and 500 litre tanks', 'Overhead and underground tanks', 'Sintex, Mahachakra and Plasto'] },
      { title: 'Kitchen sinks', items: ['Ceramic and marble sinks', 'Handmade sinks', 'Stainless steel sinks', 'Sink cocks and accessories'] },
    ],
    brands: [
      { name: 'Parryware', role: 'Authorized dealer' },
      { name: 'Hindware', role: 'Authorized dealer' },
      { name: 'Somex', role: 'Authorized dealer' },
      { name: 'SN Brothers', role: 'Authorized dealer' },
      { name: 'Finolex Pipes', role: 'Authorized dealer' },
      { name: 'Truflo by Hindware Pipes', role: 'Authorized dealer' },
      { name: 'Sintex', role: 'Authorized dealer' },
      { name: 'Mahachakra', role: 'Authorized dealer' },
      { name: 'Plasto', role: 'Authorized dealer' },
      { name: 'Zoloto', role: 'Authorized dealer' },
    ],
    enquiry: 'sanitaryware and plumbing products',
    related: ['pumps-water', 'bathroom-accessories-mirrors', 'paints-waterproofing'],
  },
  {
    slug: 'pumps-water',
    nav: 'Pumps & Water',
    short: 'Submersible pumps, column pipes, starter panels, water tanks and softeners.',
    cardImage: 'pumps',
    cardContain: true,
    cardAlt: 'Crompton submersible pump and monoblock pump beside a green field',
    title: 'Submersible Pumps & Water Tanks in Bilaspur | Ravi Enterprises',
    description:
      'Submersible pumps, column pipes, water tanks and softeners in Mopka, Bilaspur. Crompton, Havells and Raksha at Ravi Enterprises, Seepat Road.',
    h1: 'Submersible pumps & water solutions in Bilaspur',
    intro:
      'From the bore excavation stage to storage and treatment, Ravi Enterprises stocks the pumps and water products a new building or renovation needs. Speak to the store about what suits your borewell or water system.',
    heroImage: 'pumps',
    heroAlt: 'Crompton submersible pump and monoblock pump beside a green field',
    heroSmall: true,
    groups: [
      { title: 'Bore excavation stage', items: ['Submersible pumps', 'Column pipes', 'Starter panel, cable and related items'] },
      { title: 'Water storage', items: ['5000, 2000, 1000, 750 and 500 litre water tanks', 'Overhead and underground tanks', 'Sintex, Mahachakra and Plasto tanks'] },
      { title: 'Water treatment & saving', items: ['Water softener (Zero B)', 'Water purifiers', 'Rain water harvesting'] },
    ],
    brands: [
      { name: 'Crompton', role: 'Authorized dealer' },
      { name: 'Havells', role: 'Authorized dealer' },
      { name: 'Raksha', role: 'Authorized dealer' },
      { name: 'Zero B (softeners)', role: 'Authorized dealer' },
      { name: 'Sintex', role: 'Authorized dealer' },
      { name: 'Mahachakra', role: 'Authorized dealer' },
      { name: 'Plasto', role: 'Authorized dealer' },
    ],
    enquiry: 'pumps and water products',
    related: ['sanitaryware-plumbing', 'hardware-locks', 'paints-waterproofing'],
  },
  {
    slug: 'paints-waterproofing',
    nav: 'Paints & Waterproofing',
    short: 'Nerolac paints, Birla White putty, primers, waterproofing and paint tools.',
    cardImage: 'paints',
    cardAlt: 'Nerolac paint tins, Birla White putty and colour swatches',
    title: 'Nerolac Paints, Putty & Waterproofing in Bilaspur | Ravi Enterprises',
    description:
      'Nerolac paints, Birla White putty, primer, white cement, waterproofing solutions and paint tools in Mopka, Bilaspur. Visit Ravi Enterprises on Seepat Road.',
    h1: 'Paints, putty & waterproofing in Bilaspur',
    intro:
      'For the plaster and finishing stage, Ravi Enterprises offers a complete range of paints, putty, primer, waterproofing and tools. We are a dealer of Nerolac paints and Birla White, and can help you pick the right products for interior or exterior walls.',
    heroImage: 'paints',
    heroAlt: 'Birla White putty, Nerolac paint tins and wall colour swatches',
    secondImage: 'plaster',
    secondAlt: 'A hand applying plaster to a wall',
    secondSmall: true,
    groups: [
      { title: 'Paints', items: ['Nerolac range of paints', 'Interior and exterior wall paints', 'Paints with 3 to 12 years warranty (as offered by the manufacturer)'] },
      { title: 'Putty & primer', items: ['Birla White putty, regular and waterproof', 'Primer for interior and exterior walls', 'White cement'] },
      { title: 'Waterproofing', items: ['Waterproofing chemicals and solutions'] },
      { title: 'Paint tools', items: ['Sand paper', 'Brushes and rollers', 'Gloves and other paint tools'] },
    ],
    brands: [
      { name: 'Nerolac', role: 'Dealer' },
      { name: 'Birla White', role: 'Dealer' },
    ],
    enquiry: 'paints, putty and waterproofing',
    related: ['hardware-locks', 'sanitaryware-plumbing', 'bathroom-accessories-mirrors'],
  },
  {
    slug: 'hardware-locks',
    nav: 'Hardware & Locks',
    short: 'Door locks, padlocks, aldrops, handles, tools and Sintex PVC doors.',
    cardImage: 'hardware',
    cardAlt: 'Hand tools, padlocks, door handles and a Sintex PVC door',
    title: 'Hardware, Tools & Locks in Bilaspur | Ravi Enterprises',
    description:
      'Door locks, padlocks, aldrops, handles, hand tools and Sintex PVC doors in Mopka, Bilaspur. Godrej, Harrison, Link, Jolly and Citizen at Ravi Enterprises.',
    h1: 'Hardware, tools & locks in Bilaspur',
    intro:
      'Ravi Enterprises carries everyday hardware, handyman tools and security products for homes, offices and shops, alongside Sintex PVC doors. Drop in or message us with what you need.',
    heroImage: 'hardware',
    heroAlt: 'Hand tools, locks, door handles and a PVC door',
    secondImage: 'doorLock',
    secondAlt: 'A door handle with a key in the lock',
    secondSmall: true,
    groups: [
      { title: 'Security', items: ['Interlock and door locks', 'Padlocks', 'Safety locks for home, office and shop'] },
      { title: 'Door hardware', items: ['Aldrop sets', 'Tower bolts', 'Handles', 'Door latch and stopper'] },
      { title: 'Hardware & fasteners', items: ['Nails, screws, nuts and bolts of various sizes', 'Garden pipes in various sizes'] },
      { title: 'Handyman tools', items: ['Wrench and spanner', 'Spirit level', 'Blades, screw drivers and pliers'] },
      { title: 'Doors & nets', items: ['PVC and uPVC doors by Sintex', 'Door nets in PVC, aluminium and steel'] },
    ],
    brands: [
      { name: 'Godrej', role: 'Brand we deal in' },
      { name: 'Harrison', role: 'Brand we deal in' },
      { name: 'Link', role: 'Brand we deal in' },
      { name: 'Jolly', role: 'Brand we deal in' },
      { name: 'Citizen', role: 'Brand we deal in' },
      { name: 'Sintex (PVC doors)', role: 'Authorized dealer' },
    ],
    enquiry: 'hardware, tools and locks',
    related: ['bathroom-accessories-mirrors', 'paints-waterproofing', 'sanitaryware-plumbing'],
  },
  {
    slug: 'bathroom-accessories-mirrors',
    nav: 'Accessories & Mirrors',
    short: 'Bathroom accessories, LED mirrors, mirror cabinets, geysers and curtain rods.',
    cardImage: 'accessories',
    cardAlt: 'Curtain rod, geyser, LED mirror, mirror cabinet and towel rack',
    title: 'Bathroom Accessories, Mirrors & Geysers in Bilaspur | Ravi Enterprises',
    description:
      'Bathroom accessories in steel and PVC, LED mirrors, mirror cabinets, curtain rods and water heaters in Mopka, Bilaspur. Visit Ravi Enterprises on Seepat Road.',
    h1: 'Bathroom accessories, mirrors & geysers in Bilaspur',
    intro:
      'Finish your bathroom and interiors with accessories, mirrors and water heaters from Ravi Enterprises. Ask us about LED mirrors, mirror cabinets, steel and unbreakable PVC accessories and storage water heaters.',
    heroImage: 'accessories',
    heroAlt: 'Curtain rod, storage geyser, LED mirror, mirror cabinet, towel rack and door knobs',
    secondImage: 'ledMirror',
    secondAlt: 'A round LED mirror above a wash basin',
    secondSmall: true,
    groups: [
      { title: 'Bathroom accessories', items: ['Steel and unbreakable PVC accessories', 'Towel and napkin rods', 'Liquid soap dispenser and soap dish', 'Corner shelf and shelf', 'Tumbler holder and set-top-box stand', 'Brush stand'] },
      { title: 'Mirrors', items: ['LED mirrors', 'Mirror cabinets', 'Personalised mirrors'] },
      { title: 'Water heaters', items: ['Geysers and storage water heaters'] },
      { title: 'Curtain fittings', items: ['Curtain rods', 'Brackets and J hooks'] },
    ],
    brands: [{ name: 'Havells (geysers)', role: 'Authorized dealer' }],
    enquiry: 'bathroom accessories, mirrors and geysers',
    related: ['sanitaryware-plumbing', 'hardware-locks', 'paints-waterproofing'],
  },
];

// Construction-stage guide (from "Offerings for various stages of Construction" on the original site)
export const stages = [
  { n: '01', title: 'Bore excavation', items: ['Submersible pumps', 'Column pipes', 'Starter panel, cable etc.'], brands: 'Crompton, Havells, Raksha', link: 'pumps-water' },
  { n: '02', title: 'Plumbing', items: ['Pipes, solvents, ball valves & fittings', 'Water tanks, 500 to 5000 litres', 'Water softener, rain water harvesting'], brands: 'Finolex, Truflo by Hindware, Sintex, Mahachakra, Plasto, Zoloto, Zero B', link: 'sanitaryware-plumbing' },
  { n: '03', title: 'Plaster', items: ['Waterproofing solutions', 'Putty, primer and paint', 'White cement, paint tools etc.'], brands: 'Nerolac, Birla White', link: 'paints-waterproofing' },
  { n: '04', title: 'Bathroom & kitchen', items: ['Commodes, wash basins, taps, showers', 'Geysers, mirrors, accessories', 'Sinks, water purifier, uPVC bathroom doors'], brands: 'Parryware, Hindware, Somex, SN Brothers, Sintex', link: 'bathroom-accessories-mirrors' },
  { n: '05', title: 'Security', items: ['Interlock, door locks, padlocks', 'Aldrops, tower bolts, handles'], brands: 'Godrej, Harrison, Link, Jolly, Citizen', link: 'hardware-locks' },
];

// Brand strip for the home page (names from the original site; plain text, no logos).
export const brandGroups = [
  { label: 'Authorized dealer', note: 'as stated by the store', names: ['Parryware', 'Hindware', 'Somex', 'SN Brothers', 'Finolex', 'Truflo by Hindware', 'Sintex', 'Mahachakra', 'Plasto', 'Zoloto', 'Zero B', 'Crompton', 'Havells', 'Raksha'] },
  { label: 'Dealer', note: 'paints and putty', names: ['Nerolac', 'Birla White'] },
  { label: 'Brands we deal in', note: 'locks and hardware', names: ['Godrej', 'Harrison', 'Link', 'Jolly', 'Citizen'] },
];
