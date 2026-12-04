export type SocialIconName =
  | "Github"
  | "Instagram"
  | "Linkedin"
  | "Behance"
  | "Dribbble"
  | "User";

export type ProjectType = "Real Project" | "Exploration" | "UI/UX Design";
export type FilterCategory = "All" | "Real Project" | "Exploration";
export type ServiceIconName = "Code" | "Search" | "Layout" | "Palette";

export interface NavItem {
  label: string;
  count?: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconName;
  external?: boolean;
}

export interface ProjectLocation {
  country: "Japan";
  /** Short place label shown next to the flag, e.g. "Matsudo, Japan". */
  label: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  subtitle: string;
  type: ProjectType;
  categories: string[];
  description: string;
  service: string;
  timeline: string;
  role: string;
  year: string;
  url?: string;
  /** Set when the project was built for a client outside Indonesia. */
  location?: ProjectLocation;
  status: string;
  tools: string[];
  previewImage: string;
  imageAlt: string;
  overview: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  keywords: string[];
  featuredKeywords: string[];
  icon: ServiceIconName;
  image: string;
  imageAlt: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  tools: string[];
  image: string;
  imageAlt: string;
}

export interface WorkFilter {
  label: FilterCategory;
  count: string;
}

export const siteMetadata = {
  title: "Riswan Ramadhan | Software Engineer & Digital Product Builder",
  description:
    "Portfolio of Riswan Ramadhan, a software engineer, web developer, UI/UX designer, and founder of DekatLokal based in Makassar, Indonesia.",
  keywords: [
    "Riswan Ramadhan",
    "Software Engineer",
    "Digital Product Builder",
    "Web Developer",
    "UI UX Designer",
    "DekatLokal",
    "Makassar",
  ],
  url: "https://dekatlokal.com",
};

export const profile = {
  name: "Riswan Ramadhan",
  firstName: "RISWAN",
  lastName: "RAMADHAN",
  role: "Software Engineer",
  professionalTitle: "Software Engineer & Digital Product Builder",
  secondaryRole: "Web Developer, UI/UX Designer, Founder of DekatLokal",
  location: "Makassar, Indonesia",
  description:
    "I build fast, clean, and business-focused digital products, from websites, dashboards, admin systems, and SEO-ready platforms to UI/UX prototypes for real users and growing organizations.",
  availability: "Available for New Project",
  primaryCta: "Let’s collaborate",
  contactCta: "Contact Me",
  email: "riswan@dekatlokal.com",
  emailHref: "mailto:riswan@dekatlokal.com",
  avatar: "/images/avatarhero-color.webp",
  avatarAlt: "Portrait of Riswan Ramadhan",
  heroAvatarBlackWhite: "/images/avatarhero-blackwhite.webp",
  heroAvatarColor: "/images/avatarhero-color.webp",
  heroAvatarAlt: "Riswan Ramadhan standing with folded arms",
  cv: {
    label: "Curriculum Vitae (CV)",
    pdfHref: "/images/Curriculum%20Vitae_Riswan%20Ramadhan.pdf",
    downloadName: "Curriculum Vitae - Riswan Ramadhan.pdf",
    driveHref:
      "https://drive.google.com/file/d/1cWmq3kgOVHFr4uCVHLI4-VoqHymdIHxH/view?usp=sharing",
    previewPages: [
      "/images/cv/riswan-ramadhan-cv-page-1.webp",
      "/images/cv/riswan-ramadhan-cv-page-2.webp",
    ],
  },
};

export const navItems: NavItem[] = [
  { label: "Work", count: "24", href: "/work" },
  { label: "Service", count: "4", href: "/service" },
  { label: "Experience", count: "4", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Dribbble",
    href: "https://dribbble.com/riswanramadhan",
    icon: "Dribbble",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/riswannramadhan/",
    icon: "Instagram",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://id.linkedin.com/in/riswan-ramadhan-821781257",
    icon: "Linkedin",
    external: true,
  },
  {
    label: "Behance",
    href: "https://www.behance.net/riswanramadhan",
    icon: "Behance",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/riswanramadhan",
    icon: "Github",
    external: true,
  },
];

export const contactLinks: SocialLink[] = [
  { label: profile.name, href: "/", icon: "User" },
  ...socialLinks,
];

export const workFilters: WorkFilter[] = [
  { label: "All", count: "24" },
  { label: "Real Project", count: "21" },
  { label: "Exploration", count: "3" },
];

