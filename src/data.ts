import type { Destination, Guide, Booking, Review, BookingRequest } from "./types"

export const destinations: Destination[] = [
  {
    id: "goree",
    name: "Gorée Island",
    description:
      "A UNESCO World Heritage Site off the coast of Dakar, Gorée Island is hauntingly beautiful — colonial architecture, bougainvillea-draped walls, and one of history's most significant sites of memory.",
    image:
      "https://images.unsplash.com/photo-1570651385727-84ef21168d93?w=800&h=600&fit=crop&auto=format",
    guidesCount: 12,
    priceFrom: 20000,
    languages: ["French", "English", "Wolof"],
    avgDuration: "3h",
    region: "Dakar",
  },
  {
    id: "dakar",
    name: "Dakar",
    description:
      "The vibrant capital of Senegal pulsates with energy — from the chaos of Sandaga market to the tranquil shores of Yoff beach, Dakar is a city of vivid contrasts and endless discovery.",
    image:
      "https://images.unsplash.com/photo-1657302699239-c350f0372260?w=800&h=600&fit=crop&auto=format",
    guidesCount: 28,
    priceFrom: 15000,
    languages: ["French", "English", "Wolof", "Spanish"],
    avgDuration: "4h",
    region: "Dakar",
  },
  {
    id: "lake-retba",
    name: "Lake Retba",
    description:
      "The legendary Pink Lake — Lac Retba owes its extraordinary strawberry hue to Dunaliella salinae algae. A surreal, otherworldly landscape just 35km from Dakar that must be seen to be believed.",
    image:
      "https://images.unsplash.com/photo-1780769028796-6e1cd433f75a?w=800&h=600&fit=crop&auto=format",
    guidesCount: 8,
    priceFrom: 18000,
    languages: ["French", "English", "Wolof"],
    avgDuration: "3h",
    region: "Thiès",
  },
  {
    id: "saint-louis",
    name: "Saint-Louis",
    description:
      "A UNESCO World Heritage city and former colonial capital, Saint-Louis enchants with Haussmann-style architecture, painted wooden balconies, and ancient bridges crossing the Senegal River.",
    image:
      "https://images.unsplash.com/photo-1780773485003-abd226e8dacc?w=800&h=600&fit=crop&auto=format",
    guidesCount: 15,
    priceFrom: 22000,
    languages: ["French", "English", "Arabic"],
    avgDuration: "5h",
    region: "Saint-Louis",
  },
  {
    id: "casamance",
    name: "Casamance",
    description:
      "Senegal's lush, verdant south is a world apart — dense mangroves, pristine beaches, ancient forests, and a culture rich in Diola tradition make Casamance the country's most extraordinary region.",
    image:
      "https://images.unsplash.com/photo-1528046652967-217fde4a4529?w=800&h=600&fit=crop&auto=format",
    guidesCount: 10,
    priceFrom: 25000,
    languages: ["French", "Diola", "English"],
    avgDuration: "6h",
    region: "Ziguinchor",
  },
]

export const guides: Guide[] = [
  {
    id: "g1",
    name: "Mamadou Diop",
    photo:
      "https://images.unsplash.com/photo-1764084052338-23a317e34ea1?w=400&h=400&fit=crop&auto=format",
    rating: 4.9,
    reviewCount: 94,
    tours: 128,
    languages: ["French", "English", "Wolof"],
    specialties: ["History", "Culture", "Architecture"],
    destinations: ["Gorée Island", "Dakar", "Saint-Louis"],
    price: 25000,
    bio: "I am a passionate historian and certified guide with 8 years exploring Senegal's most significant historic sites. My specialty is the history of Gorée Island and the colonial heritage of Dakar. I speak English, French, and Wolof fluently and adapt each tour to my guests' pace and interests. Every visit becomes a story.",
    available: true,
    verified: true,
    distance: "2.1 km",
    joinedYear: 2016,
  },
  {
    id: "g2",
    name: "Fatou Ndiaye",
    photo:
      "https://images.unsplash.com/photo-1764084051711-45a3b7c84c06?w=400&h=400&fit=crop&auto=format",
    rating: 4.8,
    reviewCount: 67,
    tours: 95,
    languages: ["French", "English", "Wolof", "Spanish"],
    specialties: ["Food", "Culture", "Markets"],
    destinations: ["Dakar", "Gorée Island"],
    price: 20000,
    bio: "Food and culture are my twin passions. As a native Dakaroise, I take visitors on culinary journeys through the markets, street food stalls, and hidden restaurants that only locals know. I also lead cultural tours through Dakar's vibrant art scene, music venues, and neighborhoods.",
    available: false,
    busyUntil: "16:00",
    verified: true,
    distance: "3.5 km",
    joinedYear: 2018,
  },
  {
    id: "g3",
    name: "Ibrahima Sarr",
    photo:
      "https://images.unsplash.com/photo-1758599543230-652cc6831d69?w=400&h=400&fit=crop&auto=format",
    rating: 4.7,
    reviewCount: 52,
    tours: 74,
    languages: ["French", "English", "Arabic", "Wolof"],
    specialties: ["Nature", "Wildlife", "Photography"],
    destinations: ["Casamance", "Lake Retba", "Bandia Reserve"],
    price: 30000,
    bio: "Nature guide and wildlife photographer with deep expertise in Casamance's delicate ecosystems and Senegal's national parks. I offer expert birding, wildlife tracking, and landscape photography tours for all levels. My goal is to connect you with Senegal's extraordinary wild spaces.",
    available: true,
    verified: true,
    distance: "5.2 km",
    joinedYear: 2019,
  },
  {
    id: "g4",
    name: "Aminata Fall",
    photo:
      "https://images.unsplash.com/photo-1780733062101-3831bb673f22?w=400&h=400&fit=crop&auto=format",
    rating: 4.9,
    reviewCount: 112,
    tours: 156,
    languages: ["French", "English", "Wolof", "Portuguese"],
    specialties: ["History", "Architecture", "Art"],
    destinations: ["Saint-Louis", "Dakar", "Gorée Island"],
    price: 28000,
    bio: "Trained architect and certified guide for 7 years, I lead immersive explorations of Saint-Louis' and Dakar's extraordinary architectural heritage. From colonial-era structures to contemporary Senegalese art, I bring buildings and spaces to life through their stories.",
    available: true,
    verified: true,
    distance: "1.8 km",
    joinedYear: 2017,
  },
]

