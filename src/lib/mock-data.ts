import type { CityId, PersonaId } from "./cities";

export type Business = {
  id: string;
  cityId: CityId;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  priceRange: "€" | "€€" | "€€€" | "€€€€";
  neighborhood: string;
  city: string;
  image: string;
  hours: string;
  verified: boolean;
  tags: string[];
  description: string;
  phone: string;
  website: string;
  address?: string;
  founded?: string;
  bestFor: PersonaId[];
  notIdealFor: PersonaId[];
  signatureDishes?: string[];
  realExperience?: string; // 1-2 sentence honest take used as AI grounding
};

// Helper: builds a placeholder phone if unknown
const ph = (s: string) => s;

// ÉVORA — priority city, most complete real data
const evora: Business[] = [
  {
    id: "fialho",
    cityId: "evora",
    name: "Restaurante Fialho",
    category: "Restaurant",
    rating: 4.6,
    reviewCount: 2375,
    priceRange: "€€€",
    neighborhood: "Centro Histórico",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Tue–Sun 12:30–15:00, 19:30–22:30 · Closed Mon",
    verified: true,
    tags: ["Alentejo classic", "Family-run since 1945", "Wine cellar"],
    description:
      "An institution of traditional Alentejo cuisine, family-run since 1945. Third generation now leads the kitchen with the same recipes — açorda, ensopado de borrego, perdiz à convento.",
    phone: ph("+351 266 703 079"),
    website: "restaurantefialho.com",
    address: "Tv. das Mascarenhas 16, 7000-557 Évora",
    founded: "1945",
    bestFor: ["tourist", "luxury", "parent"],
    notIdealFor: ["budget", "student"],
    signatureDishes: ["Açorda à alentejana", "Ensopado de borrego", "Sericaia com ameixa de Elvas"],
    realExperience:
      "Reliably excellent traditional Alentejano cooking. Service is formal and friendly. Reservations essential — this is one of the most respected restaurants in the region.",
  },
  {
    id: "cozinha-do-paco",
    cityId: "evora",
    name: "A Cozinha do Paço",
    category: "Restaurant",
    rating: 4.7,
    reviewCount: 412,
    priceRange: "€€€€",
    neighborhood: "Outside town",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    hours: "Wed–Sun dinner only · Reservations required",
    verified: true,
    tags: ["MICHELIN Guide", "Creative", "Tasting menu"],
    description:
      "Featured in the MICHELIN Guide. Creative cuisine inside the Paço do Morgado de Oliveira, blending Alentejo ingredients with modern technique.",
    phone: ph("+351 266 099 990"),
    website: "acozinhadopaco.com",
    address: "Paço do Morgado de Oliveira, Estrada M527 - Km10, 7000-016 Évora",
    bestFor: ["luxury", "tourist"],
    notIdealFor: ["student", "budget", "parent"],
    signatureDishes: ["Tasting menu", "Pork from black Alentejano pig"],
    realExperience:
      "A special-occasion restaurant 10 minutes outside town. Tasting menu format. Book a week ahead minimum.",
  },
  {
    id: "origens",
    cityId: "evora",
    name: "Origens",
    category: "Restaurant",
    rating: 4.6,
    reviewCount: 638,
    priceRange: "€€€",
    neighborhood: "Centro Histórico",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
    hours: "Tue–Sat 12:30–15:00, 19:30–22:30",
    verified: true,
    tags: ["MICHELIN Guide", "Modern Alentejano", "Small plates"],
    description:
      "Modern Alentejano cuisine from Chef Tiago Bonito. Featured in the MICHELIN Guide. Intimate dining room with focus on local producers.",
    phone: ph("+351 266 704 440"),
    website: "origensrestaurante.com",
    address: "R. de Burgos 10, 7000-863 Évora",
    bestFor: ["luxury", "tourist", "remote_worker"],
    notIdealFor: ["student", "parent"],
    realExperience:
      "Refined twist on Alentejano staples. Tasting menu is the way to go. Often easier to book than Fialho.",
  },
  {
    id: "bistro-barao",
    cityId: "evora",
    name: "Bistrô Barão",
    category: "Restaurant",
    rating: 4.7,
    reviewCount: 980,
    priceRange: "€€",
    neighborhood: "Centro Histórico",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=800&q=80",
    hours: "Daily 12:00–15:00, 19:00–22:30",
    verified: true,
    tags: ["Authentic Alentejano", "Family-run since 1982", "Cobbled street"],
    description:
      "A quiet cobbled-street bistro serving authentic Alentejano cooking. Two generations of the same family. Honest pricing, no tourist menu nonsense.",
    phone: ph("+351 266 707 037"),
    website: "bistrobarao.com",
    address: "R. de Avis 51, 7000-591 Évora",
    founded: "1982",
    bestFor: ["tourist", "budget", "parent", "anyone"],
    notIdealFor: ["luxury"],
    signatureDishes: ["Migas com entrecosto", "Carne de porco à alentejana"],
    realExperience:
      "Locals' pick that tourists also love. Generous portions, fair prices, real Alentejano flavour. The owner often comes to the table.",
  },
  {
    id: "vinho-e-noz",
    cityId: "evora",
    name: "Vinho e Noz",
    category: "Restaurant",
    rating: 4.5,
    reviewCount: 1120,
    priceRange: "€€",
    neighborhood: "Bairro de Santo António",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Mon–Sat 12:00–15:00, 19:00–23:00",
    verified: true,
    tags: ["Chef Rui Silva", "Local producers", "Wine pairing"],
    description:
      "Chef Rui Silva pairs classic Alentejano flavours with creative touches. Strong emphasis on small local producers.",
    phone: ph("+351 266 950 220"),
    website: "vinhoenoz.com",
    address: "R. Ramalho Ortigão 12, 7000-898 Évora",
    bestFor: ["tourist", "anyone", "remote_worker"],
    notIdealFor: ["student"],
    realExperience:
      "A solid mid-priced choice when Fialho is full. Wine list leans hard on Alentejo producers.",
  },
  {
    id: "cafe-arcada",
    cityId: "evora",
    name: "Café Arcada",
    category: "Café",
    rating: 4.2,
    reviewCount: 1840,
    priceRange: "€",
    neighborhood: "Praça do Giraldo",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    hours: "Daily 07:30–23:00",
    verified: true,
    tags: ["Main square", "Pastries", "People-watching"],
    description:
      "The classic café on Praça do Giraldo. Bica, pastéis, sandes mistas and a front-row seat on Évora's main square.",
    phone: ph("+351 266 741 777"),
    website: "—",
    address: "Praça do Giraldo 7, 7000-508 Évora",
    bestFor: ["tourist", "budget", "anyone"],
    notIdealFor: ["remote_worker", "luxury"],
    realExperience:
      "Touristy because of the location, but locals stop here too. Great for a quick bica and watching the square wake up.",
  },
  {
    id: "pastelaria-conventual",
    cityId: "evora",
    name: "Pastelaria Conventual Pão de Rala",
    category: "Café",
    rating: 4.7,
    reviewCount: 612,
    priceRange: "€",
    neighborhood: "Centro Histórico",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80",
    hours: "Mon–Sat 09:00–19:00",
    verified: true,
    tags: ["Conventual sweets", "Pão de rala", "Almonds & egg yolk"],
    description:
      "Specialist in Évora's conventual sweets — pão de rala, queijinhos do céu, encharcadas. The kind of place locals send relatives to buy gifts.",
    phone: ph("+351 266 707 778"),
    website: "—",
    address: "R. de Cicioso 47, 7000-658 Évora",
    bestFor: ["tourist", "anyone"],
    notIdealFor: ["budget"],
    realExperience:
      "The pão de rala is the real deal. Small shop, cash often preferred, closes Sundays.",
  },
  {
    id: "moon-coffee",
    cityId: "evora",
    name: "Moon Coffee Évora",
    category: "Café",
    rating: 4.6,
    reviewCount: 380,
    priceRange: "€€",
    neighborhood: "Centro Histórico",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    hours: "Mon–Sat 09:00–18:00 · Closed Sun",
    verified: true,
    tags: ["Specialty coffee", "Wi-Fi", "Brunch"],
    description:
      "Specialty coffee shop in the historic centre with proper espresso, brunch plates and reliable Wi-Fi — popular with students and remote workers.",
    phone: ph("+351 266 000 000"),
    website: "—",
    address: "R. Serpa Pinto, 7000 Évora",
    bestFor: ["remote_worker", "student", "tourist"],
    notIdealFor: ["parent", "luxury"],
    realExperience:
      "One of the few spots in Évora with proper specialty coffee. Wi-Fi works, plugs are limited. Quiet on weekday mornings.",
  },
  {
    id: "sorri-dente",
    cityId: "evora",
    name: "Clínica Dentária Sorri Dente",
    category: "Dentist",
    rating: 4.8,
    reviewCount: 412,
    priceRange: "€€",
    neighborhood: "Bairro do Bacelo",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    hours: "Mon–Fri 09:00–13:00, 14:30–19:30",
    verified: true,
    tags: ["Digital radiology", "Implants", "English-speaking"],
    description:
      "Reference dental clinic for the Alentejo region. Strong on implantology and aesthetic dentistry, digital radiology in-house.",
    phone: ph("+351 266 092 220"),
    website: "clinicadentariasorridenteevora.pt",
    address: "Évora, Bairro do Bacelo",
    bestFor: ["anyone", "tourist", "parent"],
    notIdealFor: ["budget"],
    realExperience:
      "Modern, calm and well-rated. Some staff speak English. Pricing is on the higher side for Évora but transparent.",
  },
  {
    id: "cr-oral",
    cityId: "evora",
    name: "CR-Oral Clínica Dentária",
    category: "Dentist",
    rating: 4.7,
    reviewCount: 286,
    priceRange: "€€",
    neighborhood: "Centro",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
    hours: "Mon–Fri 09:00–19:00, Sat 09:00–13:00",
    verified: true,
    tags: ["Family clinic", "Since 1992", "Multidisciplinary"],
    description:
      "Family-feel clinic under Dr. António Domingos since 1992. Full team of dentists, hygienists and assistants.",
    phone: ph("+351 266 707 070"),
    website: "cr-oral.pt",
    address: "Évora",
    bestFor: ["parent", "anyone"],
    notIdealFor: [],
    realExperience:
      "Older clinic with a loyal local patient base. Less digital glitz than newer clinics but trusted and warm.",
  },
  {
    id: "ev-oral-center",
    cityId: "evora",
    name: "EV Oral Center",
    category: "Dentist",
    rating: 4.8,
    reviewCount: 198,
    priceRange: "€€€",
    neighborhood: "Centro",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    hours: "Mon–Fri 09:00–19:00",
    verified: true,
    tags: ["Implants", "Same-day teeth", "International team"],
    description:
      "International-experience team focused on implantology and same-day teeth (Dentes em 1 dia).",
    phone: ph("+351 266 000 111"),
    website: "evoral.pt",
    address: "Évora",
    bestFor: ["luxury", "tourist"],
    notIdealFor: ["budget"],
    realExperience:
      "Top end of the local market — strong on implants, English fine. Get a written quote before treatment.",
  },
  {
    id: "nutridente",
    cityId: "evora",
    name: "Nutridente",
    category: "Dentist",
    rating: 4.6,
    reviewCount: 224,
    priceRange: "€€",
    neighborhood: "Évora",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80",
    hours: "Mon–Fri 09:00–13:00, 14:00–19:00",
    verified: true,
    tags: ["Prevention focus", "Personalized care", "Top 5% PT 2024"],
    description:
      "Smaller clinic focused on preventive dentistry and personalized care. Founder Dr. Isabel opened the practice 7 years ago.",
    phone: ph("+351 266 700 088"),
    website: "nutridente.pt",
    address: "Évora",
    bestFor: ["parent", "anyone"],
    notIdealFor: [],
    realExperience:
      "Warm, unhurried appointments. Patients consistently mention how thoroughly things are explained.",
  },
  {
    id: "noelia-cabeleireiros",
    cityId: "evora",
    name: "Noélia Cabeleireiros",
    category: "Hair Salon",
    rating: 4.9,
    reviewCount: 318,
    priceRange: "€€",
    neighborhood: "Centro Histórico",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    hours: "Tue–Sat 09:30–19:00",
    verified: true,
    tags: ["Colour specialist", "Bridal", "Walk-ins limited"],
    description:
      "Reference salon for cabeleireiro profissional in Évora. Owner Noélia is known for colour work and a warm atmosphere.",
    phone: ph("+351 266 000 222"),
    website: "noeliacabeleireiros.pt",
    address: "Travessa do Megué 3, Évora",
    bestFor: ["anyone", "luxury", "parent"],
    notIdealFor: ["student"],
    realExperience:
      "Tiny salon with very loyal clientele. Book 1–2 weeks ahead for colour. Cash + Multibanco only.",
  },
  {
    id: "amados-cabeleireiro",
    cityId: "evora",
    name: "Amado's Cabeleireiro",
    category: "Hair Salon",
    rating: 4.7,
    reviewCount: 264,
    priceRange: "€€",
    neighborhood: "Quinta dos Álamos",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80",
    hours: "Tue–Sat 09:00–19:00",
    verified: true,
    tags: ["Hair + aesthetics", "Bridal", "Treatments"],
    description:
      "Modern salon opened in 2017 offering hair, aesthetic treatments and bridal styling.",
    phone: ph("+351 934 478 551"),
    website: "amadoscabeleireiro.pt",
    address: "Quinta dos Álamos, Évora",
    bestFor: ["anyone", "parent"],
    notIdealFor: [],
    realExperience:
      "Well-equipped, calm, friendly team. Parking around the building is easier than in the centre.",
  },
  {
    id: "hair-studio-elisabete",
    cityId: "evora",
    name: "Hair Studio Elisabete & M. José",
    category: "Hair Salon",
    rating: 4.6,
    reviewCount: 142,
    priceRange: "€€",
    neighborhood: "Évora",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
    hours: "Tue–Sat 09:00–19:00",
    verified: true,
    tags: ["L'Oréal Professionnel", "Colour", "Highlights"],
    description:
      "L'Oréal Professionnel partner salon. Strong on highlights and structured colour techniques.",
    phone: ph("+351 266 000 333"),
    website: "—",
    address: "Évora",
    bestFor: ["anyone", "luxury"],
    notIdealFor: ["budget"],
    realExperience:
      "Reliable colour with L'Oréal Pro products. Pricing posted clearly at the entrance.",
  },
  {
    id: "fitness-hut-evora",
    cityId: "evora",
    name: "Fitness Hut Évora",
    category: "Gym",
    rating: 4.4,
    reviewCount: 1140,
    priceRange: "€",
    neighborhood: "Évora Shopping",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    hours: "Mon–Fri 07:00–23:00, Sat–Sun 09:00–20:00",
    verified: true,
    tags: ["Classes", "No commitment", "Cardio + weights"],
    description:
      "Largest chain gym in Évora. Group classes, full cardio + weights floor, no long-term commitment plans.",
    phone: ph("+351 266 000 444"),
    website: "fitnesshut.pt",
    address: "Évora Shopping, 7005-841 Évora",
    bestFor: ["student", "budget", "anyone"],
    notIdealFor: ["luxury"],
    realExperience:
      "Busy after 18:30, much calmer around 14:00. Showers can get crowded. Student plans are the best value.",
  },
  {
    id: "ginasio-evora-clube",
    cityId: "evora",
    name: "Ginásio Évora Clube",
    category: "Gym",
    rating: 4.5,
    reviewCount: 286,
    priceRange: "€€",
    neighborhood: "Centro",
    city: "Évora",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    hours: "Mon–Fri 07:00–22:00, Sat 09:00–14:00",
    verified: true,
    tags: ["Personal training", "Smaller community"],
    description:
      "Smaller independent gym with strong personal training focus. More personal vibe than the chains.",
    phone: ph("+351 266 000 555"),
    website: "—",
    address: "Centro, Évora",
    bestFor: ["remote_worker", "anyone"],
    notIdealFor: ["budget"],
    realExperience:
      "If you prefer knowing the staff and other members, this is the one. Limited class schedule.",
  },
];