export const projects: PortfolioProject[] = [
  {
    slug: "dekatlokal",
    title: "DekatLokal",
    subtitle: "Digital Checkup & Website Platform for UMKM",
    type: "Real Project",
    categories: ["Platform", "UMKM Digitalization", "Founder Project"],
    description:
      "A digital platform that helps UMKM understand their digital readiness, receive recommendations, and build a more professional online presence through website and assistance.",
    service: "Web Development, Product Strategy, SEO",
    timeline: "1 Month Initial Build · Ongoing Iteration",
    role: "Founder, Product Builder, Web Developer",
    year: "2026",
    url: "https://dekatlokal.com",
    status: "Live",
    tools: ["Next.js", "React", "Cloudflare", "Neon", "SEO"],
    previewImage: "/images/projects/dekatlokal-work.webp",
    imageAlt: "DekatLokal digital checkup and website platform preview",
    overview:
      "DekatLokal is a platform I founded to help local UMKM start digitalization with a more structured approach. The platform provides Digital Checkup, readiness mapping, recommendations, and website support for businesses that are ready to grow online.",
    challenge:
      "Many UMKM want to go digital, but they do not always know whether they need a website, better branding, Google presence, or operational preparation first.",
    solution:
      "I built a platform that guides UMKM through a simple Digital Checkup flow, presents their digital readiness, and connects them with the right next step such as assistance, website creation, or digital improvement.",
    result:
      "The website is live, SEO-ready, indexed by Google, and continues to be improved as DekatLokal grows with UMKM partners and internal team collaboration.",
  },
  {
    slug: "al-muttaqin-cultural-center",
    title: "Al Muttaqin Cultural Center",
    subtitle: "Trilingual Mosque Website & Installable Jamaah App (PWA)",
    type: "Real Project",
    categories: ["Website", "PWA", "Mosque Digitalization"],
    description:
      "The official website and installable Jamaah App for Masjid Al Muttaqin in Matsudo, Chiba, serving the congregation in Japanese, English, and Indonesian with prayer times, the Qur'an, events, lectures, programs, and dual-currency infaq.",
    service: "Web Development, PWA, Product Design",
    timeline: "Oct 2026 · Ongoing Maintenance",
    role: "Software Engineer at Dompet Dhuafa Japan",
    year: "2026",
    url: "https://almuttaqin.dekatlokal.com/en",
    location: { country: "Japan", label: "Matsudo, Japan" },
    status: "Live",
    tools: ["Next.js", "React", "TypeScript", "Supabase", "PWA"],
    previewImage: "/images/projects/almuttaqin-work.webp",
    imageAlt: "Al Muttaqin Cultural Center website and Jamaah App preview",
    overview:
      "Al Muttaqin Cultural Center is a mosque and Islamic cultural center in Matsudo, Chiba, under Dompet Dhuafa Japan. During the BAKTI NUSA Global Experience Program I took on its digitalization and built the public website together with an installable Jamaah App for the congregation.",
    challenge:
      "The congregation speaks Indonesian, English, and Japanese, and needed one reliable place for prayer times, Friday schedules, events, lectures, and guidance for newcomers to Japan. Donations also arrive in two currencies, which made incoming transfers hard to match to donors.",
    solution:
      "I built the site and app end to end with Next.js and Supabase. The Jamaah App installs as a PWA and includes prayer times with a live countdown, the Qur'an with translation, qibla, agenda, and infaq. Donations run in JPY through Japan Post Bank and in IDR through QRIS, using unique amounts and donor confirmation so each transfer can be matched.",
    result:
      "The website and Jamaah App are live in three languages, and their content is managed by the mosque board from its own portal. I worked directly with the mosque director from requirements to deployment and remain responsible for maintaining the system over the following year.",
  },
  {
    slug: "vidaliday",
    title: "Vidaliday",
    subtitle: "Apartment Rental Website for Vida View & Delft CPI, Makassar",
    type: "Real Project",
    categories: ["Website", "Property Rental", "SEO"],
    description:
      "The rental website for VIDALIDAY, which offers daily, weekly, and monthly stays in 92 units across the Vida View and Delft CPI apartments in Makassar, with unit search, weekly promos, detailed unit pages, and bookings sent straight to WhatsApp.",
    service: "Web Development, UI Implementation, SEO",
    timeline: "Oct 2026 · Ongoing Iteration",
    role: "Web Developer",
    year: "2026",
    url: "https://vidaliday.com",
    status: "Live",
    tools: ["Next.js", "React", "Supabase", "Tailwind CSS", "SEO"],
    previewImage: "/images/projects/vidaliday-work.webp",
    imageAlt: "Vidaliday apartment rental website preview",
    overview:
      "VIDALIDAY is an apartment rental brand run by PT Perdana Mega Trans, with units in two Makassar apartment complexes: Vida View in Panakkukang and Delft CPI at Center Point of Indonesia. I built its website so guests can browse units, compare prices, and book a stay without creating an account.",
    challenge:
      "More than 90 units spread over two buildings each have their own tower, floor, view, facilities, and nightly, weekly, and monthly price. Guests had no easy way to compare them, and the admin team answered the same questions about prices, check-in rules, and locations one chat at a time.",
    solution:
      "I built a unit catalog with filters for apartment, room type, and nightly budget, and a detail page for every unit with photos, a video tour, room facilities, house rules, a map with nearby places, building facilities, and similar units. Guests choose their dates and number of guests, see an estimated total, and send the booking to the admin on WhatsApp in one tap. Each apartment and room type also has its own page with structured data so it can be found on Google.",
    result:
      "The site is live at vidaliday.com with 92 units, weekly promos, and more than 100 pages in its sitemap. Unit data is stored in Supabase and managed from a private admin panel, so the team can update units and prices without touching code.",
  },
  {
    slug: "growmates",
    title: "Growmates",
    subtitle: "Volunteer & Donation Platform for Children-Focused Programs",
    type: "Real Project",
    categories: ["Web App", "Volunteer Platform", "Donation"],
    description:
      "A dynamic platform that connects volunteers and donors with children-focused programs through event registration, donation flow, and admin management.",
    service: "Web Development, UI Implementation, Dashboard System",
    timeline: "1 Month",
    role: "Web Developer",
    year: "2026",
    url: "https://growmates.dekatlokal.com/",
    status: "Live",
    tools: ["Next.js", "React", "Supabase", "SEO"],
    previewImage: "/images/projects/growmates-work.webp",
    imageAlt: "Growmates volunteer and donation platform preview",
    overview:
      "Growmates is a dynamic platform for volunteer activities and donations. It helps users discover programs, register as volunteers, donate, and follow activities through a more organized digital flow.",
    challenge:
      "Volunteer and donation programs need a system that is easy for public users while still manageable for organizers behind the scenes.",
    solution:
      "I developed a dynamic website with user registration, donation features, admin panel, content management, and SEO-ready public pages to support volunteer operations.",
    result:
      "The platform is live, searchable on Google, and supports event operations through a more structured digital experience for volunteers, donors, and admins.",
  },
  {
    slug: "al-muttaqin-board-portal",
    title: "Al Muttaqin Board Portal",
    subtitle: "Internal Finance & Operations Portal for the Mosque Board",
    type: "Real Project",
    categories: ["Internal System", "Finance", "Role-Based Access"],
    description:
      "A private web app for the Al Muttaqin mosque board with seven role-based accounts, covering the cash book, donations, budgets, expense approvals, congregation data, TPA attendance, room booking, inventory, and automated letters.",
    service: "Web App Development, Internal Tool, System Design",
    timeline: "Oct 2026 · Ongoing Maintenance",
    role: "Software Engineer at Dompet Dhuafa Japan",
    year: "2026",
    location: { country: "Japan", label: "Matsudo, Japan" },
    status: "Internal System",
    tools: ["Next.js", "React", "TypeScript", "Supabase"],
    previewImage: "/images/projects/almuttaqin-internal-work.webp",
    imageAlt: "Al Muttaqin internal board portal dashboard preview",
    overview:
      "The Board Portal is the second system I built for Al Muttaqin Cultural Center: a separate internal app where the mosque board runs finance and daily operations. The screens shown here come from the app's demo mode, so every figure and name is sample data.",
    challenge:
      "The board manages money in yen and rupiah, and every expense needs the director's approval. Donations, budgets, congregation records, children's classes, room bookings, and official letters were handled separately, which made monthly reporting and accountability slow.",
    solution:
      "I designed a role-based portal with seven account types. It includes a dual-currency cash book, expense requests that only the director can approve, donation matching against incoming transfers, budgets, recurring bills, congregation data, TPA attendance, room booking, inventory, and automated letters. The same portal publishes the public site's announcements, Friday schedule, and agenda, so nothing is typed twice.",
    result:
      "The portal is deployed for the board, with access rules enforced in the database for each role. It works in Indonesian, English, and Japanese on phones, tablets, and laptops, and I continue to maintain it alongside the public website.",
  },
  {
    slug: "sukmajahe-consignment",
    title: "Sukmajahe Consignment System",
    subtitle: "Outlet & Consignment Management for a Sarabba Drink Brand",
    type: "Real Project",
    categories: ["Internal System", "Consignment", "Mobile-First"],
    description:
      "A mobile-first web app for Sukmajahe Sarabba Makassar that shows which products sit in which outlet, how long they have been there, what has sold, and which credit payments are still open.",
    service: "Web App Development, System Design, Database Design",
    timeline: "Aug 2026",
    role: "Fullstack Developer at DekatLokal",
    year: "2026",
    url: "https://konsinyasi-sukmajahe.vercel.app",
    status: "Live",
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    previewImage: "/images/projects/sukmajahe-work.webp",
    imageAlt: "Sukmajahe consignment and outlet management system preview",
    overview:
      "Sukmajahe Sarabba Makassar sells sarabba, the traditional ginger drink of Makassar, by placing stock on consignment in shops, cafés, and other outlets. Through DekatLokal I built the internal app the owner uses to run that consignment business from a phone.",
    challenge:
      "Consignments were tracked by hand in Excel. The owner had to remember which products were left at which outlet, how many units remained, how long they had been on the shelf, and whether a credit sale had been paid, and those answers were spread across files and paper receipts.",
    solution:
      "I designed the app around one rule from the brief: as little input as possible, as much information as possible. Recording a consignment takes five steps (outlet, products, quantities, cash or credit, save), and each one gets a number such as SKJ-202611-0042. Outlet and consignment pages show sold, returned, and remaining stock with age badges, and credit can be paid in parts until it is settled. The app also creates a flyer for each outlet that can be shared on WhatsApp, exports CSV and Excel reports, and keeps an audit log for every user. The business rules live in the database as 15 SQL functions and 15 row-level security policies, checked by 22 pgTAP tests alongside Vitest and Playwright suites.",
    result:
      "The app is live and replaces the spreadsheet with one view of every outlet, its stock age, and its open payments. The screens shown here come from a local demo build with sample outlets and transactions, not the client's real data.",
  },
  {
    slug: "eyfa-natural-oil-pos",
    title: "EYFA Natural Oil POS",
    subtitle: "POS, Inventory & HPP System for a Candlenut Hair Oil Brand",
    type: "Real Project",
    categories: ["POS System", "Inventory", "Internal System"],
    description:
      "A mobile-first cashier and inventory system for EYFA Natural Oil in Makassar, with barcode scanning, thermal receipts, an audited stock ledger, cost of goods (HPP) tracking, and daily profit reports.",
    service: "Web App Development, POS Workflow, Database Design",
    timeline: "Aug 2026",
    role: "Fullstack Developer at DekatLokal",
    year: "2026",
    url: "https://sistem-kasireyfanaturaloil.vercel.app",
    status: "Live",
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    previewImage: "/images/projects/eyfapos-work.webp",
    imageAlt: "EYFA Natural Oil POS and inventory system preview",
    overview:
      "EYFA Natural Oil makes candlenut oil (minyak kemiri) hair care in Makassar, sold in Murni, Bakar, and Hitam variants. Through DekatLokal I built the system its team uses to sell, manage stock, and see profit every day.",
    challenge:
      "Sales were written by hand, stock updates were easy to forget, and the cost of goods for each product was not visible, so the owner could not see revenue or profit without adding everything up manually. Much of the daily input was also repetitive.",
    solution:
      "I built a mobile-first POS where staff tap product cards or scan a barcode or QR code, take cash, transfer, or QRIS, and print a 58 mm or 80 mm thermal receipt with the change. Each checkout runs as one database transaction that locks stock, blocks double submission, and saves the price and HPP at the moment of sale. Stock-in, stock-out with a required reason, and every sale are written to an audit ledger that shows the quantity before and after, who made the change, and when. Reports cover revenue, HPP, gross profit, and margin for any date range, with an automatic summary and CSV and PDF export. Owner, admin, and cashier roles are enforced in the database.",
    result:
      "The system is live, and its dashboard shows today's revenue, gross profit, low stock, and best sellers in real time. Past reports keep their original HPP even after prices change, and the logic is covered by 12 Vitest cases and 47 pgTAP assertions. The screens shown here come from a local demo build with sample sales, not EYFA's real records.",
  },
  {
    slug: "khalifah-clothing-pos",
    title: "Khalifah Clothing POS",
    subtitle: "Retail & Wholesale POS with Variant Stock for a Menswear Store",
    type: "Real Project",
    categories: ["POS System", "Inventory", "Retail & Wholesale"],
    description:
      "A cashier and inventory system for Khalifah Clothing that handles retail and wholesale prices, stock for every size and colour, barcode checkout, receipts, customers, expenses, and profit reports in one place.",
    service: "Web App Development, POS Workflow, Database Design",
    timeline: "Aug 2026",
    role: "Fullstack Developer",
    year: "2026",
    url: "https://sistem-kasir-khalifah.vercel.app",
    status: "Live",
    tools: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    previewImage: "/images/projects/khalifahpos-work.webp",
    imageAlt: "Khalifah Clothing POS and inventory system preview",
    overview:
      "Khalifah Clothing is a Muslim menswear store in Bone, South Sulawesi, selling koko shirts, jubah, sirwal trousers, jeans, hoodies, and jackets to both retail and wholesale customers. Alongside its catalog website, I built the POS its cashiers use behind the counter.",
    challenge:
      "Clothing is harder to sell than a simple catalog: one product comes in many sizes and colours, each with its own stock, and wholesale buyers pay a different price from retail customers. Without a system, stock counts drifted away from the shelves, prices were applied inconsistently, totals took time to work out, and profit and expenses lived in separate spreadsheets.",
    solution:
      "I built the POS around variants. Every size and colour has its own SKU, barcode, rack location, and minimum stock, and the cashier adds items by scanning, searching, or using keyboard shortcuts. The wholesale price applies automatically once a line reaches the variant's wholesale quantity, and payment can be cash with change, transfer, or QRIS, ending in a 58 or 80 mm receipt or a PDF. Each sale line records the cost and profit at that moment and the stock before and after, and voiding a sale returns the stock. Stock-in, stock-out, and adjustments are kept as documents, while customers, suppliers, and expenses feed the profit reports, which export to Excel and PDF. Admins and cashiers sign in with their own accounts, and their actions are kept in an audit trail.",
    result:
      "The system is live with a PostgreSQL database, and Vitest suites cover its pricing, money, stock, permission, and session rules. The screens shown here come from a local demo build with sample products, sales, and customers, not the store's real records.",
  },
  {
    slug: "markisa-bintang-jaya",
    title: "Markisa Bintang Jaya",
    subtitle: "Sales, Stock & Cash Book System for a Passion Fruit Syrup Business",
    type: "Real Project",
    categories: ["Internal System", "Bookkeeping", "Mobile-First"],
    description:
      "An internal web app for Markisa Bintang Jaya, a passion fruit syrup business, that records sales, expenses, stock, and consignments from a phone and turns them into profit and stock reports.",
    service: "Web App Development, Database Design, Reporting",
    timeline: "Aug 2026",
    role: "Fullstack Developer, with Andi Roihan",
    year: "2026",
    url: "https://bintang-jaya-catat.vercel.app",
    status: "Live",
    tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    previewImage: "/images/projects/markisa-work.webp",
    imageAlt: "Markisa Bintang Jaya sales and stock bookkeeping system preview",
    overview:
      "Markisa Bintang Jaya produces and sells passion fruit (markisa) syrup in several bottle sizes. I built its bookkeeping system together with Andi Roihan through DekatLokal, so the owner can record the business from a phone and know exactly where the money and stock stand.",
    challenge:
      "Sales, income, expenses, and stock were recorded in books and loose notes. Some transactions were written down and others were missed, so there was no single place that could answer how much the business earned this month, what it spent, or how many bottles were left.",
    solution:
      "The system is built for fast input: recording a sale takes less than 30 seconds on a phone and calculates cost of goods and profit automatically. Stock is kept as a ledger with a stock card per product and a guard against negative stock, consignments track the reseller's commission, and credit sales stay open until they are paid. My part included the consignment receivables with due dates, the sales trend chart, the Excel and PDF business reports, and safe permanent deletion for products. The rules run in the database through 11 migrations and 21 SQL functions.",
    result:
      "The app is live and gives the owner a dashboard of today's sales, profit, cash, and stock, with monthly reports that export to Excel, CSV, and PDF. The screens shown here come from a local demo build with sample transactions, not the business's real figures.",
  },
  {
    slug: "this-invoice",
    title: "This Invoice",
    subtitle: "Offline-First Invoice App for Freelancers and Small Businesses",
    type: "Real Project",
    categories: ["Web App", "PWA", "Invoicing"],
    description:
      "An invoice app that needs no account: create quotes and invoices, preview the real PDF in five templates, record partial payments, and set reminders, with everything stored on the device and available offline.",
    service: "Product Design, Web App Development, PWA",
    timeline: "Sep 2026",
    role: "Product Builder at DekatLokal",
    year: "2026",
    url: "https://web-invoice-three.vercel.app",
    status: "Live",
    tools: ["Next.js", "TypeScript", "IndexedDB", "PWA", "Tailwind CSS"],
    previewImage: "/images/projects/thisinvoice-work.webp",
    imageAlt: "This Invoice offline-first invoice app preview",
    overview:
      "This Invoice (tagline: \"Invoice rapi. Usaha jalan.\") is an invoicing app for freelancers and small businesses in Indonesia. All data stays in the browser, so it opens instantly, keeps working offline, and asks for no sign-up.",
    challenge:
      "Many small businesses still write invoices in Word or Excel. Numbers get repeated or skipped, totals are recalculated by hand, and it is hard to see which invoices are paid, partly paid, or overdue. Most invoicing tools also ask for an account and a subscription before the first invoice.",
    solution:
      "I built a Next.js PWA that stores everything in IndexedDB. Drafts save automatically, invoice numbers are assigned in one transaction so they never repeat, and amounts are calculated with decimal arithmetic instead of floating point. Users pick one of 5 templates and 6 accent colours and see the exact PDF before downloading it. The app supports 8 currencies, a payment ledger for partial payments, quote-to-invoice conversion, recurring invoices, local reminders with calendar export, CSV and JSON backup, and both Indonesian and English.",
    result:
      "The app is live, can be installed on a phone, and keeps working without a connection. About 4,200 lines of TypeScript are covered by 17 Vitest and 4 Playwright tests, and invoice data never leaves the user's device. The screens use sample businesses and customers.",
  },
  {
    slug: "sa3-homecare",
    title: "SA3 Home Care",
    subtitle: "Home Care Website with Patient Needs Assessment & Admin Portal",
    type: "Real Project",
    categories: ["Website", "Healthcare", "Admin Portal"],
    description:
      "A website for SA3 Home Care in Bandung where families explore home nursing services, fill in a structured needs assessment for the patient, and continue to WhatsApp, while the team reviews and follows up each assessment in an admin portal.",
    service: "Web Development, UX Flow, Admin Dashboard",
    timeline: "Sep 2026",
    role: "Web Developer at DekatLokal",
    year: "2026",
    url: "https://homecare-three-tau.vercel.app",
    status: "Client Prototype",
    tools: ["HTML", "CSS", "JavaScript", "IndexedDB"],
    previewImage: "/images/projects/sa3homecare-work.webp",
    imageAlt: "SA3 Home Care website and admin portal preview",
    overview:
      "SA3 Home Care has provided home nursing and caregiving in Bandung since 2016, from elderly care to recovery support after a hospital stay. Through DekatLokal I built its new website together with an admin portal for the service team.",
    challenge:
      "The old contact form only asked for a name and a message, so the admin had to ask every family the same questions again on WhatsApp: the patient's condition, mobility, care needs, schedule, and address. Requests were hard to prioritise, and follow-ups were easy to lose.",
    solution:
      "I designed a guided needs assessment that collects the patient's condition, care needs, and preferred service in short steps, with consent before anything is saved. Each submission opens WhatsApp with a ready-made summary, so the family never types it twice. In the admin portal the team sees new and pending assessments on a dashboard, filters the list, adds follow-up notes, and updates the status of every request, with an activity log behind each change. The public site presents 13 services, the team's story, articles, and contact details.",
    result:
      "The current version is a working client prototype deployed on Vercel. It stores data in the browser with IndexedDB, so the client could test the full flow before a server backend is added. The admin screens shown here use fictional patient records.",
  },
  {
    slug: "kira-kira-michi-loyalty-card",
    title: "Kira Kira Michi Loyalty Card",
    subtitle: "Digital Stamp Card & Reward System for a Merchandise Brand",
    type: "Real Project",
    categories: ["Loyalty App", "Mobile-First", "Admin Dashboard"],
    description:
      "A mobile-first digital loyalty card for Kira Kira Michi. Customers scan, join, and request stamps, admins review each request, and rewards unlock as the cards fill up.",
    service: "Web App Development, Realtime System, Admin Dashboard",
    timeline: "Project Based",
    role: "Fullstack Developer",
    year: "2026",
    url: "https://www.kirakiraloyaltycard.web.id",
    status: "Live",
    tools: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    previewImage: "/images/projects/kirakiraloyalty-work.webp",
    imageAlt: "Kira Kira Michi digital loyalty card app preview",
    overview:
      "Kira Kira Michi is a custom merchandise business in Makassar. I built its loyalty program as a mobile-first web app that covers the whole flow: scan, join, request a stamp, admin review, and reward.",
    challenge:
      "Paper stamp cards are easy to lose and hard to verify. The business needed customers to collect stamps from their own phones while staff stay in control of every approval, with no stamp counted twice or changed without a trace.",
    solution:
      "Customers register with an email OTP and receive seven loyalty cards with six stamps each. They request stamps per card, and a stamp only lands after an admin approves it, with realtime updates on both sides. Admins get a request inbox, customer directory, program editor, QR join code, and audit ledger. Stamp history is immutable, approvals run in one locked database transaction, and row-level security protects every business table.",
    result:
      "The app is live and gives Kira Kira Michi a loyalty flow that customers can follow from their phone and staff can verify request by request. The screens shown here come from a local demo build with sample customers, not real member data.",
  },
  {
    slug: "khalifah-clothing-store",
    title: "Khalifah Clothing",
    subtitle: "WhatsApp-First Catalog Website for a Menswear Store in Bone",
    type: "Real Project",
    categories: ["Catalog Website", "Retail", "Local SEO"],
    description:
      "A company profile and catalog website for Khalifah Clothing, a menswear store in Bone, South Sulawesi, where retail and wholesale buyers browse 12 categories and send a ready-made WhatsApp message about the exact product they want.",
    service: "Web Development, Information Architecture, Local SEO",
    timeline: "Aug 2026",
    role: "Web Developer",
    year: "2026",
    url: "https://web-khalifastore.vercel.app",
    status: "Live Prototype",
    tools: ["HTML", "CSS", "JavaScript", "SEO"],
    previewImage: "/images/projects/khalifahstore-work.webp",
    imageAlt: "Khalifah Clothing catalog website preview",
    overview:
      "Khalifah Clothing is a menswear store on Jl. M.T. Haryono in Bone, South Sulawesi, selling everything from batik shirts, koko, and jubah to jeans, chinos, hoodies, and jackets for retail and wholesale customers. I built its first official website as the link between Instagram, Google Maps, WhatsApp, and the store itself.",
    challenge:
      "Customers found the store on Instagram and then asked the same questions in chat: which models are available, which sizes and colours, the wholesale price, and where the store is. Without a website the store had no single place to show its range, and it did not appear in local search.",
    solution:
      "I built a fast static site with 37 pages: home, shop by style, a full catalog, 12 category pages, product pages, wholesale, lookbook, and contact with a map. Every product, category, and wholesale button opens WhatsApp with a message that already names the item, so the staff know exactly what the customer means. Each page has its own metadata and structured data, plus a sitemap for local SEO. There is no checkout or database, so the store has nothing to maintain.",
    result:
      "The site is live as a ready-to-launch version. The editorial and product visuals in this version are AI-generated concept images made for the prototype and will be replaced with the store's own photos, while the store details, contact, and location are real. The same store also uses the Khalifah Clothing POS shown in this portfolio.",
  },
  {
    slug: "bhekti-art",
    title: "Bhekti Art",
    subtitle: "Dynamic Catalog Website for Craft, Art, and Unique Products",
    type: "Real Project",
    categories: ["Catalog Website", "Admin Panel", "Laravel"],
    description:
      "A dynamic product catalog website for Bhekti Art, featuring handmade art products, product details, testimonials, and admin-managed content.",
    service: "Fullstack Web Development, Admin Panel, SEO",
    timeline: "Project Based",
    role: "Fullstack Developer",
    year: "2025",
    url: "https://bhekti.art",
    status: "Live",
    tools: ["Laravel", "Laravel Filament", "MySQL", "SEO"],
    previewImage: "/images/projects/bhektiart-work.webp",
    imageAlt: "Bhekti Art dynamic catalog website preview",
    overview:
      "Bhekti Art is a dynamic catalog website for handmade craft and art products. The website showcases products, categories, testimonials, contact information, and business identity in a more professional digital format.",
    challenge:
      "The brand needed a website that could present many products clearly while allowing content to be managed without editing code manually.",
    solution:
      "I built the website using Laravel and Laravel Filament, creating a dynamic admin panel for managing catalog content, product data, testimonials, and website information.",
    result:
      "The website is live, SEO-ready, indexed by Google, and gives Bhekti Art a more professional product showcase with admin-managed content.",
  },
  {
    slug: "raya-law-firm",
    title: "Raya Law Firm",
    subtitle: "Multipage Company Profile Website for a Professional Law Firm",
    type: "Real Project",
    categories: ["Company Profile", "Multipage Website", "Legal Service"],
    description:
      "A professional multipage company profile website for Raya Law Firm, designed to present legal services, firm credibility, and consultation CTA clearly.",
    service: "Web Development, Company Profile, SEO",
    timeline: "1 Month",
    role: "Web Developer",
    year: "2026",
    url: "https://www.rayalawfirm.com/",
    status: "Live",
    tools: ["Next.js", "React", "SEO"],
    previewImage: "/images/projects/rayalawfirm-work.webp",
    imageAlt: "Raya Law Firm multipage company profile website preview",
    overview:
      "Raya Law Firm is a multipage company profile website built to present the firm’s legal services, professional positioning, credibility, and consultation flow.",
    challenge:
      "A law firm website needs to feel credible, structured, and easy to navigate while explaining multiple legal services without overwhelming visitors.",
    solution:
      "I built a multipage website using Next.js and React, with structured pages, service sections, clear CTA, responsive layout, and SEO-ready page setup.",
    result:
      "The website is live, indexed by Google, and provides a professional digital presence for Raya Law Firm with clear information architecture.",
  },
  {
    slug: "rumah-bumn-attendance-system",
    title: "Rumah BUMN Makassar Attendance System",
    subtitle: "Internal Attendance System for Internship Operations",
    type: "Real Project",
    categories: ["Internal System", "Dashboard", "Attendance App"],
    description:
      "A dynamic internal attendance system for Rumah BUMN Makassar interns, supporting check-in, check-out, profile management, role-based access, and attendance monitoring.",
    service: "Web App Development, Dashboard System, Internal Tool",
    timeline: "2 Months",
    role: "Web Developer",
    year: "2026",
    status: "Internal System",
    tools: ["Next.js", "React", "Supabase"],
    previewImage: "/images/projects/attendance-work.webp",
    imageAlt: "Rumah BUMN Makassar attendance system dashboard preview",
    overview:
      "This attendance system was built for Rumah BUMN Makassar to support daily internship attendance operations for around 40 users with check-in and check-out flow.",
    challenge:
      "Manual attendance tracking can be inefficient when many interns need to submit daily attendance, manage profiles, and be monitored by different roles.",
    solution:
      "I built a dynamic role-based web system with check-in, check-out, profile editing, CRUD features, attendance data management, and dashboard views using Next.js, React, and Supabase.",
    result:
      "The system supports daily internal attendance operations with better structure, faster data access, and a more scalable workflow for monitoring intern activity. The screens shown here come from a local demo build with sample interns, not real attendance data.",
  },
  {
    slug: "offline-pos-cashier-system",
    title: "Offline-Ready POS Cashier System",
    subtitle: "Realtime Cashier & Kitchen Order System for Food Event Operations",
    type: "Real Project",
    categories: ["POS System", "Realtime App", "Offline-Ready"],
    description:
      "A cashier and kitchen order system for food event operations, supporting order input, QRIS/cash payment, realtime kitchen status, sales recap, and offline synchronization.",
    service: "Web App Development, Realtime System, POS Workflow",
    timeline: "1 Week",
    role: "Web Developer",
    year: "2026",
    status: "Private / Event System",
    tools: ["Next.js", "React", "Supabase"],
    previewImage: "/images/projects/possystem-work.webp",
    imageAlt: "Offline-ready POS cashier and kitchen order system preview",
    overview:
      "This POS system was built to support warung makan operations during an event, connecting cashier input with kitchen workflow and sales reporting.",
    challenge:
      "During events, food orders need to move quickly from cashier to kitchen while still recording payment method, order status, sales recap, and offline-safe data.",
    solution:
      "I built a web-based POS system with cashier order input, QRIS/cash payment options, realtime kitchen order status, sales summary, menu performance, filters, and local-first synchronization when the internet connection is unstable.",
    result:
      "The system helps orders move from cashier to kitchen more clearly, keeps sales data organized, and can continue working offline before syncing back to the database when the connection returns.",
  },
  {
    slug: "bonroll",
    title: "Bonroll",
    subtitle: "Landing Page for a Premium Chicken Floss Roll Bread Brand",
    type: "Real Project",
    categories: ["Landing Page", "UMKM", "Food & Beverage"],
    description:
      "A one-page website for Bonroll, a halal roti abon roll made with house-recipe chicken floss, showing its variants, ordering steps, pickup points, sales channels, and reseller program in one link.",
    service: "Web Development, Landing Page, SEO",
    timeline: "Mar 2026",
    role: "Web Developer",
    year: "2026",
    url: "https://web-bonroll.vercel.app",
    status: "Live",
    tools: ["HTML", "CSS", "JavaScript", "SEO"],
    previewImage: "/images/projects/bonroll-work.webp",
    imageAlt: "Bonroll roti abon roll landing page preview",
    overview:
      "Bonroll is a halal-certified roti abon roll from Tangerang, baked fresh every day in two flavours and two pack sizes. It is sold directly in Karawaci and East Jakarta, in Family Mart stores across Jabodetabek, and through GrabFood, GoFood, and Shopee. I built its website as the one link that explains the product and every way to buy it.",
    challenge:
      "Bonroll sells through many channels at once, so customers kept asking where to buy, how far ahead to order, and which variant to choose. The brand also wanted to recruit resellers and consignment partners without repeating the same explanation in every chat.",
    solution:
      "I built a lightweight single page that follows the buying journey: a hero with the halal and no-preservatives promise, the two variants and pack sizes, what makes Bonroll different, storage and serving tips, a simple ordering guide with the one-day lead time, pickup locations, sales channels, customer reviews, and a partnership section for resellers and distributors. Every call to action goes straight to WhatsApp or Shopee.",
    result:
      "The website is live and gives Bonroll one link for its Instagram bio, delivery apps, and reseller conversations, with a mobile layout built for customers who arrive from their phones.",
  },
  {
    slug: "bakpia-malino",
    title: "Bakpia Malino",
    subtitle: "Landing Page for a Traditional Snack Brand from Gowa",
    type: "Real Project",
    categories: ["Landing Page", "UMKM", "Food & Beverage"],
    description:
      "A landing page for Bakpia Malino, a halal-certified traditional snack by PT Dapoer Noyutri Malino, presenting its flavor variants, production process, product gallery, and ordering contact.",
    service: "Web Development, Landing Page, SEO",
    timeline: "Project Based",
    role: "Web Developer at DekatLokal",
    year: "2026",
    url: "https://bakpiamalino.dekatlokal.com",
    status: "Live",
    tools: ["HTML", "CSS", "JavaScript", "SEO"],
    previewImage: "/images/projects/bakpiamalino-work.webp",
    imageAlt: "Bakpia Malino landing page preview",
    overview:
      "Bakpia Malino is a traditional snack from Malino, Gowa, produced by PT Dapoer Noyutri Malino. Through DekatLokal I built a landing page that introduces the brand, its flavors, and the way to order.",
    challenge:
      "The brand needed one page that explains what Bakpia Malino is, shows every variant with its price, and leads visitors straight to an order, without asking a small business to maintain a complex system.",
    solution:
      "I built a lightweight one-page site with a clear story order: hero, brand introduction, flavor variants, production process, photo gallery, and contact. Every section points to a WhatsApp order button, and the page ships with basic SEO, a sitemap, and a mobile layout.",
    result:
      "The website is live under DekatLokal and gives Bakpia Malino a professional home online where customers and resellers can see the products and reach the business directly.",
  },
  {
    slug: "gingerfit-plus",
    title: "Gingerfit+",
    subtitle: "Product Landing Page for an Organic Gingershot Brand",
    type: "Real Project",
    categories: ["Landing Page", "UMKM", "Health Drink"],
    description:
      "A product landing page for Gingerfit+, an organic ginger-based gingershot from Gowa, covering its variants, business legality, testimonials, gallery, location, and FAQ.",
    service: "Web Development, Landing Page, SEO",
    timeline: "Project Based",
    role: "Web Developer at DekatLokal",
    year: "2026",
    url: "https://gingerfitplus.dekatlokal.com",
    status: "Live",
    tools: ["Next.js", "React", "Tailwind CSS", "SEO"],
    previewImage: "/images/projects/gingerfit-work.webp",
    imageAlt: "Gingerfit+ product landing page preview",
    overview:
      "Gingerfit+ is an organic gingershot made in Gowa, with variants that combine ginger with honey, turmeric, lemon, carrot, and pineapple. Through DekatLokal I built a landing page that helps customers recognize each variant and order through the brand's official contact.",
    challenge:
      "A health drink needs trust before a first purchase. Visitors want to know what is in each variant, whether the business is legally registered, what other customers say, and where to buy it.",
    solution:
      "I built the page with Next.js and Tailwind CSS around those questions: product story, business legality, variant catalog, testimonials, gallery, store location, and FAQ, with a WhatsApp order button available throughout and SEO-ready metadata.",
    result:
      "The website is live under DekatLokal and gives Gingerfit+ a single link that answers the common questions before a customer starts a chat.",
  },
  {
    slug: "synergy-unhas",
    title: "Synergy Unhas",
    subtitle: "Program Landing Page for a Renewable Energy Leadership Initiative",
    type: "Real Project",
    categories: ["Landing Page", "Sociopreneur", "Energy & Education"],
    description:
      "A landing page for SYNERGY by SRE Universitas Hasanuddin, a program that prepares young leaders for the renewable energy sector through conceptual learning and hands-on experience.",
    service: "Web Development, Landing Page, SEO",
    timeline: "Project Based",
    role: "Web Developer at DekatLokal",
    year: "2026",
    url: "https://synergy-unhas.dekatlokal.com",
    status: "Live",
    tools: ["HTML", "Tailwind CSS", "JavaScript", "SEO"],
    previewImage: "/images/projects/synergy-work.webp",
    imageAlt: "Synergy Unhas program landing page preview",
    overview:
      "SYNERGY is a youth development program from SRE Universitas Hasanuddin in Makassar that prepares future leaders in renewable energy. Through DekatLokal I built its landing page as the central source of information about the program.",
    challenge:
      "The program needed to explain its direction, show the impact of earlier SRE Unhas projects, and invite students to join, in a form that works for both prospective participants and partners.",
    solution:
      "I built a one-page site with a strong hero, sector statistics, the program pillars, a map of previous project locations, FAQ, and a clear call to register, using Tailwind CSS with scroll animations and an audited SEO setup.",
    result:
      "The website is live under DekatLokal and serves as the program's main reference for its goals, activities, and ways to get involved.",
  },
  {
    slug: "poni",
    title: "Poni",
    subtitle: "Dynamic Island App for MacBook, Built Natively in Swift",
    type: "Exploration",
    categories: ["macOS App", "Swift", "Personal Product"],
    description:
      "A native macOS app that turns the MacBook notch into a Dynamic Island, with Live Activities for music, timers, and charging, a panel of everyday tools, and Face ID for Macs that never had it.",
    service: "macOS App Development, Product Design, Spec-Driven Development",
    timeline: "Nov 2026 · v0.5.6",
    role: "Product Designer & Developer",
    year: "2026",
    status: "Personal Build",
    tools: ["Swift", "SwiftUI", "AppKit", "Xcode", "macOS"],
    previewImage: "/images/projects/poni-work.webp",
    imageAlt: "Poni Dynamic Island app for macOS preview",
    overview:
      "Poni is a macOS app I made for my own MacBook Air. It turns the top centre of the screen into a Dynamic Island like the iPhone's: closed, it looks like part of the bezel, and on hover it opens into a panel. On a Mac without a notch, such as my M1 Air, it draws a virtual one at the physical size of the MacBook Air M4 notch.",
    challenge:
      "Similar notch apps are paid and closed source, and some ask for sensitive access such as the clipboard, the camera, or screen recording. I wanted one I could audit, with no telemetry, that still felt like real hardware on a Mac that has no notch. That meant working at the system level instead of in a browser: borderless windows above the menu bar, global mouse tracking, media and battery events, and the camera.",
    solution:
      "I wrote the product spec first (PRD, design rules, architecture, feature specs, and a phased task plan), then built the app in Swift with SwiftUI and AppKit, working with Claude Agent in Xcode phase by phase and testing each phase on my own Mac. The notch is sized in millimetres, so it keeps the same physical size on any display. Live Activities cover Now Playing from any app, timers, charging, and upcoming meetings. The panel holds a file shelf with AirDrop, clipboard history, notes, calendar, shortcuts, and an opt-in Ask tab for Claude. Face ID uses the built-in camera and Apple's Vision framework, with the face template encrypted on the device.",
    result:
      "Poni is at version 0.5.6 and runs on my MacBook every day, starting at login. The codebase is about 15,800 lines of Swift across 21 feature modules, with 118 automated tests. It has no analytics and no accounts, and the two features that use the network, Weather and Ask, stay off until turned on. The images here are mockups drawn from the app's design spec, since Poni is a personal build without a public download.",
  },
  {
    slug: "danantara-indonesia-redesign",
    title: "Danantara Indonesia Redesign",
    subtitle: "Concept Website Redesign for Indonesia's Sovereign Wealth Fund",
    type: "UI/UX Design",
    categories: ["Website Redesign", "UI/UX Design", "Concept"],
    description:
      "A self-initiated concept redesign of the Danantara Indonesia website that explains the new sovereign wealth fund clearly, from its mission and scale to its leadership, partners, and contact.",
    service: "UI/UX Design, Website Redesign, Visual Design",
    timeline: "Self-Initiated Study",
    role: "UI/UX Designer",
    year: "2025",
    status: "Concept Design",
    tools: ["Figma", "UI Design", "Web Redesign"],
    previewImage: "/images/projects/danantara-work.webp",
    imageAlt: "Danantara Indonesia concept website redesign preview",
    overview:
      "Danantara Indonesia (Daya Anagata Nusantara) is the sovereign wealth fund formed in 2025 to manage state investment and state-owned enterprise assets. As a self-initiated UI/UX study I redesigned its website for the public, investors, and partners. It is a concept and not an official Danantara project.",
    challenge:
      "A newly formed national institution draws visitors with very different questions: what Danantara is, why it exists, how large its portfolio is, who leads it, and which partners it works with. The website had to answer them quickly while feeling as credible as a national institution should.",
    solution:
      "I designed a homepage that opens with the line \"Untuk Kemakmuran Indonesia\", a short mission statement, and a highlight figure, followed by strategic partners, an about section with a presidential quote, total investment assets, vision and mission cards, leadership profiles, and a structured footer. The visual language uses the brand's red and white, bold headlines, and generous white space, with a language switch and search in the navigation.",
    result:
      "The redesign is a complete set of desktop sections designed in Figma and presented as a case study. It shows how I turn the public information of a large institution into a clear and trustworthy website.",
  },
  {
    slug: "emr-hospital-uiux",
    title: "EMR Hospital UI/UX",
    subtitle: "Complex Hospital Admin Dashboard and Medical Workflow Prototype",
    type: "UI/UX Design",
    categories: ["Dashboard UI", "Healthcare System", "Prototype"],
    description:
      "A complex EMR hospital interface design covering dashboard, master data, patient flow, nurse and doctor examination, pharmacy, billing, queue, and reports.",
    service: "UI/UX Design, Dashboard System, Prototype",
    timeline: "2 Months",
    role: "UI/UX Designer",
    year: "2025",
    status: "Prototype",
    tools: ["Figma"],
    previewImage: "/images/projects/emrhospital-work.webp",
    imageAlt: "EMR Hospital UI/UX dashboard prototype preview",
    overview:
      "EMR Hospital UI/UX is a full dashboard prototype for hospital operations, covering multiple modules from patient queue and examination to pharmacy, billing, and reporting.",
    challenge:
      "Hospital systems are complex because many roles and workflows are connected, from nurses and doctors to pharmacy and finance.",
    solution:
      "I designed a structured admin interface with clear modules, dashboard layout, master data, patient examination flow, medical records, pharmacy process, billing screens, and reporting pages.",
    result:
      "The prototype demonstrates my ability to design complex admin systems with interconnected workflows, not only simple landing pages.",
  },
];

