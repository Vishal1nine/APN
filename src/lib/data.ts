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
    title: "Events",
    text: "Weddings, corporate galas, conferences and celebrations, planned and run end to end so you can enjoy the day.",
  },
  {
    title: "Brand Activations",
    text: "Experiences that put your brand in front of people: pop-ups, roadshows, sampling drives and launch moments.",
  },
  {
    title: "Promotions",
    text: "On-ground and campaign promotions with trained promoters, stalls, mall and retail activity, and reporting.",
  },
  {
    title: "Production & Decor",
    text: "Stage, sound, lighting, themed decor and fabrication that make a venue feel like nothing else.",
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
