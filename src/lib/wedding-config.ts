export const WEDDING_CONFIG = {
  groomName: "Tobechukwu",
  brideName: "Nnena",
  displayNames: "TOBECHUKWU & NNENA",
  initials: {
    first: "T",
    second: "N",
  },
  tagline: "FOREVER BEGINS",
  date: "January 16, 2027",
  location: "Abuja, Nigeria",
  venueName: "Decency Event Center",
  venueAddress: "Kubwa Zone 7, Abuja",
  churchName: "Light Nation Church, Utako Abuja",
  dressCode: "Formal / Wine, Champagne & Ivory",
  heroImage: "/images/couple-hero.jpg",
  story: {
    heading: "OUR STORY",
    subheading: "It's a Forever Thing",
    paragraphs: [
      "What began as an unexpected conversation between two souls soon blossomed into an unbreakable bond. From late-night talks filled with laughter to quiet moments of unwavering support, Tobechukwu and Nnena discovered in each other a home, a best friend, and a lifelong partner.",
      "Through every season of growth, shared dreams, and joyful milestones, their love has only deepened. Now, surrounded by cherished family and friends, they invite you to celebrate the beginning of their forever.",
    ],
  },
  schedule: [
    {
      time: "11:00 AM",
      title: "Church Ceremony",
      detail: "Sacred vows and exchange of rings at Light Nation Church, Utako Abuja.",
    },
    {
      time: "1:30 PM",
      title: "Cocktail Hour & Portraits",
      detail: "Champagne toast, light bites, and family portraits ahead of the grand reception.",
    },
    {
      time: "3:00 PM",
      title: "Reception & Dinner",
      detail: "Grand entrance, culinary dining, toasts, and dancing at Decency Event Center, Kubwa Zone 7, Abuja.",
    },
  ],
  weddingParty: [
    { name: "Okoli Collins", role: "Best Man" },
    { name: "Obasi Rose Ebube", role: "Maid of Honor" },
    { name: "Victor Nnedinma Oluchukwu", role: "Bridesmaid" },
    { name: "Ezinne Alex", role: "Bridesmaid" },
    { name: "Gift Ejike", role: "Bridesmaid" },
  ],
  accommodations: [
    {
      name: "Transcorp Hilton Abuja",
      distance: "Central Abuja",
      note: "Luxury rooms with convenient access to Utako and Kubwa.",
    },
    {
      name: "Bon Hotel Stratton Asokoro",
      distance: "Abuja FCT",
      note: "Comfortable guest suites ideal for out-of-town family and friends.",
    },
  ],
  hostPin: process.env.HOST_ADMIN_PIN || "2026",
};
