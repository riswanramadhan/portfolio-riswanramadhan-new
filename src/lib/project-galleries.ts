// Page-by-page screenshots for the project detail gallery.
// Files live in /public/images/projects/gallery/<slug>/<page>-<device>.webp (+ "-thumb").
// They are pre-sized WebP, so the gallery renders them without Vercel Image Optimization.

export type GalleryDevice = "desktop" | "mobile";

export interface GallerySlide {
  id: string;
  label: string;
  src: string;
  thumb: string;
  /** Address shown in the caption chip, e.g. "dekatlokal.com/layanan". */
  address?: string;
  /** Page colour behind the phone status bar (mobile captures only). */
  statusBar?: string;
}

export interface ProjectGallery {
  /** Brand tint used behind the phone previews. */
  accent: string;
  overviewThumb: string;
  /** Caption of the overview slide; defaults to "All pages at a glance". */
  overviewCaption?: string;
  desktop: GallerySlide[];
  mobile: GallerySlide[];
}

/** [file id, label, path shown after the host, status bar colour] */
type PageTuple = readonly [id: string, label: string, path: string, statusBar?: string];

interface GalleryConfig {
  slug: string;
  accent: string;
  /** Site host for the caption chip; leave out for work that is not a website. */
  host?: string;
  overviewCaption?: string;
  desktop: readonly PageTuple[];
  mobile: readonly PageTuple[];
}

const GALLERY_ROOT = "/images/projects/gallery";

function buildSlides(
  config: GalleryConfig,
  device: GalleryDevice,
  pages: readonly PageTuple[],
): GallerySlide[] {
  return pages.map(([id, label, path, statusBar]) => ({
    id,
    label,
    src: `${GALLERY_ROOT}/${config.slug}/${id}-${device}.webp`,
    thumb: `${GALLERY_ROOT}/${config.slug}/${id}-${device}-thumb.webp`,
    address: config.host ? `${config.host}${path === "/" ? "" : path}` : undefined,
    statusBar,
  }));
}

function defineGallery(config: GalleryConfig): [string, ProjectGallery] {
  return [
    config.slug,
    {
      accent: config.accent,
      overviewThumb: `${GALLERY_ROOT}/${config.slug}/overview-thumb.webp`,
      overviewCaption: config.overviewCaption,
      desktop: buildSlides(config, "desktop", config.desktop),
      mobile: buildSlides(config, "mobile", config.mobile),
    },
  ];
}

