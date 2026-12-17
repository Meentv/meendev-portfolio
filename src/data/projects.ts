export type Project = {
  slug: string;
  title: string;
  kind: 'Lead build' | 'Build';
  summary: string;
  problem: string;
  approach: string;
  built: string[];
  tech: string[];
  live?: string;
  repo?: string;
  image: string | null;
  detail?: string;
  availability?: string;
};

/**
 * Everything here comes from the live sites and public repositories of these
 * projects. No feature, client or metric is claimed that the work does not show.
 */
export const projects: Project[] = [
  {
    slug: '90-fall-chess',
    title: '90 Fall Chess',
    kind: 'Lead build',
    summary:
      'A story driven chess encounter about a man who lost ninety games in a row, then came back.',
    problem:
      'A chess app usually starts and ends at the board. This one starts with a story: a forgotten player loses ninety games in a row, disappears to study every defeat, then returns. The site had to carry that story and still hand you a board you can play on.',
    approach:
      'One page, one flow. The story unfolds in pages you tap through, then the game takes over with Stockfish 19 as the opponent. The board, the narrative and the controls stay on a single surface so nothing pulls you out of the read.',
    built: [
      'A tap through story that sets up the encounter',
      'A playable board with a Stockfish 19 opponent',
      'A phone layout that keeps the board usable',
    ],
    tech: ['Vite', 'Stockfish 19', 'CSS'],
    live: 'https://90fall-chess.vercel.app/',
    image: '/projects/90-fall-chess.jpg',
    detail: '/projects/chess-detail.jpg',
  },
  {
    slug: 'meen-cosmos',
    title: 'MEEN COSMOS',
    kind: 'Lead build',
    summary: 'An exploration of space and the solar system, built to be moved through.',
    problem:
      'Space is easy to photograph and hard to explore. The idea was a solar system you can move through instead of a page of images.',
    approach:
      'The planets and their motion live in the browser, so the view responds while you use it rather than playing back a recording.',
    built: ['A solar system you can move through', 'Planets held in motion'],
    tech: ['Browser 3D'],
    image: null,
    availability: 'A public link is not available yet.',
  },
  {
    slug: 'veyora-properties',
    title: 'Veyora Properties',
    kind: 'Lead build',
    summary:
      'An international property platform: eight residences across six countries, presented like a private collection.',
    problem:
      'Property sites tend to bury the thing people came for, the home, under filters and agent copy. Veyora leads with the residence and keeps the path to an enquiry short.',
    approach:
      'Every listing carries its own page, gallery and enquiry. The catalogue can be searched by city or browsed by type, and each enquiry opens a ready written WhatsApp message with the property already named, so nobody has to repeat themselves.',
    built: [
      'Search by city, area or property name',
      'A catalogue split by property type',
      'Listing pages with galleries and viewing requests',
      'Saved properties and side by side comparison',
      'Light and dark presentation',
    ],
    tech: ['React', 'Vite', 'CSS'],
    live: 'https://veyora-properties.vercel.app/',
    image: '/projects/veyora.jpg',
    detail: '/projects/veyora-detail.jpg',
  },
  {
    slug: 'ledgerpilot-ai',
    title: 'LedgerPilot AI',
    kind: 'Build',
    summary: 'Financial operations for small teams, with matching that can explain itself.',
    problem:
      'Payments arrive without the reference that would let you close them against an invoice. Tools either guess on your behalf or leave you matching by hand.',
    approach:
      'Rules do the matching, not a model. Every payment is scored against open invoices on reference, amount and payer, and the score is shown with the reasons behind it. AI is kept to reading receipts into draft fields and wording the explanation. Nothing is applied until a person confirms it.',
    built: [
      'Invoice states worked out from real payments and due dates',
      'Receipt upload that drafts fields for review',
      'Scored matching with visible reasons',
      'Partial payments and outstanding balances',
      'Customer balances in one profile',
      'An audit log of every decision',
    ],
    tech: ['Next.js', 'AI receipt extraction', 'Audit logging'],
    live: 'https://ledgerpilot.momle.xyz/',
    image: '/projects/ledgerpilot.jpg',
    detail: '/projects/ledgerpilot-detail.jpg',
  },
  {
    slug: 'meentrack',
    title: 'MeenTrack',
    kind: 'Build',
    summary:
      'Journey sharing and check-ins for people who want to be accountable to someone they trust.',
    problem:
      'Safety apps promise more than a browser can deliver. Background location on the web needs an open tab, and an alert that cannot confirm delivery is worse than no alert at all.',
    approach:
      'Built around consent and honest states. Contacts see nothing until they accept and are granted permission. Check-in windows escalate after a grace period, SOS needs a press and hold, and delivery is reported per recipient. Where the platform cannot do something, the interface says so instead of implying it can.',
    built: [
      'Live journeys with browser GPS',
      'Scheduled check-ins from 15 minutes to 24 hours',
      'An SOS workflow with press and hold activation',
      'Contact permissions that can be revoked instantly',
      'Data export and workspace deletion',
      'Location history pruned after 30 days',
    ],
    tech: ['Vite', 'Supabase', 'PostgreSQL'],
    live: 'https://meentrack-omega.vercel.app/',
    image: '/projects/meentrack.jpg',
    detail: '/projects/meentrack-detail.jpg',
  },
  {
    slug: 'natural-remedies',
    title: 'Natural Remedies',
    kind: 'Build',
    summary: 'A herbal products storefront where the enquiry is the checkout.',
    problem:
      'A small producer needs a shop that works on a phone, with no payment gateway and no stock system behind it. The order is a conversation, so the site had to start that conversation properly.',
    approach:
      'A single page catalogue where each product carries its own WhatsApp message, so an enquiry arrives already naming the item and the price. The form does the same, then hands over to the app the customer already uses.',
    built: [
      'A product catalogue with categories',
      'A filter for browsing by type',
      'Enquiry links that name the product',
      'A contact form that opens WhatsApp',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://nature-s-herbal-remedies.vercel.app/',
    repo: 'https://github.com/Meentv/Nature-s-Herbal-Remedies',
    image: '/projects/natures-herbal.jpg',
    detail: '/projects/natures-herbal-detail.jpg',
  },
  {
    slug: 'hikmahhub',
    title: 'HikmahHub',
    kind: 'Build',
    summary: 'A campus marketplace and study hub for Al-Hikmah University.',
    problem:
      'Campus commerce runs on group chats. Vendors post, students scroll, and by the next day nothing is searchable.',
    approach:
      'Two surfaces in one product: a marketplace with vendors and services, and a study hub with learning resources and CBT practice, both behind a single account so a student does not manage two identities.',
    built: [
      'A marketplace for campus vendors and services',
      'A study hub with resources and CBT practice',
      'Accounts and vendor profiles',
    ],
    tech: ['JavaScript', 'Supabase'],
    live: 'https://hikmahhub.com.ng/',
    image: '/projects/hikmahhub.jpg',
    detail: '/projects/hikmahhub-detail.jpg',
  },
  {
    slug: 'meza',
    title: 'Meza',
    kind: 'Build',
    summary: 'A short catalogue of tech and everyday goods, built as an honest storefront.',
    problem:
      'Demo storefronts usually fake the hard parts: invented reviews, countdown timers, and a checkout that pretends to take money.',
    approach:
      'A deliberately short catalogue with real specs, clear availability and prices, and a checkout that states it is a simulation. One product is filmed in 3D from studio photography so the detail is visible before you buy.',
    built: [
      'A catalogue by category with filtering',
      'Product pages with full specifications',
      'A cart that survives a refresh',
      'A checkout that says it is a simulation',
      'A 3D product view',
    ],
    tech: ['React', 'Vite', 'CSS'],
    live: 'https://meza-curated-tech-everyday-goods.vercel.app/',
    image: '/projects/meza.jpg',
    detail: '/projects/meza-detail.jpg',
  },
  {
    slug: 'morrow-coffee',
    title: 'Morrow Coffee Co.',
    kind: 'Build',
    summary: 'A coffee shop and kitchen with a menu, an order flow and a private chef booking.',
    problem:
      'A cafe site has to do three jobs at once: show the room, sell the coffee, and take a booking without a phone call.',
    approach:
      'The menu is filterable and the cart persists, so an order survives a refresh or a walk to the kitchen. Coffee sells by bag size and grind, and the private chef booking runs through the same flow as everything else.',
    built: [
      'A filterable menu across coffee, kitchen and bakery',
      'A persistent cart and order flow',
      'Coffee sold by bag size and grind',
      'A private chef booking flow',
      'Product views in 3D',
    ],
    tech: ['React', 'Vite', 'TypeScript'],
    live: 'https://morrow-coffee-co-rosy.vercel.app',
    image: '/projects/morrow.jpg',
    detail: '/projects/morrow-detail.jpg',
  },
  {
    slug: 'al-hikmah-prep',
    title: 'Al-Hikmah Prep',
    kind: 'Build',
    summary: 'A private study workspace for 200 level courses, with practice, mocks and progress.',
    problem:
      'Past questions live in PDFs and group chats. There is no way to find out which topics you actually fail until the exam tells you.',
    approach:
      'Three question banks behind a dashboard that tracks coverage, accuracy and streak. Practice and timed mocks draw from the same bank, and the workspace stays private to the student using it.',
    built: [
      'Three course banks with 300 questions',
      'Practice mode and timed mock exams',
      'Flashcards and a notebook',
      'Coverage, accuracy and streak tracking',
      'Exam reminders',
    ],
    tech: ['JavaScript', 'Three.js', 'Local-first workspace'],
    live: 'https://al-hikmahprep.vercel.app/',
    image: '/projects/al-hikmah-prep.jpg',
    detail: '/projects/al-hikmah-detail.jpg',
  },
];

export const leadProjects = projects.filter((project) => project.kind === 'Lead build');
export const otherProjects = projects.filter((project) => project.kind === 'Build');

export const contact = {
  email: 'alameenahmed588@gmail.com',
  whatsapp: 'https://wa.me/2349132798151',
  whatsappLabel: '0913 279 8181',
  github: 'https://github.com/Meentv',
  linkedin: 'https://www.linkedin.com/in/alameen-ahmed-53b402429/',
};
