export type Business = {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  neighborhood: string;
  city: string;
  image: string;
  hours: string;
  verified: boolean;
  tags: string[];
  description: string;
  phone: string;
  website: string;
};

export const businesses: Business[] = [
  {
    id: "luna-cuts",
    name: "Luna Hair Studio",
    category: "Hair Salon",
    rating: 4.9,
    reviewCount: 312,
    priceRange: "$$",
    neighborhood: "Mission District",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    hours: "Open until 8pm",
    verified: true,
    tags: ["Color specialist", "Balayage", "Walk-ins"],
    description: "Award-winning hair studio specializing in color and modern cuts.",
    phone: "(415) 555-0142",
    website: "lunahair.co",
  },
  {
    id: "ortega-dental",
    name: "Ortega Family Dental",
    category: "Dentist",
    rating: 4.8,
    reviewCount: 489,
    priceRange: "$$$",
    neighborhood: "Sunset",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    hours: "Open until 6pm",
    verified: true,
    tags: ["Accepts insurance", "Emergency care", "Cosmetic"],
    description: "Modern dental care for the whole family with same-day appointments.",
    phone: "(415) 555-0188",
    website: "ortegadental.com",
  },
  {
    id: "fog-city-fit",
    name: "Fog City Fitness",
    category: "Gym",
    rating: 4.7,
    reviewCount: 256,
    priceRange: "$$",
    neighborhood: "SoMa",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    hours: "Open 24 hours",
    verified: true,
    tags: ["24/7 access", "Personal training", "Classes"],
    description: "Boutique gym with personal trainers and group fitness classes.",
    phone: "(415) 555-0166",
    website: "fogcityfit.com",
  },
  {
    id: "tartine-corner",
    name: "Tartine Corner Cafe",
    category: "Restaurant",
    rating: 4.8,
    reviewCount: 1204,
    priceRange: "$$",
    neighborhood: "Hayes Valley",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    hours: "Open until 9pm",
    verified: true,
    tags: ["Breakfast", "Vegetarian", "Outdoor seating"],
    description: "Artisanal cafe serving fresh pastries and seasonal plates.",
    phone: "(415) 555-0120",
    website: "tartinecorner.com",
  },
  {
    id: "bayview-auto",
    name: "Bayview Auto Repair",
    category: "Mechanic",
    rating: 4.9,
    reviewCount: 178,
    priceRange: "$$",
    neighborhood: "Bayview",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1632823471565-1ecdf5c6da77?w=800&q=80",
    hours: "Open until 5pm",
    verified: true,
    tags: ["Honest pricing", "All makes", "Quick turnaround"],
    description: "Trusted independent mechanic, family-owned since 1998.",
    phone: "(415) 555-0177",
    website: "bayviewauto.com",
  },
  {
    id: "glow-skin",
    name: "Glow Skin Bar",
    category: "Beauty Salon",
    rating: 4.9,
    reviewCount: 421,
    priceRange: "$$$",
    neighborhood: "Marina",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
    hours: "Open until 7pm",
    verified: true,
    tags: ["Facials", "Microneedling", "Vegan products"],
    description: "Clean beauty skincare studio with custom facials.",
    phone: "(415) 555-0155",
    website: "glowskinbar.com",
  },
];

export const categories = [
  { name: "Hair Salons", icon: "Scissors", count: 1240 },
  { name: "Restaurants", icon: "UtensilsCrossed", count: 4820 },
  { name: "Dentists", icon: "Smile", count: 620 },
  { name: "Gyms", icon: "Dumbbell", count: 380 },
  { name: "Beauty", icon: "Sparkles", count: 980 },
  { name: "Mechanics", icon: "Wrench", count: 410 },
  { name: "Coffee", icon: "Coffee", count: 1180 },
  { name: "Doctors", icon: "Stethoscope", count: 720 },
];

export const trendingQuestions = [
  "How much is a women's haircut in the Mission?",
  "Which dentist accepts Delta Dental insurance?",
  "Best brunch spot in Hayes Valley open Sunday?",
  "Cheapest oil change near SoMa with same-day service?",
  "What time does Tartine Corner close on weekends?",
  "Which gym has the best 6am classes?",
];

export const exampleQuestions = [
  "How much is a women's haircut near me?",
  "Which dentist has the best reviews?",
  "What are the opening hours of this restaurant?",
  "Best mechanic for European cars under $200?",
];
