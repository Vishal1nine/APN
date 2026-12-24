// All editable site content lives here. Later this can be replaced by a CMS (e.g. Sanity).

// Contact people (10-digit Indian numbers). Each gets a tap-to-call link and a WhatsApp chat link.
// Only the name is shown on the site; the number is used inside the links.
const contacts = [
  { name: "Prashant Mishra", number: "7687085255" },
  { name: "Nawab Ali", number: "7003209939" },
];

export const company = {
  name: "APN Events & Promotions",
  tagline: "Events | Activations | Promotions",
  city: "Kolkata, West Bengal", // short form, used in the About text
  address: "F/H-16, Swamiji Pally, Somenath Apartment, P.O, P.S, Jyangra, Baguiati, Kolkata, West Bengal 700159",
  mapsUrl: "https://www.google.com/maps/place/APN+Events+%26+Promotions/@22.6098369,88.4333148,17z/data=!3m1!4b1!4m6!3m5!1s0x3a02755f57d50b37:0x70b4a0ff8a70a806!8m2!3d22.6098369!4d88.4358897!16s%2Fg%2F11y33w44cw",
  // Business email: used by the Gmail icon and as the inbox that receives website enquiries.
  // Temporary Gmail address until the company domain email exists; update it here then.
  email: "prashant.apnevents@gmail.com",
  people: contacts.map((c) => ({
    name: c.name,
    tel: `tel:+91${c.number}`, // opens the phone's dialer
    whatsapp: `https://wa.me/91${c.number}?text=${encodeURIComponent("Hi APN Events, I would like to discuss an event.")}`,
  })),
};

// Social icons shown in the Contact section (icon only). Leave `href` empty until the page exists;
// the icon is then shown dimmed and is not clickable.
export const socials: { id: "instagram" | "facebook" | "linkedin" | "maps"; name: string; href: string }[] = [
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/apn_events/" },
  {
    id: "facebook",
    name: "Facebook",
    href: "https://www.facebook.com/iDoEventsEntertainment?rdid=eVBzdQZklMug4zjh&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1EAem3WquZ%2F",
  },
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/company/apn-events-promotions/" },
  { id: "maps", name: "Google Maps", href: company.mapsUrl },
];

export const services = [
  {
    title: "Events",
    text: "Invitation-only conferences, product launches, medical symposiums and gala dinners, hosted in premium 5-star hotels and venues. We manage the guest list, venue, stage, hospitality and flow so your audience gets a seamless, polished experience.",
  },
  {
    title: "Activations & Promotions",
    text: "Bring your product to the people. We run on-ground brand activations and promotions in malls, retail spaces and busy public areas, with trained promoters, engaging set-ups and live customer interaction that turn footfall into awareness.",
  },
  {
    title: "Branding",
    text: "Complete branding solutions for banks and corporate offices. From signage and wall graphics to interiors and display elements, we transform a branch into a consistent, professional reflection of your brand.",
  },
  {
    title: "Exhibitions",
    text: "Custom-designed and fabricated stalls for trade shows and exhibitions, from fashion and clothing expos to heavy vehicle and industrial fairs. Eye-catching, sturdy and visitor-friendly stands that make your brand stand out on the floor.",
  },
];

export type Category = "Events" | "Activations & Promotions" | "Branding" | "Exhibitions";

export const categories: ("All" | Category)[] = [
  "All",
  "Events",
  "Activations & Promotions",
  "Branding",
  "Exhibitions",
];

export type GalleryItem = {
  id: number;
  title: string;
  category: Category;
  type: "image" | "video";
  // Replace with Cloudinary URLs, e.g. https://res.cloudinary.com/<cloud>/image/upload/f_auto,q_auto/<id>.jpg
  src?: string;
  // For videos: a short muted clip URL (Cloudinary) or a YouTube/Vimeo embed URL
  video?: string;
  tall?: boolean; // only used for placeholders without a photo
  // Real photos: pixel size of the saved file (gives each tile its true shape) and which part to keep when cropped.
  width?: number;
  height?: number;
  focus?: string; // CSS object-position, e.g. "center 40%"
};

