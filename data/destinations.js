export const destinations = [
  {
    name: "Goa",
    type: ["beach", "food", "family"],
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    intro: "Relaxed beaches, cafes, forts, and sunset-friendly evenings.",
    bestFor: "Beach, food, and couples",
    avgBudgetPerDay: 3200,
    avgTravelTime: "2.5 hr flight from major metros",
    localTransport: "Scooter rental, taxi, and airport cabs",
    places: [
      {
        name: "Baga Beach",
        fit: ["beach", "family", "food"],
        duration: "3 hrs",
        transport: "Taxi or rented scooter",
        transportCost: 300,
        spend: 900,
        bestTime: "8:00 AM to 11:00 AM",
        detail: "Beach walk, water activities, and cafe breakfast."
      },
      {
        name: "Fort Aguada",
        fit: ["heritage", "family", "nature"],
        duration: "2 hrs",
        transport: "Scooter or taxi",
        transportCost: 250,
        spend: 250,
        bestTime: "4:00 PM to 6:00 PM",
        detail: "Sea views, fort history, and sunset photography."
      },
      {
        name: "Fontainhas",
        fit: ["heritage", "food", "family"],
        duration: "2 hrs",
        transport: "Taxi or self-drive",
        transportCost: 250,
        spend: 500,
        bestTime: "10:00 AM to 12:00 PM",
        detail: "Colorful Latin quarter with local cafes and easy walks."
      },
      {
        name: "Palolem Beach",
        fit: ["nature", "luxury", "beach"],
        duration: "4 hrs",
        transport: "Cab or bike",
        transportCost: 500,
        spend: 1200,
        bestTime: "1:00 PM to sunset",
        detail: "Calmer beach stretch ideal for kayaking and lunch."
      }
    ]
  },
  {
    name: "Jaipur",
    type: ["heritage", "family", "food"],
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    intro: "Palaces, bazaars, architecture, and rich Rajasthani food.",
    bestFor: "Culture and architecture lovers",
    avgBudgetPerDay: 2800,
    avgTravelTime: "5 hr by road from Delhi or 1 hr flight",
    localTransport: "Auto, cab, and local sightseeing taxi",
    places: [
      {
        name: "Amber Fort",
        fit: ["heritage", "family", "luxury"],
        duration: "3 hrs",
        transport: "Taxi or bus",
        transportCost: 350,
        spend: 700,
        bestTime: "8:30 AM to 11:30 AM",
        detail: "Fort exploration, courtyards, and panoramic city views."
      },
      {
        name: "City Palace",
        fit: ["heritage", "family"],
        duration: "2 hrs",
        transport: "Auto or taxi",
        transportCost: 200,
        spend: 650,
        bestTime: "12:00 PM to 2:00 PM",
        detail: "Museum spaces, royal sections, and historic interiors."
      },
      {
        name: "Hawa Mahal",
        fit: ["heritage", "family"],
        duration: "1.5 hrs",
        transport: "Auto-rickshaw",
        transportCost: 150,
        spend: 250,
        bestTime: "9:00 AM to 10:30 AM",
        detail: "Iconic facade, quick walk-through, and old city markets."
      },
      {
        name: "Chokhi Dhani",
        fit: ["food", "family", "cultural"],
        duration: "4 hrs",
        transport: "Taxi",
        transportCost: 400,
        spend: 1400,
        bestTime: "6:00 PM onwards",
        detail: "Traditional food, folk performances, and village-style activities."
      }
    ]
  },
  {
    name: "Manali",
    type: ["nature", "adventure", "family"],
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    intro: "Snow views, river valleys, cafes, and mountain adventures.",
    bestFor: "Nature and adventure trips",
    avgBudgetPerDay: 3500,
    avgTravelTime: "10 to 12 hr road journey from Chandigarh",
    localTransport: "Private cab, bike rental, and shared taxi",
    places: [
      {
        name: "Solang Valley",
        fit: ["adventure", "nature", "family"],
        duration: "4 hrs",
        transport: "Shared cab or private taxi",
        transportCost: 500,
        spend: 1800,
        bestTime: "9:00 AM to 1:00 PM",
        detail: "Paragliding, ropeway, snow sports, and scenic views."
      },
      {
        name: "Hadimba Temple",
        fit: ["spiritual", "heritage", "family"],
        duration: "1.5 hrs",
        transport: "Auto or walk from town",
        transportCost: 150,
        spend: 150,
        bestTime: "8:00 AM to 9:30 AM",
        detail: "Peaceful temple stop inside cedar forest surroundings."
      },
      {
        name: "Old Manali",
        fit: ["food", "nature", "luxury"],
        duration: "3 hrs",
        transport: "Walk or taxi",
        transportCost: 120,
        spend: 800,
        bestTime: "4:00 PM to 7:00 PM",
        detail: "Cafe hopping, local shopping, and relaxed mountain vibe."
      },
      {
        name: "Vashisht Hot Springs",
        fit: ["family", "spiritual", "nature"],
        duration: "2 hrs",
        transport: "Taxi",
        transportCost: 200,
        spend: 250,
        bestTime: "11:00 AM to 1:00 PM",
        detail: "Short local outing with temple and spring visit."
      }
    ]
  },
  {
    name: "Kerala",
    type: ["nature", "luxury", "family"],
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    intro: "Backwaters, hill stations, spice gardens, and calm stays.",
    bestFor: "Slow travel and scenic family trips",
    avgBudgetPerDay: 4200,
    avgTravelTime: "2 to 4 hr flights plus local transfers",
    localTransport: "Private cab, ferry, and train",
    places: [
      {
        name: "Alleppey Backwaters",
        fit: ["nature", "luxury", "family"],
        duration: "5 hrs",
        transport: "Cab and houseboat transfer",
        transportCost: 650,
        spend: 2400,
        bestTime: "11:00 AM to sunset",
        detail: "Houseboat ride, village views, and relaxed meal on board."
      },
      {
        name: "Munnar Tea Gardens",
        fit: ["nature", "family", "luxury"],
        duration: "4 hrs",
        transport: "Cab",
        transportCost: 500,
        spend: 600,
        bestTime: "9:00 AM to 1:00 PM",
        detail: "Tea estate viewpoints, photo stops, and cool weather walks."
      },
      {
        name: "Fort Kochi",
        fit: ["heritage", "food", "family"],
        duration: "3 hrs",
        transport: "Cab or ferry",
        transportCost: 250,
        spend: 700,
        bestTime: "4:00 PM to 7:00 PM",
        detail: "Chinese nets, heritage streets, and seafood cafes."
      },
      {
        name: "Thekkady",
        fit: ["nature", "adventure", "family"],
        duration: "4 hrs",
        transport: "Cab",
        transportCost: 450,
        spend: 1000,
        bestTime: "7:00 AM to 11:00 AM",
        detail: "Wildlife, boating, spice market visits, and forest views."
      }
    ]
  },
  {
    name: "Varanasi",
    type: ["spiritual", "heritage", "food"],
    image:
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80",
    intro: "Ghats, temple culture, sacred experiences, and old-city food.",
    bestFor: "Spiritual and heritage travel",
    avgBudgetPerDay: 2400,
    avgTravelTime: "1.5 hr flight from Delhi or overnight train",
    localTransport: "Auto, e-rickshaw, and boat ride",
    places: [
      {
        name: "Dashashwamedh Ghat",
        fit: ["spiritual", "family", "heritage"],
        duration: "2 hrs",
        transport: "Walk or e-rickshaw",
        transportCost: 100,
        spend: 200,
        bestTime: "5:30 PM to 7:30 PM",
        detail: "Attend Ganga Aarti and enjoy the main riverside atmosphere."
      },
      {
        name: "Kashi Vishwanath Corridor",
        fit: ["spiritual", "heritage"],
        duration: "2 hrs",
        transport: "Walk from old city drop point",
        transportCost: 120,
        spend: 250,
        bestTime: "6:00 AM to 8:00 AM",
        detail: "Temple visit with structured corridor access and darshan planning."
      },
      {
        name: "Sunrise Boat Ride",
        fit: ["spiritual", "nature", "family"],
        duration: "1.5 hrs",
        transport: "Local boat",
        transportCost: 300,
        spend: 400,
        bestTime: "5:15 AM to 6:45 AM",
        detail: "Classic early-morning ghat circuit and photography moments."
      },
      {
        name: "Kachori Gali",
        fit: ["food", "family"],
        duration: "1.5 hrs",
        transport: "Walk",
        transportCost: 0,
        spend: 250,
        bestTime: "8:00 AM to 9:30 AM",
        detail: "Street breakfast stop with local sweets and snacks."
      }
    ]
  },
  {
    name: "Udaipur",
    type: ["luxury", "heritage", "family"],
    image:
      "https://images.unsplash.com/photo-1599661046827-dacde6976549?auto=format&fit=crop&w=1200&q=80",
    intro: "Lakeside palaces, boat rides, romantic evenings, and heritage hotels.",
    bestFor: "Luxury and scenic heritage travel",
    avgBudgetPerDay: 3600,
    avgTravelTime: "1 hr flight from Delhi plus local transfer",
    localTransport: "Cab, auto, and boating transfer",
    places: [
      {
        name: "City Palace Udaipur",
        fit: ["heritage", "luxury", "family"],
        duration: "3 hrs",
        transport: "Cab or auto",
        transportCost: 250,
        spend: 850,
        bestTime: "10:00 AM to 1:00 PM",
        detail: "Large palace complex, museum visit, and lake-facing views."
      },
      {
        name: "Lake Pichola Boat Ride",
        fit: ["luxury", "nature", "family"],
        duration: "1.5 hrs",
        transport: "Cab to jetty",
        transportCost: 200,
        spend: 900,
        bestTime: "5:00 PM to 6:30 PM",
        detail: "Sunset boating with iconic city and palace panorama."
      },
      {
        name: "Saheliyon Ki Bari",
        fit: ["family", "nature"],
        duration: "1 hr",
        transport: "Auto",
        transportCost: 120,
        spend: 150,
        bestTime: "9:00 AM to 10:00 AM",
        detail: "Quick garden walk with fountains and peaceful atmosphere."
      },
      {
        name: "Bagore Ki Haveli",
        fit: ["heritage", "cultural", "family"],
        duration: "2 hrs",
        transport: "Auto or walk",
        transportCost: 120,
        spend: 450,
        bestTime: "7:00 PM to 9:00 PM",
        detail: "Evening cultural show with traditional Rajasthani performances."
      }
    ]
  }
];