export const reviews: Review[] = [
  {
    id: "r1",
    touristName: "Sophie Martin",
    touristPhoto:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    comment:
      "Mamadou was absolutely exceptional. His knowledge of Gorée Island's history is unparalleled and his storytelling made the experience deeply moving. I left with a completely new perspective on this place.",
    date: "2025-11-12",
    destination: "Gorée Island",
  },
  {
    id: "r2",
    touristName: "James Okafor",
    touristPhoto:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    comment:
      "Best tour experience I have ever had anywhere in the world. Mamadou speaks perfect English and his insights into Senegalese culture are simply fascinating. Worth every franc.",
    date: "2025-10-28",
    destination: "Dakar",
  },
  {
    id: "r3",
    touristName: "Camille Bernard",
    touristPhoto:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    rating: 4,
    comment:
      "Very knowledgeable and incredibly friendly guide. The Gorée tour was excellent. I would have loved slightly more time at the House of Slaves, but overall a wonderful experience.",
    date: "2025-10-05",
    destination: "Gorée Island",
  },
  {
    id: "r4",
    touristName: "Ahmed Hassan",
    touristPhoto:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    comment:
      "An exceptional cultural journey. Mamadou's passion for Senegalese history is contagious. Perfect pace, perfect information, perfect day in Dakar.",
    date: "2025-09-18",
    destination: "Gorée Island",
  },
]

export const bookings: Booking[] = [
  {
    id: "b1",
    destinationId: "goree",
    destinationName: "Gorée Island",
    destinationImage:
      "https://images.unsplash.com/photo-1570651385727-84ef21168d93?w=800&h=600&fit=crop&auto=format",
    guideId: "g1",
    guideName: "Mamadou Diop",
    guidePhoto:
      "https://images.unsplash.com/photo-1764084052338-23a317e34ea1?w=100&h=100&fit=crop&auto=format",
    date: "2025-12-15",
    time: "09:00",
    duration: "3h",
    people: 2,
    price: 25000,
    status: "confirmed",
    meetingPoint: "Dakar Ferry Terminal — Gate 3",
  },
  {
    id: "b2",
    destinationId: "dakar",
    destinationName: "Dakar City Tour",
    destinationImage:
      "https://images.unsplash.com/photo-1657302699239-c350f0372260?w=800&h=600&fit=crop&auto=format",
    guideId: "g2",
    guideName: "Fatou Ndiaye",
    guidePhoto:
      "https://images.unsplash.com/photo-1764084051711-45a3b7c84c06?w=100&h=100&fit=crop&auto=format",
    date: "2025-11-30",
    time: "10:00",
    duration: "4h",
    people: 3,
    price: 20000,
    status: "completed",
    meetingPoint: "Place de l'Indépendance, Dakar",
  },
  {
    id: "b3",
    destinationId: "lake-retba",
    destinationName: "Lake Retba",
    destinationImage:
      "https://images.unsplash.com/photo-1780769028796-6e1cd433f75a?w=800&h=600&fit=crop&auto=format",
    guideId: "g3",
    guideName: "Ibrahima Sarr",
    guidePhoto:
      "https://images.unsplash.com/photo-1758599543230-652cc6831d69?w=100&h=100&fit=crop&auto=format",
    date: "2025-10-12",
    time: "14:00",
    duration: "3h",
    people: 1,
    price: 30000,
    status: "cancelled",
    meetingPoint: "Lac Rose Parking Entrance",
  },
]

export const bookingRequests: BookingRequest[] = [
  {
    id: "req1",
    touristName: "Emma Thompson",
    touristPhoto:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format",
    destination: "Gorée Island",
    date: "2025-12-18",
    time: "09:00",
    people: 2,
    price: 25000,
    status: "pending",
  },
  {
    id: "req2",
    touristName: "Carlos Mendez",
    touristPhoto:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&auto=format",
    destination: "Gorée Island",
    date: "2025-12-20",
    time: "10:30",
    people: 4,
    price: 25000,
    status: "pending",
  },
  {
    id: "req3",
    touristName: "Yuki Tanaka",
    touristPhoto:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=100&h=100&fit=crop&auto=format",
    destination: "Dakar City Tour",
    date: "2025-12-22",
    time: "09:00",
    people: 2,
    price: 25000,
    status: "accepted",
  },
]