export const services: Service[] = [
  {
    id: "web-developer",
    number: "01",
    title: "WEB DEVELOPER",
    shortDescription:
      "Building responsive, SEO-ready, and scalable websites using modern frontend and full-stack technologies.",
    fullDescription:
      "I develop landing pages, company profiles, admin dashboards, internal systems, and dynamic platforms using Next.js, React, Laravel, Supabase, MySQL, and modern deployment workflows. My focus is not only making websites look good, but also making them fast, structured, maintainable, and useful for real business operations.",
    keywords: [
      "Next.js",
      "React",
      "Laravel",
      "Supabase",
      "MySQL",
      "Admin Dashboard",
      "Internal System",
      "Company Profile",
      "Deployment",
      "Responsive Website",
    ],
    featuredKeywords: ["Next.js", "Laravel", "Admin Dashboard", "Responsive Website"],
    icon: "Code",
    image: "/images/projects/dekatlokal.png",
    imageAlt: "Temporary web development preview",
  },
  {
    id: "seo-web-performance",
    number: "02",
    title: "SEO & WEB PERFORMANCE",
    shortDescription:
      "Improving website visibility, crawlability, structure, speed, and search readiness.",
    fullDescription:
      "I optimize websites so they are easier to find, index, and understand by search engines. This includes technical SEO, metadata, sitemap, robots.txt, canonical URL, Open Graph image, favicon, structured content, semantic heading, page speed improvement, mobile responsiveness, and Google Search Console readiness.",
    keywords: [
      "Technical SEO",
      "Metadata",
      "Sitemap",
      "Robots.txt",
      "Canonical URL",
      "Open Graph",
      "Structured Content",
      "Google Search Console",
      "Page Speed",
      "Core Web Vitals",
    ],
    featuredKeywords: ["Technical SEO", "Metadata", "Page Speed", "Core Web Vitals"],
    icon: "Search",
    image: "/images/projects/dekatlokal.png",
    imageAlt: "Temporary SEO and web performance preview",
  },
  {
    id: "ui-ux-design",
    number: "03",
    title: "UI/UX DESIGN",
    shortDescription:
      "Designing clean, usable, and conversion-focused interfaces for websites, dashboards, and digital products.",
    fullDescription:
      "I design digital interfaces using Figma, from wireframes and layout exploration to high-fidelity UI and clickable prototypes. My UI/UX work focuses on clarity, hierarchy, user flow, visual consistency, and making complex systems easier to use.",
    keywords: [
      "Figma",
      "Wireframe",
      "Prototype",
      "Dashboard UI",
      "Web Design",
      "Design System",
      "User Flow",
      "Responsive Design",
      "Interface Design",
    ],
    featuredKeywords: ["Figma", "Wireframe", "Prototype", "Design System"],
    icon: "Layout",
    image: "/images/projects/growmates.png",
    imageAlt: "Temporary UI/UX design preview",
  },
  {
    id: "motion-graphic-design",
    number: "04",
    title: "MOTION & GRAPHIC DESIGN",
    shortDescription:
      "Creating visual assets, social media designs, motion content, posters, and brand visuals for digital communication.",
    fullDescription:
      "I create visual content for Instagram feeds, stories, highlights, posters, brand identity, presentation assets, and simple motion graphics. This skill helps me bridge product, marketing, and visual storytelling so a digital product can look consistent across website, social media, and campaign materials.",
    keywords: [
      "Poster Design",
      "Instagram Feed",
      "Instagram Story",
      "Brand Identity",
      "Motion Graphic",
      "Visual Campaign",
      "Social Media Design",
      "Creative Direction",
      "Content Design",
    ],
    featuredKeywords: ["Poster Design", "Brand Identity", "Motion Graphic", "Social Media Design"],
    icon: "Palette",
    image: "/images/projects/chayon.png",
    imageAlt: "Temporary motion and graphic design preview",
  },
];

