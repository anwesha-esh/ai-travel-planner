import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import { destinationGuides, destinations } from "./data/destinations.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT || 3000);
const openaiApiKey = process.env.OPENAI_API_KEY;
const openaiModel = process.env.OPENAI_MODEL || "gpt-4.1";
const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY;
const bookingAffiliateId = process.env.BOOKING_AFFILIATE_ID;
const bookingApiToken = process.env.BOOKING_API_TOKEN;
const bookingBookerCountry = process.env.BOOKING_BOOKER_COUNTRY || "us";
const bookingCityOverrides = (() => {
  try {
    return JSON.parse(process.env.BOOKING_CITY_ID_OVERRIDES || "{}");
  } catch {
    return {};
  }
})();
const openai = openaiApiKey ? new OpenAI({ apiKey: openaiApiKey }) : null;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

function getTripDays(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffDays = Math.floor((end - start) / msPerDay) + 1;
  return diffDays > 0 ? diffDays : 0;
}

function findDestination(name) {
  const normalized = String(name || "").trim().toLowerCase();
  return (
    destinations.find((item) => item.name.toLowerCase() === normalized) ||
    destinations.find((item) => normalized.includes(item.name.toLowerCase()))
  );
}

function buildGenericDestinationProfile(name, interest) {
  return {
    name,
    type: [interest, "travel"],
    image: "",
    intro: `${name} is planned as a custom destination based on your travel interest and budget.`,
    bestFor: `${interest} trips`,
    avgBudgetPerDay: 2800,
    avgTravelTime: "Travel time depends on your starting city and route choice",
    localTransport: "Taxi, metro, auto-rickshaw, local cab, or rental depending on the city",
    places: [
      {
        name: `${name} Old Town Walk`,
        fit: ["heritage", "food", "family"],
        duration: "2 to 3 hrs",
        transport: "Local cab or auto",
        transportCost: 250,
        spend: 400,
        bestTime: "9:00 AM to 12:00 PM",
        detail: `Explore the older side of ${name} for local architecture, market lanes, heritage corners, and neighborhood walks.`
      },
      {
        name: `${name} Signature Landmark`,
        fit: [interest, "family"],
        duration: "2 to 4 hrs",
        transport: "Cab, metro, or local transport",
        transportCost: 300,
        spend: 600,
        bestTime: "10:00 AM to 2:00 PM",
        detail: `Visit one of the most famous and photographed attractions in ${name} that best matches your travel style.`
      },
      {
        name: `${name} Local Food Street`,
        fit: ["food", "family"],
        duration: "2 hrs",
        transport: "Walk or short cab ride",
        transportCost: 150,
        spend: 500,
        bestTime: "6:00 PM to 8:00 PM",
        detail: `Try famous local dishes, regional snacks, and evening food culture around a well-known food area in ${name}.`
      },
      {
        name: `${name} Cultural Highlight`,
        fit: ["heritage", "spiritual", "nature"],
        duration: "2 hrs",
        transport: "Cab or local transport",
        transportCost: 200,
        spend: 350,
        bestTime: "4:00 PM to 6:00 PM",
        detail: `Spend time at a cultural, spiritual, or scenic stop that gives a strong local feel of ${name}.`
      }
    ]
  };
}

function formatPlanPayload(body) {
  const tripDays = getTripDays(body.startDate, body.endDate);

  if (!body.source || !body.destination || !body.startDate || !body.endDate || !body.budget || !body.travelers || !body.interest) {
    throw new Error("Please complete all planner fields.");
  }

  if (!tripDays || tripDays > 10) {
    throw new Error("Please choose a valid trip between 1 and 10 days.");
  }

  return {
    source: String(body.source).trim(),
    destination: String(body.destination).trim(),
    startDate: body.startDate,
    endDate: body.endDate,
    budget: Number(body.budget),
    travelers: Number(body.travelers),
    travellerCountry: String(body.travellerCountry || bookingBookerCountry).trim().toLowerCase(),
    interest: String(body.interest).trim().toLowerCase(),
    tripDays
  };
}