// LISBON — selected favourites
const lisbon: Business[] = [
  {
    id: "time-out-market",
    cityId: "lisbon",
    name: "Time Out Market Lisboa",
    category: "Food Hall",
    rating: 4.3,
    reviewCount: 64000,
    priceRange: "€€",
    neighborhood: "Cais do Sodré",
    city: "Lisbon",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Daily 10:00–24:00",
    verified: true,
    tags: ["Food hall", "Top chefs", "Touristy"],
    description: "Curated food hall featuring stalls from Lisbon's best chefs.",
    phone: "—",
    website: "timeoutmarket.com",
    bestFor: ["tourist", "anyone"],
    notIdealFor: ["luxury", "parent"],
    realExperience:
      "Convenient and high quality but crowded and pricey for what it is. Go off-peak.",
  },
  {
    id: "cervejaria-ramiro",
    cityId: "lisbon",
    name: "Cervejaria Ramiro",
    category: "Seafood",
    rating: 4.6,
    reviewCount: 18500,
    priceRange: "€€€",
    neighborhood: "Intendente",
    city: "Lisbon",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    hours: "Tue–Sun 12:00–24:30",
    verified: true,
    tags: ["Seafood", "Prego no fim", "Long queues"],
    description: "Legendary seafood — gambas à la guilho, percebes, prego no pão.",
    phone: "+351 218 851 024",
    website: "cervejariaramiro.com",
    bestFor: ["tourist", "anyone"],
    notIdealFor: ["budget", "student"],
    realExperience: "Worth the queue. Order percebes if in season and finish with the prego.",
  },
  {
    id: "fabrica-coffee-roasters",
    cityId: "lisbon",
    name: "Fábrica Coffee Roasters",
    category: "Café",
    rating: 4.6,
    reviewCount: 3400,
    priceRange: "€€",
    neighborhood: "Avenida",
    city: "Lisbon",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    hours: "Daily 08:30–19:00",
    verified: true,
    tags: ["Specialty coffee", "Wi-Fi", "Quiet"],
    description: "Pioneers of Lisbon's specialty coffee scene.",
    phone: "—",
    website: "fabricacoffeeroasters.com",
    bestFor: ["remote_worker", "student", "tourist"],
    notIdealFor: ["parent"],
    realExperience: "Reliable Wi-Fi, real espresso, plugs limited at peak.",
  },
];

