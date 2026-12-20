export const site = {
  name: 'MEENDEV',
  owner: 'Alameen Ahmed',
  role: 'Full-Stack Developer | Frontend Development | Problem Solver',
  tagline: 'Develop. Design. Deploy.',
  location: 'Ilorin, Kwara State, Nigeria',
  email: 'alameenahmed588@gmail.com',
  phoneDisplay: '+234 913 279 8151',
  whatsapp: 'https://wa.me/2349132798151',
  github: 'https://github.com/Meentv',
  linkedin: 'https://www.linkedin.com/in/alameen-ahmed-53b402429/',
} as const;

const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export const cvs = [
  {
    label: 'Frontend Developer CV',
    detail: 'PDF',
    href: '/cvs/Alameen-Ahmed-Frontend-CV.pdf',
    type: 'application/pdf',
  },
  {
    label: 'Frontend Developer CV',
    detail: 'DOCX, editable',
    href: '/cvs/Alameen-Ahmed-Frontend-CV.docx',
    type: DOCX,
  },
  {
    label: 'Full-Stack Developer CV',
    detail: 'PDF',
    href: '/cvs/Alameen-Ahmed-Full-Stack-CV.pdf',
    type: 'application/pdf',
  },
  {
    label: 'Full-Stack Developer CV',
    detail: 'DOCX, editable',
    href: '/cvs/Alameen-Ahmed-Full-Stack-CV.docx',
    type: DOCX,
  },
] as const;

export type Project = {
  slug: string;
  name: string;
  purpose: string;
  status: 'Live' | 'Development preview';
  summary: string;
  contribution: string;
  tech: string[];
  live: string;
  shots: {
    desktop: string;
    mobile: string;
    detail?: { src: string; label: string }[];
  };
  caseStudy: {
    problem: string;
    users: string;
    solution: string;
    role: string[];
    architecture: string;
    decisions: string[];
    challenges: string;
    limits: string;
  };
};