export const experiences: Experience[] = [
  {
    id: "dekatlokal",
    company: "DekatLokal",
    role: "Founder & Lead Developer",
    period: "Jan 2026 - Now",
    location: "Makassar, Indonesia",
    type: "Founder / Product Builder",
    summary:
      "Founded DekatLokal, a web-based platform that helps Indonesian MSMEs build a credible online presence through professionally structured websites, while giving young developers hands-on experience on real MSME projects.",
    highlights: [
      "Designed and built the platform, recruited volunteers, and delivered free websites to 20+ small businesses, all hosted on Vercel.",
      "Expanded into Digital Checkup, a guided assessment of each business's digital readiness, plus an impact-measurement dashboard.",
      "Collaborates with Rumah BUMN Makassar to guide MSMEs from digital readiness to website development and digital branding.",
      "Involves Gen Z developers in real client work, and now also takes paid projects for business and company websites.",
    ],
    tools: ["Next.js", "React", "Vercel", "Cloudflare", "SEO", "Team Leadership"],
    image: "/images/experience/dekatlokal.webp",
    imageAlt: "DekatLokal platform on desktop and mobile",
  },
  {
    id: "dompet-dhuafa-japan",
    company: "Dompet Dhuafa Japan",
    role: "Software Engineer",
    period: "Oct 2026 - Now",
    location: "Matsudo, Chiba, Japan",
    type: "Internship · BAKTI NUSA Global Experience Program",
    summary:
      "Took on the digitalization of Masjid Al Muttaqin (Al Muttaqin Cultural Center) in Matsudo, Chiba, building two connected systems end to end with Next.js and Supabase, and maintaining them for the following year.",
    highlights: [
      "Built the website and installable Jamaah App (PWA) in Indonesian, English, and Japanese, with prayer times and a live countdown, the Qur'an with translation, events, lectures, programs, and a newcomer guide.",
      "Built a separate internal board portal with 7 role-based accounts for the cash book, donations, budgets, expense approvals, congregation data, TPA attendance, room booking, inventory, and automated letters.",
      "Implemented dual-currency donations: JPY via Japan Post Bank and IDR via QRIS, with unique amounts and donor confirmation so incoming transfers can be matched.",
      "Worked directly with the mosque director on requirements and key decisions, from design to deployment.",
    ],
    tools: ["Next.js", "React", "TypeScript", "Supabase", "PWA"],
    image: "/images/experience/dompet-dhuafa-japan.webp",
    imageAlt: "Al Muttaqin Cultural Center website and Jamaah App",
  },
  {
    id: "perdana-mega-trans",
    company: "PT Perdana Mega Trans",
    role: "Web Developer",
    period: "Oct 2026 - Now",
    location: "Makassar, Indonesia",
    type: "Project-Based · VIDALIDAY",
    summary:
      "Built and maintain the website for VIDALIDAY, the apartment rental brand of PT Perdana Mega Trans, which offers daily, weekly, and monthly stays in 92 units at Vida View and Delft CPI in Makassar.",
    highlights: [
      "Built a catalog for 92 units across two apartment complexes, with filters for apartment, room type, and nightly budget.",
      "Created a page for every unit with photos, a video tour, house rules, a map, building facilities, and similar units, plus a price estimate that sends the booking to the admin on WhatsApp.",
      "Set up SEO for every apartment, room type, and unit page, with structured data and a sitemap of more than 100 pages.",
      "Stored units and prices in Supabase behind a private admin panel, so the team can update listings without touching code.",
    ],
    tools: ["Next.js", "React", "Supabase", "Tailwind CSS", "SEO"],
    image: "/images/experience/perdana-mega-trans.webp",
    imageAlt: "VIDALIDAY apartment rental website on desktop and mobile",
  },
  {
    id: "rumah-bumn-makassar",
    company: "Rumah BUMN Makassar",
    role: "Website Developer, Digital Marketing & Graphic Designer Intern",
    period: "Nov 2025 - Feb 2026",
    location: "Makassar, Indonesia",
    type: "Internship",
    summary:
      "Held three roles in one internship: building MSME websites, leading digital marketing consultations, and designing content for the Rumah BUMN Makassar MSME product account.",
    highlights: [
      "Met the KPI of six MSME websites in three months, including PT Usama, Aroma Bakery, Kira Kira Michi, Kareppe Crunch, and Bio Atama, built with Next.js and deployed on Vercel.",
      "Served as PIC for MSME digital marketing consultations, with a curriculum shaped around each business's product, promotion, and branding needs.",
      "Produced 15+ Reels thumbnails, 10+ educational posts, 12+ promotional contents, four Story templates, and two Highlight covers for @produk.umkm.rb.makassar.",
      "Onboarded the MSMEs into DekatLokal for ongoing mentorship and website optimization, and built an internal attendance system for internship operations.",
    ],
    tools: ["Next.js", "React", "Vercel", "SEO", "Digital Marketing", "Graphic Design"],
    image: "/images/experience/rumah-bumn-makassar.webp",
    imageAlt: "MSME websites built during the Rumah BUMN Makassar internship",
  },
];

