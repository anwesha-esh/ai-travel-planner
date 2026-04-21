const suggestionGrid = document.getElementById("suggestionGrid");
const destinationOptions = document.getElementById("destinationOptions");
const plannerForm = document.getElementById("plannerForm");
const resultContainer = document.getElementById("resultContainer");
const resultPlaceholder = document.getElementById("resultPlaceholder");
const travelerGreeting = document.getElementById("travelerGreeting");
const apiStatus = document.getElementById("apiStatus");

let destinations = [];

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(amount || 0));
}

async function apiFetch(url, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  const response = await fetch(url, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong.");
  }

  return data;
}

function renderSuggestions(filter = "") {
  const normalized = filter.trim().toLowerCase();
  const filtered = destinations.filter((item) => {
    if (!normalized) return true;
    return (
      item.name.toLowerCase().includes(normalized) ||
      item.type.some((tag) => tag.includes(normalized)) ||
      item.bestFor.toLowerCase().includes(normalized) ||
      item.intro.toLowerCase().includes(normalized)
    );
  });

  suggestionGrid.innerHTML = filtered
    .map(
      (item) => `
        <article class="suggestion-card">
          <img src="${item.image}" alt="${item.name}" />
          <div class="suggestion-card-content">
            <h3>${item.name}</h3>
            <p>${item.intro}</p>
            <div class="tag-row">
              <span class="tag">${item.bestFor}</span>
              <span class="tag">${formatINR(item.avgBudgetPerDay)}/day</span>
              <button class="tag suggestion-action" type="button" data-destination="${item.name}">
                Use in planner
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function seedDestinationOptions() {
  destinationOptions.innerHTML = destinations
    .map((item) => `<option value="${item.name}"></option>`)
    .join("");
}

function renderItinerary(response) {
  const { plan, request, meta, destinationGuide } = response;
  const summary = plan.budgetSummary;
  const transport = plan.transportSummary;

  resultPlaceholder.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  resultContainer.innerHTML = `
    <article class="result-card">
      <div class="result-header">
        <div>
          <p class="eyebrow">Generated itinerary</p>
          <h3>${request.destination} trip for ${request.travelers} traveler(s)</h3>
          <p class="footer-note">
            From ${request.source} | ${request.dates} | Focus: ${request.interest} | Engine: ${meta.model}
          </p>
        </div>
        <div class="tag-row">
          <span class="tag">${request.tripDays} day plan</span>
          <span class="tag">${summary.budgetStatus}</span>
          <span class="tag">${meta.openaiConfigured ? "OpenAI live" : "Fallback mode"}</span>
        </div>
      </div>

      <p class="footer-note">${plan.overview}</p>

      <div class="summary-grid">
        <div class="summary-chip">
          <span>Total Budget</span>
          <strong>${formatINR(summary.totalBudgetInr)}</strong>
        </div>
        <div class="summary-chip">
          <span>Main Travel Time</span>
          <strong>${transport.estimatedTravelTime}</strong>
        </div>
        <div class="summary-chip">
          <span>Primary Transport</span>
          <strong>${transport.primaryMode}</strong>
        </div>
        <div class="summary-chip">
          <span>Budget Rule</span>
          <strong>Will not exceed input</strong>
        </div>
      </div>
    </article>

    <article class="result-card">
      <h3>Budget and transport breakdown</h3>
      <div class="day-grid">
        <div class="day-card">
          <div class="day-points">
            <div class="day-point">
              <strong>Intercity Travel</strong>
              <div>
                <small>${transport.route}</small>
                <p>${transport.primaryMode}. Estimated cost: ${formatINR(summary.intercityTravelCostInr)}.</p>
              </div>
            </div>
            <div class="day-point">
              <strong>Stay Estimate</strong>
              <div>
                <small>Across the trip</small>
                <p>${formatINR(summary.stayCostInr)} total stay estimate for the selected duration and traveler count.</p>
              </div>
            </div>
            <div class="day-point">
              <strong>Local Movement</strong>
              <div>
                <small>Within destination</small>
                <p>${transport.localTransport}</p>
              </div>
            </div>
            <div class="day-point">
              <strong>Sightseeing Spend</strong>
              <div>
                <small>Activities, local travel, and meals</small>
                <p>${formatINR(summary.localSightseeingCostInr)} planned across the itinerary.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>

    <article class="result-card">
      <h3>Day-wise itinerary</h3>
      <div class="day-grid">
        ${plan.dailyPlans
          .map(
            (day) => `
              <section class="day-card">
                <h4>Day ${day.day}: ${day.title}</h4>
                <p class="footer-note">${day.summary}</p>
                <div class="day-overview">
                  <span class="meta-pill">Start: ${day.startPoint}</span>
                  <span class="meta-pill">End: ${day.endPoint}</span>
                </div>
                <p class="route-tip"><strong>Route tip:</strong> ${day.routeTip}</p>
                <div class="day-points">
                  ${day.items
                    .map(
                      (item) => `
                        <div class="day-point">
                          <strong>${item.time}</strong>
                          <div class="day-stop">
                            <div class="place-name">${item.place}</div>
                            <small>${item.bestFor}</small>
                            <p>${item.activity}</p>
                            <p>
                              Transport: ${item.transport} | Commute: ${item.commuteTime} | Duration: ${item.duration}
                            </p>
                            <p>
                              Local travel: ${formatINR(
                                item.transportCostInr
                              )} | Visit: ${formatINR(item.visitCostInr)} | Food: ${formatINR(item.foodCostInr)}
                            </p>
                            <p><strong>Meal plan:</strong> ${item.mealSuggestion}</p>
                            <p>${item.notes}</p>
                          </div>
                        </div>
                      `
                    )
                    .join("")}
                </div>
                <div class="day-meta">
                  <span class="meta-pill">Day spend: ${formatINR(day.daySpendInr)}</span>
                  <span class="meta-pill">Stay estimate: ${formatINR(day.hotelEstimateInr)}</span>
                </div>
              </section>
            `
          )
          .join("")}
      </div>
    </article>

    <article class="result-card">
      <h3>Travel tips</h3>
      <div class="tag-row">
        ${plan.tips.map((tip) => `<span class="tag">${tip}</span>`).join("")}
      </div>
    </article>

    <article class="result-card">
      <h3>${request.destination} visuals and local picks</h3>
      <div class="destination-gallery">
        ${(destinationGuide.gallery || [])
          .map(
            (image, index) => `
              <div class="destination-photo">
                <img src="${image}" alt="${request.destination} view ${index + 1}" />
              </div>
            `
          )
          .join("")}
      </div>
      <div class="recommendation-grid">
        <section class="recommendation-panel">
          <h4>Hotels to stay</h4>
          <div class="recommendation-list">
            ${(destinationGuide.stays || [])
              .map(
                (stay) => `
                  <div class="recommendation-item">
                    <strong>${stay.url ? `<a href="${stay.url}" target="_blank" rel="noreferrer">${stay.name}</a>` : stay.name}</strong>
                    <p>${stay.vibe}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
        <section class="recommendation-panel">
          <h4>Restaurants to try</h4>
          <div class="recommendation-list">
            ${(destinationGuide.restaurants || [])
              .map(
                (restaurant) => `
                  <div class="recommendation-item">
                    <strong>${restaurant.url ? `<a href="${restaurant.url}" target="_blank" rel="noreferrer">${restaurant.name}</a>` : restaurant.name}</strong>
                    <p>${restaurant.reason}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      </div>
      <div class="recommendation-grid">
        <section class="recommendation-panel">
          <h4>Famous food</h4>
          <div class="tag-row">
            ${(destinationGuide.foods || []).map((food) => `<span class="tag">${food}</span>`).join("")}
          </div>
        </section>
        <section class="recommendation-panel">
          <h4>Culture to experience</h4>
          <div class="recommendation-list">
            ${(destinationGuide.culture || [])
              .map(
                (culture) => `
                  <div class="recommendation-item">
                    <p>${culture}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      </div>
    </article>
  `;
}

async function loadHealth() {
  const data = await apiFetch("/api/health", { method: "GET" });
  apiStatus.textContent = data.openaiConfigured
    ? `AI ready: ${data.model}`
    : "AI key missing: fallback mode";
  apiStatus.style.background = data.openaiConfigured
    ? "rgba(43, 182, 115, 0.14)"
    : "rgba(17, 138, 178, 0.12)";
  apiStatus.style.color = data.openaiConfigured ? "var(--green-deep)" : "var(--blue-deep)";
}

async function loadDestinations() {
  destinations = await apiFetch("/api/destinations", { method: "GET" });
  seedDestinationOptions();
  renderSuggestions();
}

suggestionGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-destination]");
  if (!trigger) return;
  document.getElementById("destination").value = trigger.dataset.destination;
  document.getElementById("planner").scrollIntoView({ behavior: "smooth", block: "start" });
});

plannerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(plannerForm);
  const payload = Object.fromEntries(formData.entries());

  resultPlaceholder.classList.remove("hidden");
  resultPlaceholder.textContent = "Generating your AI itinerary. This may take a few seconds.";
  resultContainer.classList.add("hidden");

  try {
    const data = await apiFetch("/api/plan", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    renderItinerary(data);
    resultContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    resultPlaceholder.classList.remove("hidden");
    resultContainer.classList.add("hidden");
    resultPlaceholder.textContent = error.message;
  }
});

travelerGreeting.textContent = "Plan instantly with no login or signup required.";

Promise.all([loadHealth(), loadDestinations()]).catch((error) => {
  resultPlaceholder.textContent = `Setup issue: ${error.message}`;
});