export const projects: Project[] = [
  {
    slug: 'meen-cosmos',
    name: 'MEEN Cosmos',
    purpose: 'Interactive astronomy atlas and 3D Solar System',
    contribution:
      'Built the multi-route React application and the lazy-loaded 3D Solar System, then kept a written path for visitors without WebGL.',
    status: 'Live',
    summary:
      'An independent expedition atlas of the universe. Written atlas routes, mission records and quizzes sit beside a real-time 3D Solar System that loads only when a visitor asks for it.',
    tech: ['React', 'Vite', 'React Router', 'Three.js', 'React Three Fiber', 'Drei'],
    live: 'https://cosmos-explorer-seven.vercel.app/',
    shots: {
      desktop: '/images/projects/meen-cosmos/home-desktop.webp',
      mobile: '/images/projects/meen-cosmos/home-mobile.webp',
      detail: [{ src: '/images/projects/meen-cosmos/detail-1.webp', label: 'Planets and moons index' }],
    },
    caseStudy: {
      problem:
        'Astronomy on the web usually arrives as either a long wall of text or a heavy 3D toy that assumes a fast device. A visitor who wants to read about a moon and a visitor who wants to spin the Solar System were being served by two different products.',
      users:
        'Curious readers on a phone, students following a topic in order, and visitors who came to explore the 3D Solar System directly.',
      solution:
        'One atlas: written routes for planets, moons, missions and quizzes, with a real-time 3D Solar System that loads only when the visitor asks for it.',
      role: [
        'Built the multi-route application with React, Vite and React Router.',
        'Implemented the 3D Solar System with Three.js, React Three Fiber and Drei, including planet selection and orbital simulation controls.',
        'Added search, learning content, quizzes and sourced astronomy records.',
        'Kept a written path through the atlas for visitors without WebGL.',
      ],
      architecture:
        'React and Vite, with React Router holding the atlas routes. The 3D scene is its own lazy-loaded route built with Three.js, React Three Fiber and Drei, so it never blocks a text route. Astronomy records are curated data files, and live NASA data is reached through a serverless proxy.',
      decisions: [
        'Lazy load the 3D explorer so the written routes paint first.',
        'Keep a written path for devices without WebGL instead of blocking them.',
        'Route live NASA calls through a serverless proxy rather than exposing a key in the client.',
      ],
      challenges:
        'A real-time scene competes with reading for the first paint. The 3D explorer is lazy loaded so text routes stay fast, and a no-WebGL fallback keeps the same content reachable when a device cannot render the scene.',
      limits:
        'Live NASA data is routed through a serverless proxy. Atlas records are curated content, not a live scientific feed.',
    },
  },
  {
    slug: '90-fall-chess',
    name: '90 Fall Chess',
    purpose: 'Story-driven single-player chess, installable as an app',
    contribution:
      'Implemented game state and legal moves, ran Stockfish in a Web Worker and made the app installable for offline play.',
    status: 'Live',
    summary:
      'A single-player chess experience with a story thread, a real engine opponent and game review. Games persist in the browser and the app installs for offline play.',
    tech: ['React', 'chess.js', 'Stockfish 19 WebAssembly', 'Web Workers', 'PWA'],
    live: 'https://90fall-chess.vercel.app/',
    shots: {
      desktop: '/images/projects/90-fall-chess/home-desktop.webp',
      mobile: '/images/projects/90-fall-chess/home-mobile.webp',
      detail: [{ src: '/images/projects/90-fall-chess/detail-1.webp', label: 'Game setup and board' }],
    },
    caseStudy: {
      problem:
        'Most chess sites assume a strong player and a live human opponent. A casual player who wants to learn at their own pace, often on a phone and often offline, has nowhere obvious to go.',
      users:
        'Casual and improving players who want a single-player game with context around it, usually on a phone.',
      solution:
        'A story-driven single-player chess game with a real engine opponent, saved games and PGN review, installable so it works offline.',
      role: [
        'Implemented legal move handling and game state with chess.js.',
        'Wired Stockfish 19 WebAssembly through a worker so the engine never freezes the interface.',
        'Added saved in-browser games, PGN review and export.',
        'Set up installable PWA support with offline play after installation.',
      ],
      architecture:
        'A React front end with chess.js holding legal moves and game state. Stockfish 19 WebAssembly runs inside a Web Worker, games are saved in browser storage, and a service worker caches the app shell for offline play.',
      decisions: [
        'Run the engine in a worker so the board stays responsive while it calculates.',
        'Persist games locally instead of adding accounts and a backend.',
        'Ship as a PWA so the game is installable and playable without a connection.',
      ],
      challenges:
        'The engine is the heaviest part of the app. Running it inside a worker keeps the board responsive while it calculates, and caching the shell makes the installed app usable without a connection.',
      limits: 'Single player only. There is no multiplayer, account system or backend.',
    },
  },
  {
    slug: 'veyora-properties',
    name: 'Veyora Properties',
    purpose: 'Property discovery platform for browsing and comparison',
    contribution:
      'Built the browsing interface, search and filters, plus comparison and recently viewed state that follows a visitor across routes.',
    status: 'Live',
    summary:
      'A responsive property discovery experience with search, filters, detail pages, favourites, side-by-side comparison and recently viewed listings.',
    tech: ['React', 'React Router', 'Vite', 'CSS'],
    live: 'https://veyora-properties.vercel.app/',
    shots: {
      desktop: '/images/projects/veyora-properties/home-desktop.webp',
      mobile: '/images/projects/veyora-properties/home-mobile.webp',
      detail: [{ src: '/images/projects/veyora-properties/detail-1.webp', label: 'Property search and filters' }],
    },
    caseStudy: {
      problem:
        'Comparing homes usually means many tabs and a lot of memory. Visitors lose the listing they were weighing up the moment they navigate away from it.',
      users: 'Home seekers shortlisting properties across phone and desktop.',
      solution:
        'A discovery experience with search, filters, detail pages, favourites, side-by-side comparison and recently viewed listings.',
      role: [
        'Built the interface with React, React Router, Vite and custom CSS.',
        'Implemented search and filters across the listing set.',
        'Added property detail pages, favourites, side-by-side comparison and recently viewed listings.',
        'Organised the code into reusable components, pages, context state and utility modules.',
      ],
      architecture:
        'React with React Router and Vite, styled with custom CSS. The code is split into reusable components, page components, a context layer for shared state and utility modules.',
      decisions: [
        'Carry comparison and recently viewed state in a context layer so it survives route changes without a backend.',
        'Keep listing content as curated sample data so the browsing flow can be reviewed without an API.',
      ],
      challenges:
        'Comparison and recently viewed both need state that outlives a single page. A small context layer carries that state across routes without a backend.',
      limits: 'Listing content is curated sample data. It is not live verified inventory.',
    },
  },
  {
    slug: 'cruz-gadgets',
    name: 'Cruz Gadgets',
    purpose: 'Gadget catalogue with a browser-based admin interface',
    contribution:
      'Built the storefront, the WhatsApp order flow and a browser-based admin interface for managing catalogue items.',
    status: 'Live',
    summary:
      'A customer-facing gadget catalogue with search, category filters, product detail and WhatsApp order requests, plus an admin interface for managing catalogue items.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Web Storage'],
    live: 'https://cruz-gadgets.vercel.app/',
    shots: {
      desktop: '/images/projects/cruz-gadgets/home-desktop.webp',
      mobile: '/images/projects/cruz-gadgets/home-mobile.webp',
      detail: [{ src: '/images/projects/cruz-gadgets/detail-1.webp', label: 'Product catalogue' }],
    },
    caseStudy: {
      problem:
        'A small gadget seller needed a catalogue that answers the usual questions (price, stock, variants) and hands the buyer to WhatsApp, without paying for a commerce platform.',
      users: 'Shoppers browsing gadgets on a phone, and the seller keeping the catalogue current.',
      solution:
        'A customer-facing catalogue with search and category filters, product detail and WhatsApp order requests, plus an admin interface for adding and editing items.',
      role: [
        'Built the storefront: search, category filters, product detail and stock state.',
        'Added WhatsApp order requests from a product.',
        'Built a browser-based admin interface for adding and editing catalogue items.',
      ],
      architecture:
        'A static front end in JavaScript, HTML and CSS. Catalogue data is kept in browser storage, which keeps hosting free but limits who sees what.',
      decisions: [
        'Use WhatsApp for orders instead of building payments and checkout.',
        'Keep the catalogue editable in the browser so the seller can update items without a CMS.',
      ],
      challenges:
        'Keeping the whole thing static means the catalogue has to live somewhere. It is stored in the browser, which keeps the site free to host but limits who sees what.',
      limits:
        'Frontend only. Catalogue data is saved in the current browser and does not sync between devices. The admin route has no login or secure authentication, so this is not a production-secure admin system or a payment-enabled store.',
    },
  },
  {
    slug: 'al-hikmah-prep',
    name: 'Al-Hikmah Prep',
    purpose: 'University revision and learning workspace',
    contribution:
      'Built the revision workspace end to end: question banks, practice and mock exams, bookmarks and locally stored study progress.',
    status: 'Live',
    summary:
      'A revision workspace for university students: course resources, question banks, practice and mock exams, bookmarks, notes, flashcards and study progress.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Web Storage'],
    live: 'https://al-hikmahprep.vercel.app/',
    shots: {
      desktop: '/images/projects/al-hikmah-prep/home-desktop.webp',
      mobile: '/images/projects/al-hikmah-prep/home-mobile.webp',
      detail: [{ src: '/images/projects/al-hikmah-prep/detail-1.webp', label: 'Mock examinations' }],
    },
    caseStudy: {
      problem:
        'Revision material for university courses is scattered across PDFs and group chats. Students need one place to practise and to see what they have already covered.',
      users: 'University students revising for course tests and mock examinations.',
      solution:
        'A revision workspace with course resources, question banks, practice and mock exams, bookmarks, notes, flashcards and study progress.',
      role: [
        'Built the workspace without requiring an account or a backend.',
        'Implemented question banks, practice and mock exams.',
        'Added bookmarks, notes, flashcards and study progress.',
        'Organised course resources across Arabic, entrepreneurship and other revision topics.',
      ],
      architecture:
        'A static JavaScript, HTML and CSS front end. Study progress, notes and bookmarks are persisted in browser storage, with no account system or server.',
      decisions: [
        'Persist progress locally so a student keeps notes and history without signing up.',
        'Separate practice from mock examinations so a student can drill a topic or sit a full paper.',
      ],
      challenges:
        'Progress has to survive a closed tab without a server. Everything is persisted locally, so a student keeps their notes and history on the device they study on.',
      limits:
        'No account or cloud sync. Progress stays in the browser. This is an independent project, not an official university product.',
    },
  },
  {
    slug: 'morrow-coffee',
    name: 'Morrow Coffee Co.',
    purpose: 'Coffee storefront rebuild with full ordering journeys',
    contribution:
      'Rebuilt the storefront in React 19 with menu, shop, cart and checkout journeys, covered by automated tests.',
    status: 'Development preview',
    summary:
      'A React 19 storefront rebuild covering menu, shop, product detail, cart, checkout, journal, private chef and contact journeys. Form delivery is still mocked while credentials are pending.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    live: 'https://morrow-coffee-co-rosy.vercel.app/',
    shots: {
      desktop: '/images/projects/morrow-coffee/home-desktop.webp',
      mobile: '/images/projects/morrow-coffee/home-mobile.webp',
      detail: [{ src: '/images/projects/morrow-coffee/detail-1.webp', label: 'Menu and ordering' }],
    },
    caseStudy: {
      problem:
        'A coffee brand needed a storefront that could carry more than a menu: retail bags, a journal, a private chef enquiry path and a contact journey, all in one coherent system.',
      users:
        'Coffee shop customers ordering drinks and retail bags, and visitors enquiring about a private chef booking.',
      solution:
        'A React 19 rebuild covering the menu, shop, product detail, cart, checkout, journal, private chef and contact journeys in one system.',
      role: [
        'Rebuilt the front end with React 19, TypeScript, Vite and Tailwind CSS.',
        'Implemented the menu, shop, product detail, cart and checkout journeys.',
        'Added journal, private chef and contact pages.',
        'Covered the flows with automated tests and an end-to-end check.',
      ],
      architecture:
        'React 19, TypeScript, Vite and Tailwind CSS, with one typed state layer shared by the cart and checkout, and automated tests around the ordering flows.',
      decisions: [
        'Share one typed cart state between cart and checkout so totals cannot drift.',
        'Mock form delivery until credentials exist, and label the build a development preview rather than a live shop.',
      ],
      challenges:
        'Ordering flows break quietly when state is spread across pages. Cart and checkout share one typed state layer so a change in the cart is reflected immediately in totals and order summary.',
      limits:
        'Form submissions use a mock service until credentials are supplied, and the repository states deployment is not complete. This is presented as a development preview, not a live shop.',
    },
  },
];