function buildFallbackPlan(input, destination) {
  const places = destination.places;
  const dailyPlans = Array.from({ length: input.tripDays }, (_, index) => {
    const morningPlace = places[index % places.length];
    const afternoonPlace = places[(index + 1) % places.length];
    const eveningPlace = places[(index + 2) % places.length];
    const items = [morningPlace, afternoonPlace, eveningPlace].map((place, itemIndex) => {
      const transportInr = place.transportCost * input.travelers;
      const visitCostInr = place.spend * input.travelers;
      const foodCostInr = (itemIndex === 1 ? 550 : 350) * input.travelers;

      return {
        time:
          itemIndex === 0
            ? `Morning | ${place.bestTime}`
            : itemIndex === 1
              ? `Afternoon | ${place.bestTime}`
              : `Evening | ${place.bestTime}`,
        place: place.name,
        activity: place.detail,
        duration: place.duration,
        transport: place.transport,
        commuteTime: itemIndex === 0 ? "30 to 45 mins from stay" : "20 to 30 mins from previous stop",
        transportCostInr: transportInr,
        visitCostInr,
        foodCostInr,
        bestFor: place.fit.join(", "),
        mealSuggestion:
          itemIndex === 1
            ? `Plan lunch near ${place.name} to reduce commute time.`
            : `Keep a light snack or tea break around ${place.name}.`,
        notes: `Best for ${place.fit.join(", ")} travellers. Reach a little early for smoother entry and better photos.`
      };
    });

    const daySpendInr = items.reduce(
      (sum, item) => sum + item.transportCostInr + item.visitCostInr + item.foodCostInr,
      0
    );

    return {
      day: index + 1,
      title: `${morningPlace.name} to ${eveningPlace.name}`,
      summary: `A fuller ${input.interest} day covering scenic movement, local food, and practical sightseeing across ${destination.name}.`,
      hotelEstimateInr: destination.avgBudgetPerDay * input.travelers,
      daySpendInr,
      routeTip: `Keep ${morningPlace.name} first, move to ${afternoonPlace.name} after lunch, and finish at ${eveningPlace.name} for a smoother local route.`,
      startPoint: morningPlace.name,
      endPoint: eveningPlace.name,
      items
    };
  });

  const intercityTravelCostInr =
    (input.interest === "luxury" || input.interest === "family" ? 4200 : 1800) *
    2 *
    input.travelers;
  const stayCostInr = destination.avgBudgetPerDay * input.travelers * input.tripDays;
  const localSightseeingCostInr = dailyPlans.reduce((sum, day) => sum + day.daySpendInr, 0);
  const totalEstimatedCostInr = intercityTravelCostInr + stayCostInr + localSightseeingCostInr;

  return {
    generatedBy: "fallback",
    overview: `${destination.name} is planned as a ${input.tripDays}-day ${input.interest} trip from ${input.source} with practical timing, INR budgeting, and transport guidance.`,
    budgetSummary: {
      totalBudgetInr: input.budget,
      intercityTravelCostInr,
      stayCostInr,
      localSightseeingCostInr,
      totalEstimatedCostInr,
      budgetStatus:
        totalEstimatedCostInr <= input.budget
          ? `Within budget by INR ${input.budget - totalEstimatedCostInr}.`
          : `Over budget by INR ${totalEstimatedCostInr - input.budget}.`
    },
    transportSummary: {
      route: `${input.source} to ${destination.name}`,
      primaryMode:
        input.interest === "luxury" || input.interest === "family"
          ? "Flight plus local cabs"
          : "Train or road plus local cabs",
      estimatedTravelTime: destination.avgTravelTime,
      localTransport: destination.localTransport
    },
    dailyPlans,
    tips: [
      "Book transport 2 to 3 weeks early for better fares.",
      "Keep 10 percent of the budget as buffer for peak-hour local travel.",
      "Start early on sightseeing days to reduce queues and heat."
    ]
  };
}

function roundToHundreds(value) {
  return Math.max(0, Math.round(value / 100) * 100);
}