export const projectGalleries: Record<string, ProjectGallery> = Object.fromEntries([
  defineGallery({
    slug: "dekatlokal",
    accent: "#1b5cf5",
    host: "dekatlokal.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-digital-checkup", "Digital Checkup", "/digital-checkup"],
      ["03-layanan", "Services", "/layanan"],
      ["04-website-umkm", "UMKM Websites", "/website-umkm"],
      ["05-umkm-detail", "Showcase Detail", "/website-umkm/aroma-bakery"],
      ["06-artikel", "Articles", "/artikel"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#0056f1"],
      ["02-digital-checkup", "Digital Checkup", "/digital-checkup", "#0056f1"],
      ["03-layanan", "Services", "/layanan", "#0056f1"],
      ["04-website-umkm", "UMKM Websites", "/website-umkm", "#0056f1"],
      ["05-umkm-detail", "Showcase Detail", "/website-umkm/aroma-bakery", "#0056f1"],
      ["06-artikel", "Articles", "/artikel", "#0056f1"],
    ],
  }),
  defineGallery({
    slug: "al-muttaqin-cultural-center",
    accent: "#7a1b24",
    host: "almuttaqin.dekatlokal.com",
    desktop: [
      ["01-home", "Home", "/en"],
      ["02-prayer-times", "Prayer Times", "/en/prayer-times"],
      ["03-events", "Events", "/en/events"],
      ["04-programs", "Programs", "/en/programs"],
      ["05-donate", "Infaq", "/en/donate"],
      ["06-newcomers", "Newcomer Guide", "/en/newcomers"],
      ["08-about", "About", "/en/about"],
    ],
    mobile: [
      ["01-app-home", "App Home", "/en/app", "#fff3e6"],
      ["02-app-prayer", "Prayer Times", "/en/app/prayer", "#fff3e6"],
      ["03-app-quran", "Al-Qur'an", "/en/app/quran", "#fff3e6"],
      ["04-app-surah", "Surah Reader", "/en/app/quran/1", "#fff3e6"],
      ["05-app-qibla", "Qibla", "/en/app/qibla", "#fff3e6"],
      ["06-app-donate", "Infaq", "/en/app/donate", "#fff3e6"],
      ["07-app-menu", "All Features", "/en/app/menu", "#fff3e6"],
      ["08-site-home", "Website", "/en", "#fff4e7"],
    ],
  }),
  defineGallery({
    slug: "vidaliday",
    accent: "#d7262f",
    host: "vidaliday.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-promo", "Weekly Promos", "/"],
      ["04-sewa", "Unit Catalog", "/sewa"],
      ["05-vida-view", "Vida View", "/apartemen/vida-view"],
      ["06-delft-cpi", "Delft CPI", "/apartemen/delft-cpi"],
      ["07-unit", "Unit Detail", "/unit/2br-corner-at-18a-vida-view"],
      ["08-unit-ringkasan", "Booking Panel", "/unit/2br-corner-at-18a-vida-view"],
      ["09-fasilitas-gedung", "Building Facilities", "/unit/2br-corner-at-18a-vida-view"],
      ["10-lokasi", "Location", "/unit/2br-corner-at-18a-vida-view"],
      ["11-about", "About", "/about"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#fef3f2"],
      ["02-promo", "Weekly Promos", "/", "#ffffff"],
      ["03-menu", "Menu", "/", "#9e9ba0"],
      ["04-sewa", "Unit Catalog", "/sewa", "#fef2f3"],
      ["04b-filter", "Filters", "/sewa", "#9e9aa2"],
      ["05-vida-view", "Vida View", "/apartemen/vida-view", "#fef2f3"],
      ["07-unit", "Unit Detail", "/unit/2br-corner-at-18a-vida-view", "#fef2f3"],
      ["08-unit-ringkasan", "Unit Summary", "/unit/2br-corner-at-18a-vida-view", "#ffffff"],
      ["09-fasilitas-gedung", "Building Facilities", "/unit/2br-corner-at-18a-vida-view", "#ffffff"],
      ["11-about", "About", "/about", "#fef3f2"],
    ],
  }),
  defineGallery({
    slug: "al-muttaqin-board-portal",
    accent: "#8a2a2f",
    host: "internal-almuttaqin.dekatlokal.com",
    desktop: [
      ["01-dashboard", "Dashboard", "/"],
      ["02-pengajuan", "Expense Approvals", "/pengajuan"],
      ["03-kas", "Cash Book", "/kas"],
      ["04-donasi", "Donations", "/donasi"],
      ["06-laporan", "Monthly Report", "/laporan"],
      ["08-tpa", "Class Attendance", "/tpa"],
      ["09-ruangan", "Room Bookings", "/ruangan"],
      ["12-web", "Public Site CMS", "/web"],
    ],
    mobile: [
      ["01-dashboard", "Dashboard", "/", "#290708"],
      ["02-pengajuan", "Expense Approvals", "/pengajuan", "#290708"],
      ["03-kas", "Cash Book", "/kas", "#290708"],
      ["04-donasi", "Donations", "/donasi", "#290708"],
      ["06-laporan", "Monthly Report", "/laporan", "#290708"],
      ["08-tpa", "Class Attendance", "/tpa", "#290708"],
      ["09-ruangan", "Room Bookings", "/ruangan", "#290708"],
      ["12-web", "Public Site CMS", "/web", "#290708"],
    ],
  }),
  defineGallery({
    slug: "growmates",
    accent: "#5b21b6",
    host: "growmates.dekatlokal.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-about", "About", "/about"],
      ["03-volunteer", "Volunteer", "/volunteer"],
      ["04-event-detail", "Event Detail", "/volunteer/hope-and-help-chapter-2-0"],
      ["05-donasi", "Donation", "/donasi"],
      ["06-artikel", "Articles", "/artikel"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#ffffff"],
      ["02-about", "About", "/about", "#ffffff"],
      ["03-volunteer", "Volunteer", "/volunteer", "#ffffff"],
      ["04-event-detail", "Event Detail", "/volunteer/hope-and-help-chapter-2-0", "#ffffff"],
      ["05-donasi", "Donation", "/donasi", "#ffffff"],
      ["06-artikel", "Articles", "/artikel", "#ffffff"],
    ],
  }),
  defineGallery({
    slug: "bhekti-art",
    accent: "#ec4899",
    host: "bhekti.art",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-katalog", "Catalog", "/katalog"],
      ["03-kelas-melukis", "Painting Class", "/kelas-melukis"],
      ["04-gallery", "Class Gallery", "/gallery-kelas-melukis"],
      ["05-testimoni", "Testimonials", "/testimoni"],
      ["06-about", "About", "/about"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#ffffff"],
      ["02-katalog", "Catalog", "/katalog", "#ffffff"],
      ["03-kelas-melukis", "Painting Class", "/kelas-melukis", "#ffffff"],
      ["04-gallery", "Class Gallery", "/gallery-kelas-melukis", "#ffffff"],
      ["05-testimoni", "Testimonials", "/testimoni", "#ffffff"],
      ["06-about", "About", "/about", "#ffffff"],
    ],
  }),
  defineGallery({
    slug: "raya-law-firm",
    accent: "#274c6b",
    host: "rayalawfirm.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-layanan", "Services", "/layanan"],
      ["03-layanan-detail", "Practice Area", "/layanan/hukum-bisnis"],
      ["04-tim", "Team", "/tim"],
      ["05-artikel", "Articles", "/artikel"],
      ["06-konsultasi", "Consultation", "/konsultasi"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#1b2e40"],
      ["02-layanan", "Services", "/layanan", "#1b2e40"],
      ["03-layanan-detail", "Practice Area", "/layanan/hukum-bisnis", "#1b2e40"],
      ["04-tim", "Team", "/tim", "#1b2e40"],
      ["05-artikel", "Articles", "/artikel", "#1b2e40"],
      ["06-konsultasi", "Consultation", "/konsultasi", "#1b2e40"],
    ],
  }),
  defineGallery({
    slug: "kira-kira-michi-loyalty-card",
    accent: "#e11d2e",
    host: "kirakiraloyaltycard.web.id",
    desktop: [
      ["01-home", "Home", "/"],
      ["a1-dashboard", "Admin Dashboard", "/admin"],
      ["a2-requests", "Stamp Requests", "/admin/requests"],
      ["a3-customers", "Customers", "/admin/customers"],
      ["a4-customer-detail", "Customer Detail", "/admin/customers/detail"],
      ["a5-program", "Program Settings", "/admin/program"],
      ["a6-qr", "QR Join", "/admin/qr"],
      ["a7-audit", "Audit Ledger", "/admin/audit"],
      ["02-join", "Join Flow", "/join"],
    ],
    mobile: [
      ["c1-home", "Stamp Cards", "/loyalty", "#fafbf8"],
      ["c1-card", "Card Detail", "/loyalty", "#f2f2f0"],
      ["c2-rewards", "Rewards", "/loyalty/rewards", "#fafbf8"],
      ["c3-history", "History", "/loyalty/history", "#fafbf8"],
      ["c4-profile", "Profile", "/loyalty/profile", "#fafbf8"],
      ["a1-dashboard", "Admin Dashboard", "/admin", "#ffffff"],
      ["a2-requests", "Stamp Requests", "/admin/requests", "#ffffff"],
      ["01-home", "Landing", "/", "#fafbf8"],
      ["02-join", "Join Flow", "/join", "#fafbf8"],
    ],
  }),
  defineGallery({
    slug: "bakpia-malino",
    accent: "#e2541c",
    host: "bakpiamalino.dekatlokal.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-tentang", "About", "/#tentang"],
      ["03-produk", "Products", "/#produk"],
      ["04-proses", "Process", "/#proses"],
      ["05-galeri", "Gallery", "/#galeri"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#fff8f1"],
      ["02-tentang", "About", "/#tentang", "#fdfdfd"],
      ["03-produk", "Products", "/#produk", "#fff0ec"],
      ["04-proses", "Process", "/#proses", "#fbf1eb"],
      ["05-galeri", "Gallery", "/#galeri", "#fcf8f7"],
    ],
  }),
  defineGallery({
    slug: "gingerfit-plus",
    accent: "#12a150",
    host: "gingerfitplus.dekatlokal.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-tentang", "About", "/#tentang"],
      ["04-produk", "Products", "/#produk"],
      ["05-testimoni", "Testimonials", "/#testimoni"],
      ["06-galeri", "Gallery", "/#galeri"],
      ["07-faq", "FAQ", "/#faq"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#e9fbfe"],
      ["02-tentang", "About", "/#tentang", "#fffaf0"],
      ["04-produk", "Products", "/#produk", "#fffaf0"],
      ["05-testimoni", "Testimonials", "/#testimoni", "#fffaf0"],
      ["06-galeri", "Gallery", "/#galeri", "#fffaf0"],
      ["07-faq", "FAQ", "/#faq", "#fffaf0"],
    ],
  }),
  defineGallery({
    slug: "synergy-unhas",
    accent: "#0c5c69",
    host: "synergy-unhas.dekatlokal.com",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-impact", "Impact", "/"],
      ["03-tentang", "Program", "/#tentang-kami"],
      ["04-sebaran", "Project Map", "/#sebaran-wilayah"],
      ["05-faq", "FAQ", "/#faq"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#ffffff"],
      ["02-impact", "Impact", "/", "#06495b"],
      ["03-tentang", "Program", "/#tentang-kami", "#ffffff"],
      ["04-sebaran", "Project Map", "/#sebaran-wilayah", "#ffffff"],
      ["05-faq", "FAQ", "/#faq", "#f1f8f8"],
    ],
  }),
  defineGallery({
    slug: "rumah-bumn-attendance-system",
    accent: "#2563eb",
    host: "absensi-rbmakassar.dekatlokal.com",
    desktop: [
      ["i1-dashboard", "Dashboard", "/dashboard"],
      ["i2-absensi", "Check-out Flow", "/absensi"],
      ["i3-riwayat", "Attendance History", "/riwayat"],
      ["i4-izin", "Leave Requests", "/izin"],
      ["p1-dashboard", "Live Monitoring", "/dashboard"],
      ["a1-verifikasi", "Verification", "/admin/verifikasi"],
      ["a2-rekap", "Recap & Export", "/admin/rekap"],
      ["a4-analytics", "Analytics", "/admin/analytics"],
      ["p2-approval", "Leave Approval", "/admin/approval"],
      ["p3-users", "User Management", "/admin/users"],
      ["01-login", "Sign In", "/login"],
    ],
    mobile: [
      ["i1-dashboard", "Dashboard", "/dashboard", "#f1f7fd"],
      ["i2-absensi", "Check-out Flow", "/absensi", "#f1f7fd"],
      ["i3-riwayat", "Attendance History", "/riwayat", "#f1f7fd"],
      ["i4-izin", "Leave Requests", "/izin", "#f1f7fd"],
      ["i6-profile", "Profile", "/profile", "#f1f7fd"],
      ["a4-analytics", "Analytics", "/admin/analytics", "#f1f7fd"],
      ["p3-users", "User Management", "/admin/users", "#f1f7fd"],
      ["01-login", "Sign In", "/login", "#376388"],
    ],
  }),
  defineGallery({
    slug: "poni",
    accent: "#8f8aff",
    overviewCaption: "Dynamic Island for Mac",
    desktop: [
      ["01-home", "Home panel", "/"],
      ["02-states", "Idle and hover", "/"],
      ["03-live-activities", "Live Activities", "/"],
      ["04-hud", "System HUDs", "/"],
      ["05-face-id", "Face ID for Mac", "/"],
      ["06-tools", "Timer and tools", "/"],
      ["07-shelf", "Shelf and AirDrop", "/"],
      ["08-ask", "Ask Claude", "/"],
      ["09-about", "Built in Swift", "/"],
    ],
    mobile: [
    ],
  }),
  defineGallery({
    slug: "sukmajahe-consignment",
    accent: "#b62025",
    host: "konsinyasi-sukmajahe.vercel.app",
    desktop: [
      ["01-dashboard", "Dashboard", "/dashboard"],
      ["04-consignment-detail", "Consignment Detail", "/consignments"],
      ["03-new-consignment", "New Consignment", "/consignments/new"],
      ["02-consignments", "Consignments", "/consignments"],
      ["07-payments", "Payment Follow-up", "/payments"],
      ["06-outlets", "Outlets", "/outlets"],
      ["08-flyer", "Outlet Flyer", "/flyers"],
      ["09-reports", "Reports", "/reports"],
      ["10-settings", "Users & Audit Log", "/settings"],
    ],
    mobile: [
      ["01-dashboard", "Dashboard", "/dashboard", "#ffffff"],
      ["04-consignment-detail", "Consignment Detail", "/consignments", "#ffffff"],
      ["05-payment-history", "Payment History", "/consignments", "#ffffff"],
      ["03-new-consignment", "New Consignment", "/consignments/new", "#fefefe"],
      ["02-consignments", "Consignments", "/consignments", "#ffffff"],
      ["07-payments", "Payment Follow-up", "/payments", "#ffffff"],
      ["06-outlets", "Outlets", "/outlets", "#ffffff"],
      ["08-flyer", "Outlet Flyer", "/flyers", "#ffffff"],
      ["09-reports", "Reports", "/reports", "#ffffff"],
    ],
  }),
  defineGallery({
    slug: "markisa-bintang-jaya",
    accent: "#e8a200",
    host: "bintang-jaya-catat.vercel.app",
    desktop: [
      ["01-dashboard", "Dashboard", "/"],
      ["03-catat-penjualan", "Record Sale", "/penjualan"],
      ["02-sales-trend", "Sales Trend", "/"],
      ["05-stok", "Stock Overview", "/stok"],
      ["06-kartu-stok", "Stock Card", "/stok"],
      ["07-konsinyasi", "Consignment", "/konsinyasi"],
      ["04-pengeluaran", "Record Expense", "/pengeluaran"],
      ["08-nota", "Sale Receipt", "/riwayat/penjualan"],
      ["09-laporan", "Business Report", "/laporan"],
    ],
    mobile: [
      ["01-dashboard", "Dashboard", "/", "#f7f7f5"],
      ["03-catat-menu", "Quick Actions", "/", "#f7f7f5"],
      ["04-catat-penjualan", "Record Sale", "/penjualan", "#f7f7f5"],
      ["02-sales-trend", "Sales Trend", "/", "#f8f8f8"],
      ["05-stok", "Stock Overview", "/stok", "#f7f7f5"],
      ["06-kartu-stok", "Stock Card", "/stok", "#f7f7f5"],
      ["07-konsinyasi", "Consignment", "/konsinyasi", "#f7f7f5"],
      ["08-nota", "Sale Receipt", "/riwayat/penjualan", "#f7f7f5"],
      ["09-laporan", "Business Report", "/laporan", "#f7f7f5"],
    ],
  }),
  defineGallery({
    slug: "this-invoice",
    accent: "#0a84ff",
    desktop: [
      ["01-dashboard", "Overview", "/"],
      ["02-documents", "Documents", "/"],
      ["03-invoice-editor", "Invoice Editor", "/"],
      ["04-line-items", "Line Items", "/"],
      ["05-invoice-detail", "Invoice Detail", "/"],
      ["06-pdf-preview", "PDF Preview", "/"],
      ["07-record-payment", "Record Payment", "/"],
      ["08-customers", "Customers", "/"],
      ["09-business-profile", "Business Profile", "/"],
    ],
    mobile: [
      ["01-dashboard", "Overview", "/", "#fdfdfd"],
      ["02-documents", "Documents", "/", "#fdfdfd"],
      ["03-invoice-editor", "Invoice Editor", "/", "#ffffff"],
      ["04-template-style", "Template & Accent", "/", "#eeedf0"],
      ["05-invoice-detail", "Invoice Detail", "/", "#fdfdfd"],
      ["06-pdf-preview", "PDF Preview", "/", "#96a39a"],
      ["07-record-payment", "Record Payment", "/", "#98a49b"],
      ["08-customers", "Customers", "/", "#fdfdfd"],
      ["09-reminders", "Reminders", "/", "#fdfdfd"],
    ],
  }),
  defineGallery({
    slug: "sa3-homecare",
    accent: "#763991",
    host: "homecare-three-tau.vercel.app",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-layanan", "Services", "/layanan"],
      ["03-tentang", "About", "/"],
      ["04-assessment", "Needs Assessment", "/assessment"],
      ["05-admin-dashboard", "Admin Dashboard", "/admin/dashboard"],
      ["06-admin-patients", "Assessments", "/admin/patients"],
      ["07-patient-detail", "Assessment Detail", "/admin/patient-detail"],
      ["08-blog", "Articles", "/blog"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#48215a"],
      ["03-menu", "Menu", "/", "#ffffff"],
      ["02-layanan", "Services", "/layanan", "#48215a"],
      ["04-assessment", "Needs Assessment", "/assessment", "#48215a"],
      ["05-admin-dashboard", "Admin Dashboard", "/admin/dashboard", "#ffffff"],
      ["06-admin-patients", "Assessments", "/admin/patients", "#ffffff"],
      ["07-patient-detail", "Assessment Detail", "/admin/patient-detail", "#ffffff"],
      ["08-blog", "Articles", "/blog", "#48215a"],
    ],
  }),
  defineGallery({
    slug: "khalifah-clothing-store",
    accent: "#2b2a26",
    host: "web-khalifastore.vercel.app",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-style", "Shop by Style", "/"],
      ["03-produk", "Catalog", "/produk"],
      ["04-produk-detail", "Product Detail", "/produk/inspirasi-jubah-essential"],
      ["05-kategori", "Category", "/kategori/kemeja-batik-motif"],
      ["06-grosir", "Wholesale", "/grosir"],
      ["07-lookbook", "Lookbook", "/lookbook"],
      ["08-kontak", "Contact", "/kontak"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#10110e"],
      ["08-menu", "Menu", "/", "#f4f1e9"],
      ["02-style", "Shop by Style", "/", "#10110e"],
      ["03-produk", "Catalog", "/produk", "#10110e"],
      ["04-produk-detail", "Product Detail", "/produk/inspirasi-jubah-essential", "#10110e"],
      ["05-kategori", "Category", "/kategori/kemeja-batik-motif", "#10110e"],
      ["06-grosir", "Wholesale", "/grosir", "#10110e"],
      ["07-lookbook", "Lookbook", "/lookbook", "#10110e"],
    ],
  }),
  defineGallery({
    slug: "bonroll",
    accent: "#f59a2b",
    host: "web-bonroll.vercel.app",
    desktop: [
      ["01-home", "Home", "/"],
      ["02-produk", "Products", "/#produk"],
      ["03-kenapa", "Why Bonroll", "/#kenapa"],
      ["04-cara-pesan", "How to Order", "/#carapesan"],
      ["05-lokasi", "Pickup Locations", "/#lokasi"],
      ["06-kontak", "Where to Buy", "/#kontak"],
    ],
    mobile: [
      ["01-home", "Home", "/", "#43301b"],
      ["02-produk", "Products", "/#produk", "#fff5eb"],
      ["03-kenapa", "Why Bonroll", "/#kenapa", "#fffaf5"],
      ["04-cara-pesan", "How to Order", "/#carapesan", "#edeae4"],
      ["05-lokasi", "Pickup Locations", "/#lokasi", "#fffbf5"],
      ["06-kontak", "Where to Buy", "/#kontak", "#fefaf4"],
    ],
  }),
  defineGallery({
    slug: "danantara-indonesia-redesign",
    accent: "#d7262f",
    overviewCaption: "UI/UX Website Redesign",
    desktop: [
      ["01-home", "Homepage Hero", "/"],
      ["02-about", "About & Quote", "/"],
      ["03-vision", "Vision & Mission", "/"],
      ["04-leadership", "Leadership", "/"],
      ["05-footer", "Footer", "/"],
    ],
    mobile: [
    ],
  }),
  defineGallery({
    slug: "eyfa-natural-oil-pos",
    accent: "#285b3a",
    host: "sistem-kasireyfanaturaloil.vercel.app",
    desktop: [
      ["01-dashboard", "Dashboard", "/dashboard"],
      ["02-kasir", "POS Checkout", "/cashier"],
      ["03-transaksi-berhasil", "Sale Completed", "/cashier"],
      ["04-struk", "Thermal Receipt", "/sales"],
      ["05-inventori", "Stock Levels", "/inventory"],
      ["06-ledger-stok", "Stock Ledger", "/inventory"],
      ["07-stok-masuk", "Stock-In & HPP", "/inventory"],
      ["08-hpp-produk", "HPP Update", "/products"],
      ["09-laporan", "Sales Report", "/reports"],
    ],
    mobile: [
      ["01-dashboard", "Dashboard", "/dashboard", "#f7f3eb"],
      ["02-kasir", "POS Checkout", "/cashier", "#f8f4ec"],
      ["03-transaksi-berhasil", "Sale Completed", "/cashier", "#747870"],
      ["04-struk", "Thermal Receipt", "/sales", "#f8f4ec"],
      ["05-inventori", "Stock Levels", "/inventory", "#f7f3eb"],
      ["06-ledger-stok", "Stock Ledger", "/inventory", "#f8f4ec"],
      ["07-stok-masuk", "Stock-In & HPP", "/inventory", "#6f756e"],
      ["08-hpp-produk", "HPP Update", "/products", "#6f756e"],
      ["09-laporan", "Sales Report", "/reports", "#f8f4ec"],
    ],
  }),
  defineGallery({
    slug: "khalifah-clothing-pos",
    accent: "#2a2926",
    host: "sistem-kasir-khalifah.vercel.app",
    desktop: [
      ["01-dashboard", "Dashboard", "/dashboard"],
      ["02-dashboard-insights", "Best Sellers & Stock Alerts", "/dashboard"],
      ["03-pos-cart", "POS Cart", "/pos"],
      ["04-pos-payment", "Cash Payment", "/pos"],
      ["05-receipt", "Printed Receipt", "/transactions"],
      ["06-transactions", "Transaction History", "/transactions"],
      ["07-stock", "Variant Stock", "/inventory"],
      ["08-customer", "Customer Profile", "/customers"],
      ["09-sales-report", "Sales Report", "/reports/sales"],
    ],
    mobile: [
      ["01-dashboard", "Dashboard", "/dashboard", "#ffffff"],
      ["02-pos-cart", "POS Catalog", "/pos", "#ffffff"],
      ["03-pos-cart-sheet", "Cart", "/pos", "#7f7f7f"],
      ["04-pos-payment", "Cash Payment", "/pos", "#3f3f3f"],
      ["05-receipt", "Printed Receipt", "/transactions", "#f6f6f4"],
      ["06-transaction-detail", "Transaction Detail", "/transactions", "#ffffff"],
      ["07-stock", "Low Stock", "/inventory", "#ffffff"],
      ["08-customer", "Customer Profile", "/customers", "#ffffff"],
      ["09-sales-report", "Sales Report", "/reports/sales", "#ffffff"],
    ],
  }),
]);