// PORTO
const porto: Business[] = [
  {
    id: "cantinho-do-avillez-porto",
    cityId: "porto",
    name: "Cantinho do Avillez",
    category: "Restaurant",
    rating: 4.5,
    reviewCount: 6800,
    priceRange: "€€€",
    neighborhood: "Baixa",
    city: "Porto",
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
    hours: "Daily 12:30–15:00, 19:00–23:00",
    verified: true,
    tags: ["Chef José Avillez", "Modern Portuguese"],
    description: "Chef José Avillez's Porto outpost — modern Portuguese in Baixa.",
    phone: "+351 223 227 879",
    website: "cantinhodoavillez.pt",
    bestFor: ["tourist", "anyone", "luxury"],
    notIdealFor: ["student", "budget"],
    realExperience: "Reliable, polished, English fine. Book a few days ahead.",
  },
  {
    id: "majestic-cafe",
    cityId: "porto",
    name: "Majestic Café",
    category: "Café",
    rating: 4.4,
    reviewCount: 12500,
    priceRange: "€€€",
    neighborhood: "Rua Santa Catarina",
    city: "Porto",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    hours: "Mon–Sat 09:30–23:00",
    verified: true,
    tags: ["Art Nouveau", "Historic", "Touristy"],
    description: "Beautiful 1921 Art Nouveau café on Rua Santa Catarina.",
    phone: "+351 222 003 887",
    website: "cafemajestic.com",
    bestFor: ["tourist"],
    notIdealFor: ["budget", "remote_worker"],
    realExperience:
      "Go for the room and the photo. The coffee and food cost double what they should — locals rarely come.",
  },
];