// To add a photo: save it in public/gallery/<category>/ (about 2000px on the long side, JPEG), then add a line here
// with src, width and height (see instructions.md). Items without `src` show a "Photo coming soon" tile.
export const gallery: GalleryItem[] = [
  { id: 10, title: "Tata Yodha Mobile Promotion Van", category: "Activations & Promotions", type: "image", src: "/gallery/activations-promotions/tata-yodha-promo-van.jpg", width: 1280, height: 721 },
  { id: 11, title: "Samsung Galaxy A Roadshow Truck", category: "Activations & Promotions", type: "image", src: "/gallery/activations-promotions/samsung-roadshow-truck.jpg", width: 1024, height: 768 },
  { id: 12, title: "Airtel Women's Day Stage Décor", category: "Activations & Promotions", type: "image", src: "/gallery/activations-promotions/airtel-womens-day-stage.jpg", width: 2000, height: 900 },
  { id: 13, title: "La Soirée: Arabian Opulence Evening", category: "Activations & Promotions", type: "image", src: "/gallery/activations-promotions/la-soiree-arabian-opulence.jpg", width: 900, height: 2000, focus: "center 40%" },
  { id: 14, title: "Airtel Durga Puja Backdrop", category: "Activations & Promotions", type: "image", src: "/gallery/activations-promotions/airtel-durga-puja-backdrop.jpg", width: 2000, height: 900 },
  { id: 15, title: "City Union Bank Branch Signage, Salt Lake", category: "Branding", type: "image", src: "/gallery/branding/city-union-bank-salt-lake-signage.jpg", width: 2000, height: 900 },
  { id: 16, title: "SBFC Gold Loan Illuminated Signboard", category: "Branding", type: "image", src: "/gallery/branding/sbfc-gold-loan-signboard.jpg", width: 1200, height: 1600 },
  { id: 17, title: "JCB Illuminated Pylon Sign", category: "Branding", type: "image", src: "/gallery/branding/jcb-illuminated-pylon-sign.jpg", width: 1204, height: 1600, focus: "center 25%" },
  { id: 18, title: "JCB Showroom Wall Branding", category: "Branding", type: "image", src: "/gallery/branding/jcb-showroom-wall-branding.jpg", width: 1600, height: 1200 },
  { id: 19, title: "IDFC FIRST Bank Branch Wall Panels", category: "Branding", type: "image", src: "/gallery/branding/idfc-first-bank-branch-panels.jpg", width: 2000, height: 900 },
  { id: 20, title: "Decathlon Football Court Banner", category: "Branding", type: "image", src: "/gallery/branding/decathlon-football-court-banner.jpg", width: 2000, height: 900 },
  { id: 21, title: "Epson Channel Partner Store Branding", category: "Branding", type: "image", src: "/gallery/branding/epson-channel-partner-store-branding.jpg", width: 1200, height: 1599 },
  { id: 22, title: "IDEE & IRUS Eyewear Backlit Displays", category: "Branding", type: "image", src: "/gallery/branding/idee-irus-eyewear-lightboxes.jpg", width: 2000, height: 900 },
  { id: 23, title: "Too Yumm In-Store Display", category: "Branding", type: "image", src: "/gallery/branding/too-yumm-in-store-display.jpg", width: 1125, height: 2000 },
  { id: 24, title: "Guru IT Solution Illuminated Signage", category: "Branding", type: "image", src: "/gallery/branding/guru-it-solution-signage.jpg", width: 993, height: 447 },
  { id: 31, title: "Dr. Reddy's Adaalat Meet: Courtroom-Themed Set", category: "Events", type: "image", src: "/gallery/events/dr-reddys-adaalat-meet-courtroom-setup.jpg", width: 2000, height: 1335 },
  { id: 32, title: "PRISM Prostate Cancer Symposium Stage", category: "Events", type: "image", src: "/gallery/events/prism-prostate-cancer-symposium-stage.jpg", width: 2000, height: 900 },
  { id: 33, title: "Gurucool Business Building Seminar", category: "Events", type: "image", src: "/gallery/events/gurucool-business-building-seminar.jpg", width: 2000, height: 900 },
  { id: 34, title: "Autodesk Tech Studio Conference", category: "Events", type: "image", src: "/gallery/events/autodesk-tech-studio-conference.jpg", width: 2000, height: 900 },
  { id: 36, title: "Vertigo ISP Scientific Meet", category: "Events", type: "image", src: "/gallery/events/vertigo-isp-scientific-meet.jpg", width: 2000, height: 900 },
  { id: 37, title: "Dr. Reddy's Nephrology Forum: Remodel the CKM Journey", category: "Events", type: "image", src: "/gallery/events/dr-reddys-nephrology-remodel-ckm-forum.jpg", width: 2000, height: 900 },
  { id: 38, title: "Seminar Hall with Round-Table Seating", category: "Events", type: "image", src: "/gallery/events/seminar-hall-round-table-seating.jpg", width: 2000, height: 900 },
  { id: 39, title: "Vivanta Hotel Seminar Stage Set-Up", category: "Events", type: "image", src: "/gallery/events/vivanta-hotel-seminar-stage.jpg", width: 1600, height: 900 },
  { id: 40, title: "Vivanta Hotel Seminar Hall, Cabaret Seating", category: "Events", type: "image", src: "/gallery/events/vivanta-hotel-seminar-hall-cabaret-seating.jpg", width: 1280, height: 963 },
  { id: 41, title: "Dr. Reddy's Neurocare Power Play Meet", category: "Events", type: "image", src: "/gallery/events/dr-reddys-neurocare-power-play-meet.jpg", width: 2000, height: 1125 },
  { id: 42, title: "Power Play: Play to Win Sales Meet", category: "Events", type: "image", src: "/gallery/events/power-play-play-to-win-sales-meet.jpg", width: 2000, height: 1123 },
  { id: 43, title: "Banquet Hall Round-Table Layout with Stage Lighting", category: "Events", type: "image", src: "/gallery/events/banquet-hall-round-table-stage-lighting.jpg", width: 2000, height: 1125 },
  { id: 44, title: "Tata Steel I Secure Photo Booth", category: "Events", type: "image", src: "/gallery/events/tata-steel-i-secure-photo-booth.jpg", width: 900, height: 2000, focus: "center 40%" },
  { id: 45, title: "Zydus Rise of the Zydans Sales Meet Stage", category: "Events", type: "image", src: "/gallery/events/zydus-rise-of-the-zydans-stage.jpg", width: 2000, height: 900 },
  { id: 46, title: "Zydus Rise of the Zydans Meeting Hall", category: "Events", type: "image", src: "/gallery/events/zydus-rise-of-the-zydans-hall.jpg", width: 2000, height: 900 },
  { id: 47, title: "Celagenex Achievers Award: I Love Celagenex Photo Wall", category: "Events", type: "image", src: "/gallery/events/celagenex-i-love-celagenex-photo-wall.jpg", width: 2000, height: 1333 },
  { id: 48, title: "Celagenex Achievers Award Welcome Backdrop", category: "Events", type: "image", src: "/gallery/events/celagenex-achievers-award-welcome-backdrop.jpg", width: 2000, height: 1333 },
  { id: 49, title: "Celagenex Achievers Award Stage with Lounge Seating", category: "Events", type: "image", src: "/gallery/events/celagenex-achievers-award-stage-lounge-seating.jpg", width: 2000, height: 1333 },
  { id: 50, title: "Celagenex Achievers Award Main Stage", category: "Events", type: "image", src: "/gallery/events/celagenex-achievers-award-main-stage.jpg", width: 2000, height: 1333 },
  { id: 51, title: "Celagenex Achievers Award Thai-Themed Backdrop", category: "Events", type: "image", src: "/gallery/events/celagenex-achievers-award-thai-themed-backdrop.jpg", width: 2000, height: 1333 },
  { id: 52, title: "Celagenex Achievers Award Dance Performance", category: "Events", type: "image", src: "/gallery/events/celagenex-achievers-award-dance-performance.jpg", width: 2000, height: 1333 },
  { id: 53, title: "Dassault Systèmes Mining Thought Leadership Forum", category: "Events", type: "image", src: "/gallery/events/dassault-systemes-mining-thought-leadership-forum.jpg", width: 1600, height: 1200 },
  { id: 54, title: "StudyGroup Education Fair Hall Set-Up", category: "Events", type: "image", src: "/gallery/events/studygroup-education-fair-hall.jpg", width: 1600, height: 1200 },
  { id: 55, title: "StudyGroup Education Fair Stage and Standees", category: "Events", type: "image", src: "/gallery/events/studygroup-education-fair-stage.jpg", width: 1600, height: 1200 },
  { id: 25, title: "Indchemie Health Specialities Exhibition Stall", category: "Exhibitions", type: "image", src: "/gallery/exhibitions/indchemie-health-specialities-stall.jpg", width: 1500, height: 2000 },
  { id: 26, title: "Macleods Osteva Exhibition Stall", category: "Exhibitions", type: "image", src: "/gallery/exhibitions/macleods-osteva-stall.jpg", width: 2000, height: 1500 },
  { id: 27, title: "La Renon Corner Exhibition Stall", category: "Exhibitions", type: "image", src: "/gallery/exhibitions/la-renon-corner-stall.jpg", width: 2000, height: 1500 },
  { id: 28, title: "Mankind, Drogyna & Dydroboon Exhibition Stall", category: "Exhibitions", type: "image", src: "/gallery/exhibitions/mankind-drogyna-dydroboon-stall.jpg", width: 2000, height: 1500 },
  { id: 29, title: "USV Exhibition Stall", category: "Exhibitions", type: "image", src: "/gallery/exhibitions/usv-pharma-stall.jpg", width: 2000, height: 1500 },
  { id: 30, title: "SMB Silvee Exhibition Stall", category: "Exhibitions", type: "image", src: "/gallery/exhibitions/smb-silvee-stall.jpg", width: 1500, height: 2000 },
];