export const destinationGuides = {
  Goa: {
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80"
    ],
    stays: [
      { name: "Taj Cidade de Goa", vibe: "Seafront luxury stay near Dona Paula" },
      { name: "Grand Hyatt Goa", vibe: "Resort-style stay for families and longer breaks" },
      { name: "Fairfield by Marriott Goa Anjuna", vibe: "Comfortable mid-range stay near North Goa hotspots" }
    ],
    restaurants: [
      { name: "Martin's Corner", reason: "Popular for seafood and classic Goan flavours" },
      { name: "Pousada by the Beach", reason: "Relaxed beachside dining with local dishes" },
      { name: "Vinayak Family Restaurant", reason: "A reliable pick for traditional fish thali and local plates" }
    ],
    foods: ["Goan fish curry rice", "Prawn balchao", "Pork vindaloo", "Bebinca"],
    culture: [
      "Walk through Fontainhas for Goa's Indo-Portuguese character",
      "Try live music evenings and local beach shack culture",
      "Explore old churches, forts, and local markets for heritage detail"
    ]
  },
  Jaipur: {
    gallery: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=1200&q=80"
    ],
    stays: [
      { name: "Rambagh Palace", vibe: "Iconic royal luxury stay" },
      { name: "ITC Rajputana", vibe: "Upscale stay with strong Rajasthani design feel" },
      { name: "Trident Jaipur", vibe: "Comfortable premium stay close to major sights" }
    ],
    restaurants: [
      { name: "Bar Palladio", reason: "Stylish dining with a memorable Jaipur setting" },
      { name: "Handi Restaurant", reason: "Known for classic Rajasthani and North Indian plates" },
      { name: "Peacock Rooftop Restaurant", reason: "Good for a laid-back meal with heritage-city atmosphere" }
    ],
    foods: ["Dal baati churma", "Pyaaz kachori", "Laal maas", "Ghewar"],
    culture: [
      "See folk dance, puppet shows, and music in heritage spaces",
      "Browse Johari Bazaar and Bapu Bazaar for jewellery, textiles, and crafts",
      "Try block-printing, blue pottery, and old-city food walks"
    ]
  },
  Manali: {
    gallery: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?auto=format&fit=crop&w=1200&q=80"
    ],
    stays: [
      { name: "The Himalayan", vibe: "Boutique luxury with a mountain-retreat feel" },
      { name: "Span Resort & Spa", vibe: "Riverfront resort for quieter scenic stays" },
      { name: "Snow Valley Resorts", vibe: "Popular family-friendly option near town" }
    ],
    restaurants: [
      { name: "Johnson's Cafe", reason: "Well-known pick for trout and cafe-style dining" },
      { name: "Cafe 1947", reason: "A favorite for music, riverside vibe, and casual meals" },
      { name: "Renaissance Manali", reason: "Often recommended in Old Manali for relaxed food stops" }
    ],
    foods: ["Siddu", "Trout dishes", "Madra", "Babru"],
    culture: [
      "Visit temples and monasteries to experience local Himalayan traditions",
      "Explore Old Manali's cafe culture and handmade craft shops",
      "Look for Kullu shawls, local woollens, and mountain food traditions"
    ]
  },
  Kerala: {
    gallery: [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595815771614-ade50173947d?auto=format&fit=crop&w=1200&q=80"
    ],
    stays: [
      { name: "Brunton Boatyard", vibe: "Heritage waterfront stay in Fort Kochi" },
      { name: "Kumarakom Lake Resort", vibe: "Backwater luxury with strong Kerala character" },
      { name: "Coconut Lagoon", vibe: "Quiet backwater resort for slow travel" }
    ],
    restaurants: [
      { name: "Paragon Restaurant", reason: "A strong pick for Malabar flavours and biryani" },
      { name: "Dhe Puttu", reason: "Good for local-style Kerala comfort food" },
      { name: "Grand Pavilion", reason: "Reliable option for trying multiple Kerala classics" }
    ],
    foods: ["Kerala sadya", "Appam with stew", "Karimeen pollichathu", "Malabar biryani"],
    culture: [
      "Watch Kathakali or Kalaripayattu performances",
      "Experience backwater life, houseboats, and spice-market culture",
      "Try Ayurvedic wellness traditions and local handicrafts"
    ]
  },
  Varanasi: {
    gallery: [
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80"
    ],
    stays: [
      { name: "Taj Ganges, Varanasi", vibe: "Well-known full-service premium stay" },
      { name: "BrijRama Palace", vibe: "Heritage stay with direct riverfront appeal" },
      { name: "Guleria Kothi", vibe: "Smaller heritage-style stay near the ghats" }
    ],
    restaurants: [
      { name: "Kashi Chat Bhandar", reason: "Popular stop for classic local street food" },
      { name: "Brown Bread Bakery", reason: "A familiar traveler-friendly option in the old city" },
      { name: "Baati Chokha", reason: "Good for hearty North Indian and Banarasi-style meals" }
    ],
    foods: ["Kachori sabzi", "Tamatar chaat", "Banarasi paan", "Malaiyyo in winter"],
    culture: [
      "Attend the evening Ganga Aarti and take an early morning boat ride",
      "Explore Banarasi silk weaving and local handloom traditions",
      "Listen for the city's classical music and temple-bell soundscape"
    ]
  },
  Udaipur: {
    gallery: [
      "https://images.unsplash.com/photo-1599661046827-dacde6976549?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599661912051-1c1d90d1af56?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80"
    ],
    stays: [
      { name: "Taj Lake Palace", vibe: "Signature lakefront luxury stay" },
      { name: "Trident Udaipur", vibe: "Comfortable premium resort close to the lake area" },
      { name: "Fateh Prakash Palace", vibe: "Heritage-style palace stay for a royal feel" }
    ],
    restaurants: [
      { name: "Ambrai", reason: "Loved for lake views and a classic Udaipur dinner setting" },
      { name: "Upre by 1559 AD", reason: "Rooftop dining with strong city and lake visuals" },
      { name: "Khamma Ghani", reason: "A good stop for traditional Rajasthani food and performances" }
    ],
    foods: ["Dal baati churma", "Gatte ki sabzi", "Laal maas", "Mirchi bada"],
    culture: [
      "Watch Mewar folk dance and evening cultural performances",
      "Explore miniature painting shops and old-city craft lanes",
      "Take a Lake Pichola boat ride for Udaipur's signature atmosphere"
    ]
  }
};