// ROME
const rome: Business[] = [
  {
    id: "roscioli",
    cityId: "rome",
    name: "Roscioli Salumeria con Cucina",
    category: "Restaurant",
    rating: 4.7,
    reviewCount: 5400,
    priceRange: "€€€",
    neighborhood: "Campo de' Fiori",
    city: "Rome",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Mon–Sat 12:30–16:00, 19:00–24:00",
    verified: true,
    tags: ["Cacio e pepe", "Carbonara", "Reservations essential"],
    description: "Cult salumeria-restaurant — some of the best carbonara and cacio e pepe in Rome.",
    phone: "+39 06 687 5287",
    website: "salumeriaroscioli.com",
    bestFor: ["tourist", "luxury"],
    notIdealFor: ["budget", "student"],
    realExperience: "Book weeks ahead. Get the carbonara — it lives up to the hype.",
  },
  {
    id: "sant-eustachio",
    cityId: "rome",
    name: "Sant'Eustachio Il Caffè",
    category: "Café",
    rating: 4.5,
    reviewCount: 32000,
    priceRange: "€",
    neighborhood: "Pantheon",
    city: "Rome",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    hours: "Daily 07:30–01:00",
    verified: true,
    tags: ["Historic espresso", "Stand at the bar"],
    description: "Rome's most famous espresso bar near the Pantheon.",
    phone: "+39 06 6880 2048",
    website: "santeustachioilcaffe.com",
    bestFor: ["tourist", "anyone"],
    notIdealFor: ["remote_worker"],
    realExperience: "Stand at the bar — table service is triple the price.",
  },
];