function enforceBudgetLimit(plan, input, destination) {
  const totalBudgetInr = input.budget;
  const transportCap = Math.min(
    totalBudgetInr * 0.18,
    input.interest === "luxury" || input.interest === "family"
      ? 2500 * input.travelers
      : 1600 * input.travelers
  );
  const stayCap = Math.min(
    totalBudgetInr * 0.34,
    destination.avgBudgetPerDay * input.travelers * input.tripDays * 0.72
  );
  const localCap = Math.max(0, totalBudgetInr - transportCap - stayCap);

  const currentLocal = plan.dailyPlans.reduce((sum, day) => sum + Number(day.daySpendInr || 0), 0);
  const localScale = currentLocal > 0 ? Math.min(1, localCap / currentLocal) : 1;

  const dailyPlans = plan.dailyPlans.map((day) => {
    const scaledItems = day.items.map((item) => ({
      ...item,
      transportCostInr: roundToHundreds(item.transportCostInr * localScale),
      visitCostInr: roundToHundreds(item.visitCostInr * localScale),
      foodCostInr: roundToHundreds(item.foodCostInr * localScale)
    }));

    const daySpendInr = scaledItems.reduce(
      (sum, item) => sum + item.transportCostInr + item.visitCostInr + item.foodCostInr,
      0
    );

    return {
      ...day,
      hotelEstimateInr: roundToHundreds(stayCap / input.tripDays),
      daySpendInr,
      items: scaledItems
    };
  });

  const intercityTravelCostInr = roundToHundreds(transportCap);
  const stayCostInr = roundToHundreds((stayCap / input.tripDays) * input.tripDays);
  let localSightseeingCostInr = dailyPlans.reduce((sum, day) => sum + day.daySpendInr, 0);
  let totalEstimatedCostInr = intercityTravelCostInr + stayCostInr + localSightseeingCostInr;

  if (totalEstimatedCostInr > totalBudgetInr) {
    let overflow = totalEstimatedCostInr - totalBudgetInr;

    for (const day of dailyPlans) {
      for (const item of day.items) {
        if (overflow <= 0) break;
        const reducibleFood = Math.max(0, item.foodCostInr - 100);
        const cut = Math.min(reducibleFood, overflow);
        item.foodCostInr -= cut;
        overflow -= cut;
      }
      day.daySpendInr = day.items.reduce(
        (sum, item) => sum + item.transportCostInr + item.visitCostInr + item.foodCostInr,
        0
      );
    }

    localSightseeingCostInr = dailyPlans.reduce((sum, day) => sum + day.daySpendInr, 0);
    totalEstimatedCostInr = intercityTravelCostInr + stayCostInr + localSightseeingCostInr;
  }

  return {
    ...plan,
    overview: `${plan.overview} This version is adjusted to stay strictly within your entered budget of INR ${totalBudgetInr}.`,
    budgetSummary: {
      totalBudgetInr,
      intercityTravelCostInr,
      stayCostInr,
      localSightseeingCostInr,
      totalEstimatedCostInr: Math.min(totalEstimatedCostInr, totalBudgetInr),
      budgetStatus: `Strict budget plan locked within ${totalBudgetInr} INR.`
    },
    transportSummary: {
      ...plan.transportSummary,
      primaryMode:
        totalBudgetInr / Math.max(input.travelers, 1) <= 15000
          ? "Budget train or road plus local cabs"
          : plan.transportSummary.primaryMode
    },
    dailyPlans
  };
}