// Hero slideshow. Photos can be any file in `public/` (for example one already in the gallery) or a Cloudinary URL.
// Slides without `src` show a brand-coloured placeholder. Use wide (landscape) photos.
export type HeroSlide = { src?: string; alt: string };

export const heroSlides: HeroSlide[] = [
  // Only Events and Activations & Promotions photos are used here (alternating).
  { src: "/gallery/events/prism-prostate-cancer-symposium-stage.jpg", alt: "PRISM prostate cancer symposium stage" },
  { src: "/gallery/activations-promotions/airtel-womens-day-stage.jpg", alt: "Airtel Women's Day stage décor" },
  { src: "/gallery/events/celagenex-achievers-award-main-stage.jpg", alt: "Celagenex Achievers Award main stage" },
  { src: "/gallery/activations-promotions/airtel-durga-puja-backdrop.jpg", alt: "Airtel Durga Puja backdrop" },
  { src: "/gallery/events/dr-reddys-nephrology-remodel-ckm-forum.jpg", alt: "Dr. Reddy's Nephrology forum stage" },
  { src: "/gallery/activations-promotions/tata-yodha-promo-van.jpg", alt: "Tata Yodha mobile promotion van" },
  { src: "/gallery/events/celagenex-achievers-award-stage-lounge-seating.jpg", alt: "Celagenex Achievers Award stage" },
  { src: "/gallery/events/autodesk-tech-studio-conference.jpg", alt: "Autodesk Tech Studio conference" },
  { src: "/gallery/events/vertigo-isp-scientific-meet.jpg", alt: "Vertigo ISP scientific meet" },
  { src: "/gallery/events/celagenex-achievers-award-dance-performance.jpg", alt: "Dance performance at the Celagenex Achievers Award" },
];

