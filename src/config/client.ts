export const client = {
  // Business Details
  name: "Luc Gardens",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Worthing.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07895 071799",
  email: "",
  website: "",

  // Location
  address: "Worthing",
  city: "Worthing",
  county: "",
  postcode: "",
  basedIn: "Worthing",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "4",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Mags L", rating: 5, text: "Luc recently transformed various parts of our garden to create lovely peaceful and hopefully low maintenance spaces. We had dead space where grass never thrived, now replaced with a gorgeous Japanese style water garden, a rejuvenated flower …  ", date: "7 months ago" },
    { name: "Colin Capelin", rating: 5, text: "Luc is the most knowledgeable designer I have met, helping us with our smallish garden immensely.  He has carefully taken the time to show us seasonal issues, soil type considerations,  colour by month, care and maintenance.  We know he has …  ", date: "4 years ago" },
    { name: "Joe Sobkowiak", rating: 5, text: "We have just finished our first project with Luc at Worthing Hospital and it has been a pleasure from start to finish. Nothing is too much trouble and Luc is very hands on and helpful. The Electrical spec was great and the ideas worked well. Hope to", date: "4 years ago" },
    { name: "Joan Taylor-Rowan", rating: 5, text: "Luc designed my first ever garden. Its my perfect garden, like a secret jewel, full of scented plants, climbers and nodding tulips.  He listens and understands what you are after.  Each time I go out there, I feel a sense of joy. ", date: "7 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Luc Gardens | Landscaper in Worthing",
    description: "Professional landscaper in Worthing. 5.0-star rated on Google. Call for a free quote.",
  },
};
