export const clinic = {
  name: "The Smile Lab",
  place: "Cameroon",
  town: "Douala Bonaberi",
  address: "Opposite Horizon Primary School, Abattoir",
  tagline: "We Design Confidence",
};

export const nav = [
  { href: "/#home", id: "home", label: "Home" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#reviews", id: "reviews", label: "Reviews" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

export type Service = {
  slug: string;
  name: string;
  detail: string;
  image: string;
  alt: string;
  href?: string;
};

export const offerPages = [
  {
    slug: "composite-veneers",
    service: "composite-veneers",
    image: "/images/assets/composite_veneers.png",
  },
  {
    slug: "teeth-whitening",
    service: "teeth-whitening",
    image: "/images/assets/teeth_whitening.png",
  },
  {
    slug: "dental-scaling",
    service: "scaling-and-polishing",
    image: "/images/assets/scaling_and_polishing.png",
  },
] as const;

export type OfferSlug = (typeof offerPages)[number]["slug"];

export const services: Service[] = [
  {
    slug: "composite-veneers",
    name: "Composite Veneers",
    detail: "Shaped by hand for a natural finish",
    image: "/images/assets/composite_veneers.png",
    alt: "Glossy tooth beside a thin composite veneer shell",
    href: "/services/composite-veneers",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    detail: "A brighter smile in a single visit",
    image: "/images/assets/teeth_whitening.png",
    alt: "Tooth brightened under a whitening light",
    href: "/services/teeth-whitening",
  },
  {
    slug: "fashion-braces",
    name: "Fashion Braces",
    detail: "Jewelled braces, set with care",
    image: "/images/assets/fashion_braces.png",
    alt: "Tooth fitted with jewelled fashion braces",
  },
  {
    slug: "teeth-gems",
    name: "Teeth Gems",
    detail: "One stone, placed with precision",
    image: "/images/assets/teeth_gems.png",
    alt: "Tooth with a sparkling gem on the surface",
  },
  {
    slug: "medical-braces",
    name: "Medical Braces",
    detail: "Alignment planned for the long term",
    image: "/images/assets/medical_braces.png",
    alt: "Tooth fitted with metal medical braces",
  },
  {
    slug: "retainers",
    name: "Retainers",
    detail: "Made to hold the result in place",
    image: "/images/assets/retainers.png",
    alt: "Clear retainer shaped to hold a smile in place",
  },
  {
    slug: "extractions",
    name: "Extractions",
    detail: "Careful removal in a calm visit",
    image: "/images/assets/extractions.png",
    alt: "Tooth prepared for a careful extraction",
  },
  {
    slug: "scaling-and-polishing",
    name: "Scaling and Polishing",
    detail: "A thorough clean and a smooth finish",
    image: "/images/assets/scaling_and_polishing.png",
    alt: "Tooth being scaled and polished",
    href: "/services/dental-scaling",
  },
  {
    slug: "cavity-treatment",
    name: "Cavity Treatment",
    detail: "Quiet repair that protects the tooth",
    image: "/images/assets/cavity_treatment.png",
    alt: "Tooth receiving cavity treatment",
  },
  {
    slug: "crowns",
    name: "Crowns",
    detail: "Strength and shape, restored",
    image: "/images/assets/crowns.png",
    alt: "Dental crown being seated onto a tooth",
  },
];

function tiktokPlayer(id: string) {
  return `https://www.tiktok.com/player/v1/${id}?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1&rel=0`;
}

export type FilmCaption = "retainer" | "process" | "facettes" | "veneers" | "hollywood" | "perfect" | "detail";

export const storyFilms: { src: string; caption: FilmCaption }[] = [
  { src: tiktokPlayer("7676940480810142996"), caption: "veneers" },
  { src: tiktokPlayer("7694297953707625749"), caption: "hollywood" },
];

export const serviceFilms: { src: string; caption: FilmCaption }[] = [
  { src: tiktokPlayer("7660604999604505876"), caption: "retainer" },
  { src: tiktokPlayer("7644514098629152020"), caption: "process" },
  { src: tiktokPlayer("7660102136008543508"), caption: "facettes" },
];

export const offerFilms: Record<OfferSlug, { src: string; caption: FilmCaption }[]> = {
  "teeth-whitening": [
    { src: tiktokPlayer("7702424030854286613"), caption: "perfect" },
    { src: tiktokPlayer("7694297953707625749"), caption: "hollywood" },
    { src: tiktokPlayer("7677891201751731476"), caption: "detail" },
  ],
  "composite-veneers": [
    { src: tiktokPlayer("7698321492609600788"), caption: "veneers" },
    { src: tiktokPlayer("7698611045430037780"), caption: "facettes" },
    { src: tiktokPlayer("7694297953707625749"), caption: "hollywood" },
  ],
  "dental-scaling": [
    { src: tiktokPlayer("7676940480810142996"), caption: "veneers" },
    { src: tiktokPlayer("7660604999604505876"), caption: "retainer" },
    { src: tiktokPlayer("7644514098629152020"), caption: "process" },
  ],
};

export const reviews = [
  {
    name: "Emily R.",
    initials: "ER",
    quote:
      "Kind, careful, and completely professional. I felt looked after from the moment I sat down.",
  },
  {
    name: "James L.",
    initials: "JL",
    quote:
      "They walked me through every step and made the visit feel simple. I left smiling for real.",
  },
  {
    name: "Sophia M.",
    initials: "SM",
    quote:
      "A calm, modern clinic. I would send anyone who wants thoughtful dental care to The Smile Lab.",
  },
  {
    name: "Amina K.",
    initials: "AK",
    quote:
      "My veneers look natural in person, and the appointment stayed gentle the whole way through.",
  },
  {
    name: "Daniel N.",
    initials: "DN",
    quote:
      "Whitening was straightforward and the result looks bright. I am glad I booked the visit.",
  },
];

export const dentistPoints = [
  "Patient-focused and gentle care",
  "Cosmetic smiles and everyday dentistry",
  "Committed to modern, evidence-based treatment",
];

export const stats = [
  { value: "10", label: "Treatments offered" },
  { value: "You", label: "At the heart of each visit" },
  { value: "Douala", label: "Bonaberi" },
];
