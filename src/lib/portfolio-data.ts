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
  { label: "Work", count: "20", href: "/work" },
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
  { label: "All", count: "20" },
  { label: "Real Project", count: "13" },
  { label: "Exploration", count: "7" },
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
    slug: "ai-powered-career-analysis",
    title: "AI-Powered Career Analysis",
    subtitle: "Bridge Your Career Gap",
    type: "Exploration",
    categories: ["AI Product", "Career Tech", "Prototype"],
    description:
      "An AI-powered tool that analyzes the gap between a resume and a target job description, then creates a personalized learning roadmap.",
    service: "AI Web App, Product Exploration, Frontend Development",
    timeline: "3 Days",
    role: "Solo Builder",
    year: "2026",
    status: "Prototype",
    tools: ["Next.js", "React", "Google Gemini"],
    previewImage: "/images/projects/aicareer-work.webp",
    imageAlt: "AI-powered career analysis product preview",
    overview:
      "AI-Powered Career Analysis was created to help students and job seekers understand what is missing between their current resume and the requirements of a target job.",
    challenge:
      "Many students do not know why their CV does not match a job description or what skills they should improve first.",
    solution:
      "I built an AI workflow where users upload or paste their resume and target job description. The system analyzes skill gaps, recommends a learning path, suggests portfolio projects, and supports interview preparation based on missing skills.",
    result:
      "The prototype was completed in 3 days from concept to development, showing how AI can turn career uncertainty into a clearer, actionable improvement roadmap.",
  },
  {
    slug: "si-abah-khutbahkit",
    title: "SI ABAH / KhutbahKit",
    subtitle: "AI Khutbah Generator for Contextual Islamic Speech Drafting",
    type: "Exploration",
    categories: ["AI Product", "Religious Tech", "Generator"],
    description:
      "An AI-powered khutbah and speech drafting tool that generates outline, script, dalil, summary, and delivery tips based on selected context and language.",
    service: "AI Web App, Frontend Development, Product Exploration",
    timeline: "3 Days",
    role: "Solo Builder",
    year: "2026",
    url: "https://si-abah.dekatlokal.com/",
    status: "Live Prototype",
    tools: ["Next.js", "React", "Google Gemini"],
    previewImage: "/images/projects/khutbah-work.webp",
    imageAlt: "SI ABAH and KhutbahKit AI khutbah generator preview",
    overview:
      "SI ABAH helps users create khutbah or Islamic speech drafts by selecting event type, speaker name, title, duration, tone, audience, language, and religious references.",
    challenge:
      "Creating a khutbah often takes time because the speaker needs to structure the topic, find suitable dalil, adjust tone, and prepare a delivery-ready script.",
    solution:
      "I built an AI generator using Google Gemini Flash that can produce outlines, scripts, dalil, summaries, and delivery tips in Bahasa Indonesia, Bugis, or Javanese, with print-ready output.",
    result:
      "The product was completed in 3 days as a live prototype and demonstrates how AI can assist contextual religious content drafting while still allowing human polishing.",
  },
  {
    slug: "bbi-cash-tracker",
    title: "BBI Cash Tracker",
    subtitle: "Local-First Sales and Profit Tracking Tool",
    type: "Exploration",
    categories: ["Finance Tracker", "Local App", "Utility"],
    description:
      "A simple local-first web tracker for recording sold packages, capital, profit, monthly growth, and exporting data without requiring a database.",
    service: "Frontend Development, Local Data Tool, Utility App",
    timeline: "1 Day",
    role: "Solo Builder",
    year: "2026",
    url: "https://tracker.dekatlokal.com/",
    status: "Live",
    tools: ["Next.js", "React", "Local Storage"],
    previewImage: "/images/projects/cashtacker-work.webp",
    imageAlt: "BBI Cash Tracker local-first sales tracking preview",
    overview:
      "BBI Cash Tracker is a lightweight sales tracker for recording packages sold, capital, profit, monthly revenue, and sales growth.",
    challenge:
      "Small sellers often need a fast and simple way to track profit and monthly growth without setting up a complex database or accounting system.",
    solution:
      "I built a local-first web app that stores data locally, calculates profit and growth, supports filtering, and allows JSON export for backup or transfer.",
    result:
      "The tool was completed in 1 day and provides a practical way to track sales and profit directly from the browser.",
  },
  {
    slug: "web-redesign-collection",
    title: "Web Redesign Collection",
    subtitle: "Adidas, Wise, and Danantara Indonesia Redesign Studies",
    type: "UI/UX Design",
    categories: ["UI Redesign", "Figma", "Internship Project"],
    description:
      "A collection of UI redesign studies created during HesaLab internship to practice layout, visual hierarchy, brand interpretation, and modern web interface design.",
    service: "UI/UX Design, Web Redesign",
    timeline: "2 Months",
    role: "UI/UX Designer",
    year: "2025",
    status: "Design Study",
    tools: ["Figma"],
    previewImage: "/images/projects/webredesign-work.webp",
    imageAlt: "Web redesign collection preview",
    overview:
      "This project combines three website redesign studies: Adidas, Wise, and Danantara Indonesia. The work focused on improving interface clarity, visual hierarchy, spacing, and modern layout execution.",
    challenge:
      "Each brand has a different personality, so the redesign needed to keep the brand feeling while improving the layout and visual experience.",
    solution:
      "I used Figma to explore hero layouts, navigation structure, typography, visual hierarchy, card systems, and responsive web composition.",
    result:
      "The project strengthened my foundation in web UI design, layout consistency, and high-fidelity interface exploration.",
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
  {
    slug: "arung-culture",
    title: "Arung Culture",
    subtitle: "Cultural Event and Traditional Costume Rental Platform",
    type: "UI/UX Design",
    categories: ["Cultural Platform", "Event", "Rental"],
    description:
      "A UI/UX design project for a South Sulawesi cultural platform that helps users discover cultural events and rent traditional clothing through one digital experience.",
    service: "UI/UX Design, Product Design, Prototype",
    timeline: "2 Months",
    role: "UI/UX Designer",
    year: "2025",
    status: "Prototype",
    tools: ["Figma"],
    previewImage: "/images/projects/arungculture-work.webp",
    imageAlt: "Arung Culture cultural event and costume rental platform preview",
    overview:
      "Arung Culture is a UI/UX design concept for a cultural platform that combines event discovery and traditional clothing rental in South Sulawesi.",
    challenge:
      "Cultural event information and traditional costume rental are often scattered, making it harder for users to discover, plan, and participate in cultural experiences.",
    solution:
      "I designed a platform experience that allows users to browse cultural events, view event details, explore traditional clothing, and rent costumes through a clear digital flow.",
    result:
      "The project shows my product design ability in building culturally relevant digital experiences with marketplace-like and event-oriented user flows.",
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
  {
    id: "hesalab",
    company: "HesaLab",
    role: "UI Designer Intern",
    period: "Feb 2025 - Apr 2025",
    location: "Makassar, Indonesia",
    type: "Internship · Hybrid",
    summary:
      "Redesigned international websites such as Adidas, Wise, and Danantara Indonesia to practice modern, responsive, component-based UI design in Figma.",
    highlights: [
      "Redesigned well-known websites in Figma while keeping each brand's identity.",
      "Used components, variants, and Auto Layout to keep designs consistent and flexible.",
      "Created fully responsive layouts for desktop, tablet, and mobile.",
      "Organized layers, grids, and design systems for a clean developer handoff.",
    ],
    tools: ["Figma", "UI Design", "UX Design", "Web Redesign", "Prototype"],
    image: "/images/experience/hesalab.webp",
    imageAlt: "Web redesign studies for Adidas, Wise, and Danantara Indonesia",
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
