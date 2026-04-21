# Wanderly - Your AI Travel Companion

Wanderly is now a full-stack travel planner with:

- Single-page home experience
- No login or signup required
- Destination suggestion box
- AI itinerary generation through the server
- Budget, timing, transport, and point-wise daily plans in INR

## Stack

- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Node.js + Express
- AI: OpenAI Responses API
- Place search: Google Places API
- Hotel supplier integration: Booking.com Demand API

## Local setup

1. Install dependencies:

```powershell
npm install
```

2. Create your environment file:

```powershell
Copy-Item .env.example .env
```

3. Update `.env` with:

- `JWT_SECRET`
- `OPENAI_API_KEY`
- Optional `OPENAI_MODEL` such as `gpt-4.1`
- Optional `GOOGLE_MAPS_API_KEY` for dynamic hotels, restaurants, and place photos
- Optional `BOOKING_AFFILIATE_ID` and `BOOKING_API_TOKEN` for Booking.com hotel results
- Optional `BOOKING_CITY_ID_OVERRIDES` JSON map for destinations you want Booking.com results for
- `travellerCountry` in the form accepts any ISO 3166-1 alpha-2 code such as `IN`, `US`, `GB`, `AE`, `FR`

4. Start the app:

```powershell
npm start
```

5. Open:

```text
http://localhost:3000
```

## Cloud hosting

This app is ready for Node-based hosts such as:

- Render
- Railway
- Fly.io
- Azure App Service

Use these settings:

- Build command: `npm install`
- Start command: `npm start`

Set the same environment variables from `.env.example` in your hosting dashboard.

## Important notes

- If `OPENAI_API_KEY` is missing, the planner still works using the built-in fallback itinerary generator.
- The planner is open-access and generates trips directly from the home page.
- If `GOOGLE_MAPS_API_KEY` is set, the app can pull destination-specific hotels, restaurants, and photos from Google Places.
- Booking.com Demand API requires Affiliate credentials and location IDs. This implementation uses `BOOKING_CITY_ID_OVERRIDES` to map destination names to Booking city IDs, and uses the user's `travellerCountry` input for the Booking `booker.country` value.

## OpenAI implementation notes

The backend uses the Responses API and keeps the API key server-side in environment variables.

Relevant official docs:

- Responses API migration guide: https://developers.openai.com/api/docs/guides/migrate-to-responses
- API authentication overview: https://developers.openai.com/api/reference/overview#authentication
- Google Places Text Search: https://developers.google.com/maps/documentation/places/web-service/text-search
- Google Place Photos: https://developers.google.com/maps/documentation/places/web-service/place-photos
- Booking.com Demand API accommodation search: https://developers.booking.com/demand/docs/open-api/demand-api/accommodations/accommodations/search