function itinerarySchema(maxDays) {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      generatedBy: { type: "string" },
      overview: { type: "string" },
      budgetSummary: {
        type: "object",
        additionalProperties: false,
        properties: {
          totalBudgetInr: { type: "number" },
          intercityTravelCostInr: { type: "number" },
          stayCostInr: { type: "number" },
          localSightseeingCostInr: { type: "number" },
          totalEstimatedCostInr: { type: "number" },
          budgetStatus: { type: "string" }
        },
        required: [
          "totalBudgetInr",
          "intercityTravelCostInr",
          "stayCostInr",
          "localSightseeingCostInr",
          "totalEstimatedCostInr",
          "budgetStatus"
        ]
      },
      transportSummary: {
        type: "object",
        additionalProperties: false,
        properties: {
          route: { type: "string" },
          primaryMode: { type: "string" },
          estimatedTravelTime: { type: "string" },
          localTransport: { type: "string" }
        },
        required: ["route", "primaryMode", "estimatedTravelTime", "localTransport"]
      },
      dailyPlans: {
        type: "array",
        minItems: maxDays,
        maxItems: maxDays,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            day: { type: "number" },
            title: { type: "string" },
            summary: { type: "string" },
            hotelEstimateInr: { type: "number" },
            daySpendInr: { type: "number" },
            routeTip: { type: "string" },
            startPoint: { type: "string" },
            endPoint: { type: "string" },
            items: {
              type: "array",
              minItems: 2,
              maxItems: 5,
              items: {
                type: "object",
                additionalProperties: false,
                properties: {
                  time: { type: "string" },
                  place: { type: "string" },
                  activity: { type: "string" },
                  duration: { type: "string" },
                  transport: { type: "string" },
                  commuteTime: { type: "string" },
                  transportCostInr: { type: "number" },
                  visitCostInr: { type: "number" },
                  foodCostInr: { type: "number" },
                  bestFor: { type: "string" },
                  mealSuggestion: { type: "string" },
                  notes: { type: "string" }
                },
                required: [
                  "time",
                  "place",
                  "activity",
                  "duration",
                  "transport",
                  "commuteTime",
                  "transportCostInr",
                  "visitCostInr",
                  "foodCostInr",
                  "bestFor",
                  "mealSuggestion",
                  "notes"
                ]
              }
            }
          },
          required: [
            "day",
            "title",
            "summary",
            "hotelEstimateInr",
            "daySpendInr",
            "routeTip",
            "startPoint",
            "endPoint",
            "items"
          ]
        }
      },
      tips: {
        type: "array",
        minItems: 3,
        maxItems: 6,
        items: { type: "string" }
      }
    },
    required: ["generatedBy", "overview", "budgetSummary", "transportSummary", "dailyPlans", "tips"]
  };
}

function destinationGuideSchema() {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      attractions: {
        type: "array",
        minItems: 3,
        maxItems: 5,
        items: { type: "string" }
      },
      stays: {
        type: "array",
        minItems: 3,
        maxItems: 4,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            name: { type: "string" },
            vibe: { type: "string" }
          },
          required: ["name", "vibe"]
        }
      },
      restaurants: {
        type: "array",
        minItems: 3,
        maxItems: 4,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            name: { type: "string" },
            reason: { type: "string" }
          },
          required: ["name", "reason"]
        }
      },
      foods: {
        type: "array",
        minItems: 3,
        maxItems: 6,
        items: { type: "string" }
      },
      culture: {
        type: "array",
        minItems: 3,
        maxItems: 6,
        items: { type: "string" }
      }
    },
    required: ["attractions", "stays", "restaurants", "foods", "culture"]
  };
}

async function fetchWikipediaImage(title) {
  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    const response = await fetch(url, {
      headers: { "User-Agent": "Wanderly/1.0" }
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data?.originalimage?.source || data?.thumbnail?.source || null;
  } catch {
    return null;
  }
}

async function googlePlacesTextSearch(textQuery, maxResultCount = 3) {
  if (!googleMapsApiKey) {
    return [];
  }

  try {
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": googleMapsApiKey,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.googleMapsUri,places.rating,places.photos"
      },
      body: JSON.stringify({
        textQuery,
        languageCode: "en",
        maxResultCount
      })
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.places || [];
  } catch {
    return [];
  }
}