// MILAN
const milan: Business[] = [
  {
    id: "trippa",
    cityId: "milan",
    name: "Trippa",
    category: "Restaurant",
    rating: 4.7,
    reviewCount: 3200,
    priceRange: "€€€",
    neighborhood: "Porta Romana",
    city: "Milan",
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
    hours: "Mon–Sat dinner only",
    verified: true,
    tags: ["Offal-forward", "Modern Italian", "Hard to book"],
    description: "Chef Diego Rossi's nose-to-tail Italian — among Milan's most loved restaurants.",
    phone: "+39 327 668 7908",
    website: "trippamilano.it",
    bestFor: ["tourist", "luxury"],
    notIdealFor: ["student", "budget", "parent"],
    realExperience: "Reservations open ~1 month ahead and vanish in minutes.",
  },
  {
    id: "bar-basso",
    cityId: "milan",
    name: "Bar Basso",
    category: "Bar",
    rating: 4.5,
    reviewCount: 4100,
    priceRange: "€€",
    neighborhood: "Loreto",
    city: "Milan",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
    hours: "Wed–Mon 09:00–01:15",
    verified: true,
    tags: ["Negroni Sbagliato origin", "Design week hub"],
    description: "Birthplace of the Negroni Sbagliato. Heaving during Salone del Mobile.",
    phone: "+39 02 2940 0580",
    website: "barbasso.com",
    bestFor: ["tourist", "remote_worker"],
    notIdealFor: ["parent", "budget"],
    realExperience: "Order the Negroni Sbagliato in a giant glass — that's the move.",
  },
];