export const additionalWork = [
  {
    name: "Nature's Herbal Remedies",
    detail: 'Responsive product landing page with a WhatsApp enquiry flow. No checkout, payment or inventory management.',
    live: 'https://nature-s-herbal-remedies.vercel.app/',
  },
];

export const capabilities = [
  {
    title: 'Frontend engineering',
    icon: 'layout-grid',
    note: 'Used in projects',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'React',
      'React Router',
      'HTML5 and CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive layout',
    ],
  },
  {
    title: 'Backend and data',
    icon: 'database',
    note: 'Currently deepening',
    items: [
      'Supabase fundamentals',
      'PostgreSQL fundamentals',
      'Authentication concepts',
      'REST API integration',
      'Serverless proxy concepts',
    ],
  },
  {
    title: 'Interactive web',
    icon: 'compass',
    note: 'Used in projects',
    items: [
      'Three.js',
      'React Three Fiber',
      'Drei',
      'WebGL fundamentals',
      'Progressive Web Apps',
      'Web Storage',
    ],
  },
  {
    title: 'Testing and tools',
    icon: 'terminal',
    note: 'Used in projects',
    items: ['Git and GitHub', 'Vite', 'Vercel', 'Playwright', 'Node test runner', 'Browser debugging'],
  },
];

export const experience = [
  {
    title: 'Independent Developer and Project Contributor',
    meta: 'Client and independent product work',
    points: [
      'Lead and contribute frontend and UI/UX work on product engagements, turning requirements into clear interface flows and features.',
      'Work alongside other developers on delivery, including the Mac Dee food ordering product and the Cruz Gadgets commerce scope.',
      'Built Al-Hikmah Prep as a university-focused revision workspace, presented as an independent project rather than paid client work.',
    ],
  },
  {
    title: 'Campus Ambassador Lead',
    meta: 'MEEN Technologies Group',
    points: [
      'Support technology awareness and student engagement around technology initiatives and opportunities on campus.',
    ],
  },
];