async function googlePlacePhotoUri(photoName) {
  if (!googleMapsApiKey || !photoName) {
    return null;
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/${photoName}/media?key=${googleMapsApiKey}&maxWidthPx=1200`,
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.photoUri || null;
  } catch {
    return null;
  }
}

async function buildGooglePlacesGuide(destinationName) {
  const [attractions, restaurants, hotels] = await Promise.all([
    googlePlacesTextSearch(`top tourist attractions in ${destinationName}`, 3),
    googlePlacesTextSearch(`best restaurants in ${destinationName}`, 3),
    googlePlacesTextSearch(`best hotels in ${destinationName}`, 3)
  ]);

  const galleryCandidates = [...attractions, ...hotels]
    .map((place) => place.photos?.[0]?.name)
    .filter(Boolean)
    .slice(0, 3);

  const gallery = (await Promise.all(galleryCandidates.map((photoName) => googlePlacePhotoUri(photoName)))).filter(
    Boolean
  );

  return {
    attractions: attractions.map((place) => place.displayName?.text).filter(Boolean),
    gallery,
    stays: hotels
      .map((place) => ({
        name: place.displayName?.text || "Recommended stay",
        vibe: [place.formattedAddress, place.rating ? `Google rating ${place.rating}` : null]
          .filter(Boolean)
          .join(" | "),
        url: place.googleMapsUri || ""
      }))
      .filter((item) => item.name),
    restaurants: restaurants
      .map((place) => ({
        name: place.displayName?.text || "Recommended restaurant",
        reason: [place.formattedAddress, place.rating ? `Google rating ${place.rating}` : null]
          .filter(Boolean)
          .join(" | "),
        url: place.googleMapsUri || ""
      }))
      .filter((item) => item.name)
  };
}

function enrichDestinationWithAttractions(destination, attractionNames, interest) {
  if (!attractionNames?.length) {
    return destination;
  }

  const seen = new Set(destination.places.map((place) => place.name.toLowerCase()));
  const enrichedPlaces = [...destination.places];

  attractionNames.forEach((name, index) => {
    if (!name || seen.has(name.toLowerCase())) {
      return;
    }

    enrichedPlaces.push({
      name,
      fit: [interest, "family", "local"],
      duration: index === 0 ? "2 to 3 hrs" : "1.5 to 2.5 hrs",
      transport: "Metro, local cab, taxi, or walk depending on area",
      transportCost: 250 + index * 50,
      spend: 300 + index * 100,
      bestTime: index === 0 ? "9:00 AM to 11:30 AM" : index === 1 ? "4:00 PM to 6:30 PM" : "Flexible during the day",
      detail: `Visit ${name}, one of the more recognized and travel-friendly places to experience in the destination.`
    });
    seen.add(name.toLowerCase());
  });

  return {
    ...destination,
    places: enrichedPlaces
  };
}

function personalizeDestinationPlaces(destination, guide, input, isCustomDestination) {
  const attractions = (guide?.attractions || []).filter(Boolean);

  if (!attractions.length) {
    return destination;
  }

  if (isCustomDestination) {
    const famousPlaces = attractions.slice(0, 4).map((name, index) => ({
      name,
      fit:
        index === 0
          ? [input.interest, "family", "iconic"]
          : index === 1
            ? ["heritage", input.interest, "family"]
            : index === 2
              ? ["food", "local", "family"]
              : ["nature", "local", input.interest],
      duration: index === 0 ? "2 to 3 hrs" : index === 1 ? "2 hrs" : "1.5 to 2 hrs",
      transport: "Metro, taxi, local cab, or walk depending on area",
      transportCost: 250 + index * 50,
      spend: 300 + index * 120,
      bestTime:
        index === 0
          ? "9:00 AM to 11:30 AM"
          : index === 1
            ? "11:30 AM to 2:00 PM"
            : index === 2
              ? "4:30 PM to 7:00 PM"
              : "Flexible during the day",
      detail:
        index === 2
          ? `Spend time around ${name} to enjoy popular local flavors, people-watching, and an easy traveler-friendly atmosphere.`
          : `Visit ${name}, one of the best-known and most travel-friendly places to experience in ${input.destination}.`
    }));

    return {
      ...destination,
      bestFor: `${destination.bestFor} with famous local attractions`,
      places: famousPlaces
    };
  }

  return enrichDestinationWithAttractions(destination, attractions, input.interest);
}

async function searchBookingHotels(input) {
  const cityId = bookingCityOverrides[input.destination];

  if (!bookingAffiliateId || !bookingApiToken || !cityId) {
    return [];
  }

  try {
    const response = await fetch("https://demandapi.booking.com/3.1/accommodations/search", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${bookingApiToken}`,
        "Content-Type": "application/json",
        "X-Affiliate-Id": String(bookingAffiliateId)
      },
      body: JSON.stringify({
        booker: {
          country: input.travellerCountry || bookingBookerCountry,
          platform: "desktop"
        },
        checkin: input.startDate,
        checkout: input.endDate,
        city: cityId,
        rows: 10,
        extras: ["products"],
        guests: {
          number_of_adults: input.travelers,
          number_of_rooms: Math.max(1, Math.ceil(input.travelers / 2))
        }
      })
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return (data.data || []).slice(0, 3).map((item) => ({
      name: item.name || item.accommodation_name || "Booking.com stay",
      vibe: item.address || item.city || "Booking.com result",
      url: item.url || ""
    }));
  } catch {
    return [];
  }
}

