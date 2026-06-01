export type CityId =
  | "evora"
  | "lisbon"
  | "porto"
  | "rome"
  | "milan"
  | "madrid"
  | "barcelona";

export type City = {
  id: CityId;
  name: string;
  country: "Portugal" | "Italy" | "Spain";
  flag: string;
  tagline: string;
  priority: boolean;
  image: string;
};

export const cities: City[] = [
  {
    id: "evora",
    name: "Évora",
    country: "Portugal",
    flag: "🇵🇹",
    tagline: "Alentejo's UNESCO capital — our most detailed city",
    priority: true,
    image:
      "https://images.unsplash.com/photo-1591266065171-67d24834c4ce?w=800&q=80",
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    flag: "🇵🇹",
    tagline: "Capital of cafés, fado and miradouros",
    priority: true,
    image:
      "https://images.unsplash.com/photo-1513735492246-483525079686?w=800&q=80",
  },
  {
    id: "porto",
    name: "Porto",
    country: "Portugal",
    flag: "🇵🇹",
    tagline: "Riverside city of port wine and tiles",
    priority: true,
    image:
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
  },
  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    flag: "🇮🇹",
    tagline: "Ancient streets, modern trattorias",
    priority: false,
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
  },
  {
    id: "milan",
    name: "Milan",
    country: "Italy",
    flag: "🇮🇹",
    tagline: "Design, fashion and aperitivo culture",
    priority: false,
    image:
      "https://images.unsplash.com/photo-1520440229-6469a149ac59?w=800&q=80",
  },
  {
    id: "madrid",
    name: "Madrid",
    country: "Spain",
    flag: "🇪🇸",
    tagline: "Tapas, terraces and late-night life",
    priority: false,
    image:
      "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80",
  },
  {
    id: "barcelona",
    name: "Barcelona",
    country: "Spain",
    flag: "🇪🇸",
    tagline: "Modernist architecture by the sea",
    priority: false,
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80",
  },
];

export type PersonaId =
  | "anyone"
  | "student"
  | "tourist"
  | "remote_worker"
  | "parent"
  | "budget"
  | "luxury";

export type Persona = {
  id: PersonaId;
  label: string;
  emoji: string;
  description: string;
  bias: string; // hint for AI prompts
};

export const personas: Persona[] = [
  {
    id: "anyone",
    label: "Anyone",
    emoji: "👥",
    description: "Show balanced answers for everyone",
    bias: "general audience, balanced perspective",
  },
  {
    id: "student",
    label: "Student",
    emoji: "🎓",
    description: "Affordability, study spots, group-friendly",
    bias:
      "university student — care about price, Wi-Fi, study-friendly atmosphere, late hours, student discounts",
  },
  {
    id: "tourist",
    label: "Tourist",
    emoji: "🧳",
    description: "Authentic, English-friendly, easy to reach",
    bias:
      "tourist visiting for a few days — care about authenticity vs tourist traps, English-speaking staff, location, must-try local dishes",
  },
  {
    id: "remote_worker",
    label: "Remote worker",
    emoji: "💻",
    description: "Wi-Fi, power outlets, focus",
    bias:
      "digital nomad / remote worker — care about Wi-Fi speed, plugs, quiet, time you can sit, coffee quality",
  },
  {
    id: "parent",
    label: "Parent",
    emoji: "👨‍👩‍👧",
    description: "Kid-friendly, safe, accessible",
    bias:
      "parent with young kids — care about kid menus, high chairs, changing tables, noise tolerance, stroller access",
  },
  {
    id: "budget",
    label: "Budget-conscious",
    emoji: "💸",
    description: "Best value, no hidden costs",
    bias:
      "budget-conscious — care about price/value, no hidden fees, lunch specials, fair pricing",
  },
  {
    id: "luxury",
    label: "Luxury seeker",
    emoji: "✨",
    description: "Premium service, quality, atmosphere",
    bias:
      "luxury seeker — care about service quality, atmosphere, premium ingredients, exclusivity, attention to detail",
  },
];

export function getCity(id: CityId | string | null | undefined): City {
  return cities.find((c) => c.id === id) ?? cities[0];
}

export function getPersona(id: PersonaId | string | null | undefined): Persona {
  return personas.find((p) => p.id === id) ?? personas[0];
}