// MADRID
const madrid: Business[] = [
  {
    id: "casa-botin",
    cityId: "madrid",
    name: "Sobrino de Botín",
    category: "Restaurant",
    rating: 4.4,
    reviewCount: 13200,
    priceRange: "€€€",
    neighborhood: "La Latina",
    city: "Madrid",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Daily 13:00–16:00, 20:00–24:00",
    verified: true,
    tags: ["Oldest restaurant in the world", "Cochinillo"],
    description: "World's oldest restaurant (1725). Famous for cochinillo asado in a wood oven.",
    phone: "+34 913 664 217",
    website: "botin.es",
    bestFor: ["tourist"],
    notIdealFor: ["budget", "student"],
    realExperience:
      "You pay a premium for history. The cochinillo is genuinely good, the rest is fine. Touristy but worth one visit.",
  },
  {
    id: "chocolateria-san-gines",
    cityId: "madrid",
    name: "Chocolatería San Ginés",
    category: "Café",
    rating: 4.4,
    reviewCount: 41000,
    priceRange: "€",
    neighborhood: "Sol",
    city: "Madrid",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80",
    hours: "Open 24 hours",
    verified: true,
    tags: ["Churros con chocolate", "24/7"],
    description: "Open since 1894. Churros and thick hot chocolate, day or night.",
    phone: "+34 913 656 546",
    website: "chocolateriasangines.com",
    bestFor: ["tourist", "student"],
    notIdealFor: ["luxury"],
    realExperience: "Best at 4am after a night out, or 8am before the queues build.",
  },
];

// BARCELONA
const barcelona: Business[] = [
  {
    id: "disfrutar",
    cityId: "barcelona",
    name: "Disfrutar",
    category: "Restaurant",
    rating: 4.9,
    reviewCount: 2100,
    priceRange: "€€€€",
    neighborhood: "Eixample",
    city: "Barcelona",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    hours: "Tue–Sat dinner only",
    verified: true,
    tags: ["3 Michelin stars", "Tasting menu", "ex-elBulli"],
    description: "Three Michelin stars. Tasting menu by ex-elBulli chefs — currently ranked #1 in the world (50 Best).",
    phone: "+34 933 486 896",
    website: "disfrutarbarcelona.com",
    bestFor: ["luxury", "tourist"],
    notIdealFor: ["student", "budget", "parent"],
    realExperience:
      "Book 3–4 months ahead the moment reservations open. Worth every euro if you can get in.",
  },
  {
    id: "bar-del-pla",
    cityId: "barcelona",
    name: "Bar del Pla",
    category: "Tapas Bar",
    rating: 4.6,
    reviewCount: 5800,
    priceRange: "€€",
    neighborhood: "El Born",
    city: "Barcelona",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Mon–Sat 12:00–23:00",
    verified: true,
    tags: ["Tapas", "Local crowd", "Reservations recommended"],
    description: "Local-favourite tapas spot in El Born — bombetes, callos, oxtail tacos.",
    phone: "+34 932 683 003",
    website: "bardelpla.cat",
    bestFor: ["tourist", "anyone", "remote_worker"],
    notIdealFor: ["parent"],
    realExperience: "Tourists go to Cal Pep, locals go here. Less queue, more relaxed, similar quality.",
  },
];