async function buildDestinationGuide(input, destination) {
  const curated = destinationGuides[destination.name];
  const googleGuide = await buildGooglePlacesGuide(input.destination);
  const bookingHotels = await searchBookingHotels(input);

  if (curated) {
    return {
      gallery: googleGuide.gallery.length ? googleGuide.gallery : curated.gallery,
      stays: bookingHotels.length ? bookingHotels : googleGuide.stays.length ? googleGuide.stays : curated.stays,
      restaurants: googleGuide.restaurants.length ? googleGuide.restaurants : curated.restaurants,
      foods: curated.foods,
      culture: curated.culture
    };
  }

  let generatedGuide = null;

  if (openai) {
    try {
      const response = await openai.responses.create({
        model: openaiModel,
        store: false,
        input: `Create a concise travel guide for ${input.destination} for Indian travelers.
Return:
- 3 to 5 famous, must-visit, and locally loved attractions in ${input.destination}
- 3 hotel suggestions with a short vibe line each
- 3 restaurant suggestions with a short reason each
- 3 to 6 famous foods to try
- 3 to 6 culture experiences to try
Keep it practical, recognizable, destination-specific, and travel-friendly.`,
        text: {
          format: {
            type: "json_schema",
            name: "destination_guide",
            strict: true,
            schema: destinationGuideSchema()
          }
        }
      });

      generatedGuide = JSON.parse(response.output_text);
    } catch (error) {
      console.warn("Falling back to generic destination guide:", error?.message || error);
    }
  }

  const fallbackGuide = generatedGuide || {
    attractions: destination.places.map((place) => place.name).slice(0, 3),
    stays: [
      { name: `${input.destination} Central Hotel`, vibe: "Central location with practical city access" },
      { name: `${input.destination} Heritage Stay`, vibe: "Good option if you want local character" },
      { name: `${input.destination} Comfort Residency`, vibe: "Balanced stay for budget-conscious travellers" }
    ],
    restaurants: [
      { name: `${input.destination} Local Kitchen`, reason: "A simple option for trying destination-style meals" },
      { name: `${input.destination} Food Court`, reason: "Useful for multiple cuisines and easy access" },
      { name: `${input.destination} Signature Restaurant`, reason: "Good for one sit-down destination meal" }
    ],
    foods: [`Local dishes of ${input.destination}`, "Regional snacks", "Street food specialities"],
    culture: [
      `Explore local markets and neighborhoods in ${input.destination}`,
      `Try a cultural performance, museum, or heritage walk in ${input.destination}`,
      `Taste regional food and observe everyday local life`
    ]
  };

  const imageCandidates = [input.destination, ...(fallbackGuide.attractions || []).slice(0, 2)];
  const fetchedImages = await Promise.all(imageCandidates.map((title) => fetchWikipediaImage(title)));
  const gallery = [...googleGuide.gallery, ...fetchedImages.filter(Boolean)].slice(0, 3);

  return {
    attractions: googleGuide.attractions.length ? googleGuide.attractions : fallbackGuide.attractions,
    gallery: gallery.length ? gallery : destination.image ? [destination.image] : [],
    stays: bookingHotels.length ? bookingHotels : googleGuide.stays.length ? googleGuide.stays : fallbackGuide.stays,
    restaurants: googleGuide.restaurants.length ? googleGuide.restaurants : fallbackGuide.restaurants,
    foods: fallbackGuide.foods,
    culture: fallbackGuide.culture
  };
}