// International Events photos: add entries like { src: "/international/dubai-conference.jpg", alt: "Conference in Dubai" }.
// Put the files in `public/international/`. The photo grid appears on the site once there is at least one.
export type InternationalPhoto = { src: string; alt: string };
export const internationalPhotos: InternationalPhoto[] = [];

export const international = {
  title: "International Events",
  text: "Our work does not stop at the border. We plan and run events outside India, handling venues, vendors, travel, logistics and on-ground management so your international audience gets the same polished experience.",
  points: [
    { title: "Venue & vendor sourcing", text: "Trusted partners and venues in the destination, negotiated and managed for you." },
    { title: "Travel & logistics", text: "Guest travel, stays, transfers, shipping and permits coordinated end to end." },
    { title: "On-ground delivery", text: "Our team on site to run the event from set-up to wrap-up." },
  ],
};

// Brands shown in the scrolling ribbon under the client reviews.
// Add `logo: "/brands/name.png"` (file in `public/brands/`) to show a logo image instead of the name.
export type Brand = { name: string; logo?: string };
export const brands: Brand[] = [
  { name: "Airtel" },
  { name: "Samsung" },
  { name: "Tata Motors" },
  { name: "JCB" },
  { name: "IDFC FIRST Bank" },
  { name: "City Union Bank" },
  { name: "SBFC Finance" },
  { name: "Decathlon" },
  { name: "Epson" },
  { name: "Too Yumm" },
  { name: "Dr. Reddy's" },
  { name: "Autodesk" },
  { name: "Abbott" },
  { name: "Macleods" },
  { name: "Mankind Pharma" },
  { name: "USV" },
  { name: "Indchemie" },
  { name: "La Renon" },
  { name: "Drogyna" },
  { name: "SMB" },
  { name: "Gurucool" },
  { name: "IDEE" },
  { name: "IRUS" },
];

export const stats = [
  { value: "300+", label: "Events delivered" },
  { value: "10+", label: "Years of experience" },
  { value: "100+", label: "Happy clients" },
  { value: "24/7", label: "On-ground support" },
];

export const testimonials = [
  {
    quote:
      "The team handled everything calmly and the event looked even better than we imagined. Our guests are still talking about it.",
    name: "Client name",
    role: "Event client",
  },
  {
    quote:
      "Professional, punctual and creative. Our product launch had real energy and the activation numbers beat our target.",
    name: "Client name",
    role: "Marketing head, brand partner",
  },
  {
    quote:
      "From planning to the last teardown, they were on top of every detail. We will work with them again.",
    name: "Client name",
    role: "Corporate client",
  },
];