export const sectionContent = {
  expertise: {
    statement:
      "I build clear, useful digital products that help businesses grow with confidence.",
  },
  work: {
    backgroundLabel: "PORTFOLIO",
    heading: "/SELECTED WORK",
    viewAll: "View All Work",
  },
  service: {
    heading: "/SERVICE",
  },
  experience: {
    backgroundLabel: "EXPERIENCE",
    heading: "/EXPERIENCE",
    metric: "4 roles across engineering, product, and design",
  },
  contact: {
    heading: "HAVE A PROJECT IN MIND?",
    description:
      "Let’s build a website, dashboard, digital product, or visual system that feels clean, works fast, and supports your business goals.",
  },
};

export const pageContent = {
  work: {
    metadataDescription:
      "Real websites, digital products, AI explorations, and UI/UX work by Riswan Ramadhan.",
    description:
      "Websites, systems, product explorations, and UI/UX work built for real businesses, communities, and practical use.",
  },
  service: {
    metadataDescription:
      "Web development, SEO and web performance, UI/UX design, and visual design services by Riswan Ramadhan.",
    lead: "From business-ready websites and dashboards to thoughtful product interfaces and visual systems.",
    supporting:
      "Each engagement combines clear structure, practical implementation, performance, and a visual direction that supports real goals.",
    processHeading: "A clear working rhythm",
    process: [
      ["01", "Discover", "Understand the business, audience, constraints, and the real problem worth solving."],
      ["02", "Define", "Turn findings into a focused scope, content structure, and product direction."],
      ["03", "Build", "Design and develop a responsive, maintainable, and SEO-ready experience."],
      ["04", "Refine", "Test the details, improve performance, and prepare the product for real use."],
    ] as const,
  },
  experience: {
    metadataDescription:
      "Professional experience of Riswan Ramadhan across product building, web development, UI/UX, and visual design.",
    eyebrow: "Building real products since 2025",
    lead: "Learning through products and systems that serve businesses, teams, communities, and local brands.",
    principlesHeading: "Principles carried forward",
    principles: [
      ["Useful before decorative", "Every interface decision should help people understand, act, or work more effectively."],
      ["Structured to grow", "Maintainable systems and clear content foundations make future iteration easier."],
      ["Close to real needs", "The best direction comes from understanding the actual users, operations, and business context."],
    ] as const,
  },
  contact: {
    metadataDescription:
      "Contact Riswan Ramadhan for websites, dashboards, digital products, UI/UX, SEO, or visual design projects.",
  },
};