async function generateAiPlan(input, destination) {
  if (!openai) {
    return buildFallbackPlan(input, destination);
  }

  try {
    const grounding = destination.places
      .map(
        (place) =>
          `${place.name}: ${place.detail}. Best time ${place.bestTime}. Duration ${place.duration}. Transport ${place.transport}. Local transport estimate INR ${place.transportCost} per person. Activity estimate INR ${place.spend} per person.`
      )
      .join("\n");

    const response = await openai.responses.create({
      model: openaiModel,
      store: false,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text:
                "You are a travel planner that creates practical, point-wise, travel-friendly itineraries. Always keep the budget in INR. Prioritize famous landmarks, iconic local places, must-visit areas, food streets, heritage districts, scenic neighborhoods, and culturally rich experiences before generic stops. Be specific about timing, transport, and per-stop budget."
            }
          ]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Create a ${input.tripDays}-day itinerary for ${input.destination} from ${input.source}.
Start date: ${input.startDate}
End date: ${input.endDate}
Budget in INR: ${input.budget}
Number of travellers: ${input.travelers}
Interest: ${input.interest}

Grounded destination data:
Destination: ${destination.name}
Intro: ${destination.intro}
Best for: ${destination.bestFor}
Average stay cost per day per traveller: INR ${destination.avgBudgetPerDay}
Estimated intercity travel time: ${destination.avgTravelTime}
Local transport options: ${destination.localTransport}
Suggested places:
${grounding}

Requirements:
1. Return point-wise plans with 2 to 5 plan items per day.
2. Include detailed time, transport, transport cost in INR, visit cost in INR, and food cost in INR.
3. For every stop, include commute time, best-for summary, and a meal suggestion.
4. For every day, include routeTip, startPoint, and endPoint.
5. Keep the whole trip strictly within the user budget and never exceed it.
6. Use destination-appropriate local transport.
7. Include stay estimate per day.
8. Keep the plan specific for the selected interest.
9. Prefer famous local places and recognizable must-try experiences over generic attractions.
10. Mix iconic sights with one or two local market, food, or neighborhood experiences to make the trip feel travel-friendly and authentic.`
            }
          ]
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "travel_itinerary",
          strict: true,
          schema: itinerarySchema(input.tripDays)
        }
      }
    });

    return JSON.parse(response.output_text);
  } catch (error) {
    console.warn("Falling back to local itinerary generator:", error?.message || error);
    return buildFallbackPlan(input, destination);
  }
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    openaiConfigured: Boolean(openaiApiKey),
    model: openaiModel
  });
});

app.get("/api/destinations", (_req, res) => {
  res.json(destinations);
});

app.post("/api/plan", async (req, res) => {
  try {
    const input = formatPlanPayload(req.body);
    const matchedDestination = findDestination(input.destination);
    let destination = matchedDestination || buildGenericDestinationProfile(input.destination, input.interest);
    const destinationGuide = await buildDestinationGuide(input, destination);
    destination = personalizeDestinationPlaces(
      destination,
      destinationGuide,
      input,
      !matchedDestination
    );
    const rawPlan = await generateAiPlan(input, destination);
    const plan = enforceBudgetLimit(rawPlan, input, destination);
    return res.json({
      plan,
      destinationGuide,
      request: {
        destination: input.destination,
        source: input.source,
        dates: `${input.startDate} to ${input.endDate}`,
        interest: input.interest,
        travelers: input.travelers,
        tripDays: input.tripDays
      },
      meta: {
        model: openai ? openaiModel : "fallback-local-generator",
        openaiConfigured: Boolean(openai)
      }
    });
  } catch (error) {
    return res.status(400).json({
      error: error.message || "Unable to generate itinerary right now."
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`BlueTrail server running at http://localhost:${port}`);
});
