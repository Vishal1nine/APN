// All editable site content lives here. Later this can be replaced by a CMS (e.g. Sanity).

export const company = {
  name: "APN Events & Promotions",
  tagline: "Events | Activations | Promotions",
  phone: "+91 00000 00000",
  whatsapp: "910000000000", // country code + number, no "+" or spaces
  email: "hello@apnevents.example",
  address: "Kolkata, West Bengal",
};

export const services = [
  {
    title: "Corporate & Medical Events",
    text: "Invitation-only conferences, product launches, medical symposiums and gala dinners, hosted in premium 5-star hotels and venues. We manage the guest list, venue, stage, hospitality and flow so your audience gets a seamless, polished experience.",
  },
  {
    title: "Activations & Promotions",
    text: "Bring your product to the people. We run on-ground brand activations and promotions in malls, retail spaces and busy public areas, with trained promoters, engaging set-ups and live customer interaction that turn footfall into awareness.",
  },
  {
    title: "Branch & Space Branding",
    text: "Complete branding solutions for banks and corporate offices. From signage and wall graphics to interiors and display elements, we transform a branch into a consistent, professional reflection of your brand.",
  },
  {
    title: "Exhibition Stalls",
    text: "Custom-designed and fabricated stalls for trade shows and exhibitions, from fashion and clothing expos to heavy vehicle and industrial fairs. Eye-catching, sturdy and visitor-friendly stands that make your brand stand out on the floor.",
  },
];

export type Category = "Weddings" | "Corporate" | "Activations" | "Promotions";

export const categories: ("All" | Category)[] = [
  "All",
  "Weddings",
  "Corporate",
  "Activations",
  "Promotions",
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
  tall?: boolean;
};

export const gallery: GalleryItem[] = [
  { id: 1, title: "Grand Wedding Evening", category: "Weddings", type: "image", tall: true },
  { id: 2, title: "Product Launch Night", category: "Corporate", type: "video" },
  { id: 3, title: "Mall Roadshow", category: "Activations", type: "image" },
  { id: 4, title: "Annual Conference", category: "Corporate", type: "image", tall: true },
  { id: 5, title: "Brand Sampling Drive", category: "Promotions", type: "image" },
  { id: 6, title: "Sangeet Night", category: "Weddings", type: "video", tall: true },
  { id: 7, title: "Pop-up Experience", category: "Activations", type: "image" },
  { id: 8, title: "Retail Promotion Week", category: "Promotions", type: "image" },
  { id: 9, title: "Award Ceremony", category: "Corporate", type: "image" },
];

export const stats = [
  { value: "500+", label: "Events delivered" },
  { value: "10+", label: "Years of experience" },
  { value: "100+", label: "Happy brands & families" },
  { value: "24/7", label: "On-ground support" },
];

export const testimonials = [
  {
    quote:
      "The team handled everything calmly and the event looked even better than we imagined. Our guests are still talking about it.",
    name: "Client name",
    role: "Wedding client",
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