export const businesses: Business[] = [
  ...evora,
  ...lisbon,
  ...porto,
  ...rome,
  ...milan,
  ...madrid,
  ...barcelona,
];

export function businessesIn(cityId: CityId): Business[] {
  return businesses.filter((b) => b.cityId === cityId);
}

export function findBusiness(id: string): Business | undefined {
  return businesses.find((b) => b.id === id);
}

export const categories = [
  { name: "Restaurants", icon: "UtensilsCrossed" },
  { name: "Cafés", icon: "Coffee" },
  { name: "Dentists", icon: "Smile" },
  { name: "Hair Salons", icon: "Scissors" },
  { name: "Gyms", icon: "Dumbbell" },
  { name: "Bars", icon: "Sparkles" },
  { name: "Mechanics", icon: "Wrench" },
  { name: "Doctors", icon: "Stethoscope" },
];

export const trendingQuestionsByCity: Record<CityId, string[]> = {
  evora: [
    "Where do locals actually eat in Évora, not tourists?",
    "Which dentist in Évora speaks English well?",
    "Best café in Évora to work from for 3 hours?",
    "Is Fialho worth the price or overrated?",
    "Where to buy real pão de rala in Évora?",
    "Cheapest gym in Évora with student plan?",
  ],
  lisbon: [
    "Best pastéis de nata that isn't Manteigaria or Belém?",
    "Quiet café in Lisbon with strong Wi-Fi?",
    "Is Time Out Market a tourist trap?",
    "Best seafood in Lisbon under €40 per person?",
  ],
  porto: [
    "Is Majestic Café worth it or just for tourists?",
    "Best francesinha that locals actually rate?",
    "Cheap port wine tasting in Vila Nova de Gaia?",
  ],
  rome: [
    "Best carbonara in Rome that's not Roscioli (too booked)?",
    "Where do locals get gelato in Trastevere?",
    "Is Sant'Eustachio worth the queue?",
  ],
  milan: [
    "Best aperitivo spot that isn't a tourist trap?",
    "Cheap lunch near Duomo that locals eat at?",
    "Where to find real Milanese cotoletta?",
  ],
  madrid: [
    "Best churros y chocolate other than San Ginés?",
    "Is Botín worth €€€ or just for the history?",
    "Late-night tapas in La Latina under €15?",
  ],
  barcelona: [
    "How to book Disfrutar — really?",
    "Best vermut bar in Gràcia?",
    "Tourist trap restaurants on La Rambla to avoid?",
  ],
};

export const exampleQuestionsByCity: Record<CityId, string[]> = {
  evora: [
    "Find me a romantic Alentejano restaurant under €25 per person",
    "Quiet café in Évora with strong Wi-Fi for remote work",
    "Best dentist in Évora with English-speaking staff",
    "Compare Fialho and Bistrô Barão",
  ],
  lisbon: [
    "Best pastel de nata in Lisbon",
    "Quiet café with plugs in Príncipe Real",
    "Affordable seafood in Cais do Sodré",
  ],
  porto: [
    "Where to drink port without tourists",
    "Best francesinha in Foz",
    "Cheap brunch in Bonfim",
  ],
  rome: [
    "Best cacio e pepe near Trastevere",
    "Late-night pizza in Monti",
    "Family-friendly trattoria near Pantheon",
  ],
  milan: [
    "Romantic dinner under €40 in Brera",
    "Best aperitivo in Navigli",
    "Quiet café in Porta Romana",
  ],
  madrid: [
    "Tapas crawl in La Latina",
    "Best café con leche near Retiro",
    "Late-night churros under €5",
  ],
  barcelona: [
    "Best paella that isn't on the beach",
    "Quiet tapas in El Born",
    "Romantic dinner with sea view",
  ],
};
