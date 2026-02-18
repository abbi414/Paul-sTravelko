# Travel Meta Search – Detailed Implementation Plan

## Goal
Build a **Single Page Application (SPA)** called **Travel Meta Search** with **5 main steps** (Questionnaire → Select & Refine → Details → Booking → Confirmation) plus several **simple subpages**. There is **no backend and no external requests**. All data is generated via **deterministic, seed-based randomness** so results are fully reproducible.

---

## 1. Architecture & Modules

### 1.1 Core Building Blocks

1. **Global State Store**
   - Holds the complete workflow state:
     - `currentStep`
     - `questionnaire`
     - `searchResults` (TripOptions + metadata)
     - `selectedTripOptionId`
     - `filtersAndRefinement`
     - `bookingDraft`
     - `bookingConfirmation`
   - Must support backward navigation without losing data.

2. **Router / View Controller**
   - Renders views based on route or step.
   - Supports:
     - Step routes (1–5)
     - Subpages (Support, FAQ, Legal, Language/Currency, etc.)
   - Stepper clicks trigger navigation only if stepper rules are satisfied.

3. **Domain Layer (Models & Logic)**
   - Strict data objects:
     - `Questionnaire`
     - `TripOption`
     - `Booking`
   - Contains validation, normalization, ranking, de-duplication, hashing, and caching logic.

4. **Provider Layer (Mock, Deterministic)**
   - Generates provider-like data deterministically from seed + input:
     - `searchHotels(questionnaire) -> Hotel[]`
     - `searchOutbound(questionnaire) -> Leg[]`
     - `searchInbound(questionnaire) -> Leg[]`
     - `matchActivities(location, activityTags) -> { matchScore, description }`

5. **UI Layer (Views)**
   - Step 1: Questionnaire form + validation
   - Step 2: Result list + refinement + filters + pagination + optional map stub
   - Step 3: Details
   - Step 4: Booking form + payment logic + validation
   - Step 5: Confirmation + navigation + subpages

---

## 2. Deterministic Seed Randomness

### 2.1 Seed Strategy
- Derive a **base seed** from the normalized questionnaire:
  - `seed = hash(questionnaireNormalized)`
- Derive sub-seeds:
  - `seedHotels = hash(seed + "hotels")`
  - `seedOutbound = hash(seed + "outbound")`
  - `seedInbound = hash(seed + "inbound")`
  - `seedActivities = hash(seed + "activities")`

### 2.2 Requirements
- Identical questionnaire → identical results (order, content, scores).
- Any questionnaire change → different seed → different results.

---

## 3. Data Models

### 3.1 Questionnaire
- Must match the given structure exactly.
- Normalization rules:
  - If `end` is missing, `durationDays` must exist and an implicit end date is derived.
  - Trim all text inputs.
  - `returnLocation` may be `null`.
  - Clamp numeric values to valid ranges.

### 3.2 TripOption (Normalized)
- Fully populated object containing:
  - Outbound / Inbound legs
  - Stay (hotel or accommodation)
  - Activity match
  - `totalPriceEUR`
  - `score` (0–100)
  - `topReason`
  - `images` (placeholders or data URLs only)

### 3.3 Booking
- Contains guest, payment, and consent information.
- Step 4 submission produces a `bookingConfirmation` snapshot.

---

## 4. Validation & Stepper Rules

### 4.1 Stepper Rules
- Steps before the current step are clickable.
- Steps after the current step are disabled until:
  - the current step is valid, and
  - required data for the next step exists.
- Global state is preserved at all times.

### 4.2 Step 1 Validation
- Start date set AND (end date OR duration set)
- `budgetEUR > 0`
- `adults >= 1`
- `startLocation` not empty
- Inline errors and disabled "Next" button until valid.

### 4.3 Step 4 Validation
- Required: first name, last name, email, address, city, country/region, phone
- Terms acceptance required
- Payment rules:
  - Online + card → card details required
  - Pay at property → card details optional as guarantee
- Inline error messages; submission blocked on error.

---

## 5. Meta‑Search Pipeline (Core Requirement)

### 5.1 Flow
1. Validate questionnaire
2. Normalize questionnaire
3. Generate questionnaire hash
4. Check cache
5. If cache miss:
   - Call mock providers
   - Normalize and combine results
   - De-duplicate
   - Rank and score
   - Limit to max 100 TripOptions
   - Store in cache

### 5.2 Provider Outputs
- **Hotel[]**: name, type, rating, recommendation, stars (nullable), amenities, board, price, location
- **Leg[]**: mode, departAt, arriveAt, durationMin, priceEUR
- **Activity match**: `matchScore` (0–100), short description

### 5.3 Combination Logic
- Each TripOption = Hotel + Outbound + Inbound + ActivityMatch
- Apply constraints:
  - Date range / nights
  - Max travel duration
  - Allowed transport modes
  - Accommodation preferences
  - Budget fit (soft scoring + optional hard limits)

### 5.4 De‑Duplication
- Key: `hotelName + checkInDate + outbound.mode + outbound.departAt`
- Keep highest‑scoring option per key.

### 5.5 Ranking & Score
Weights (constants, configurable):
- Budget Fit (30)
- Activity Match (25)
- Travel Duration Fit (20)
- Accommodation Quality (15)
- Amenities / Board Fit (10)

**Sub-scores (0–100):**
- Budget Fit: 100 if total ≤ budget, linearly decreasing up to 1.5× budget
- Activity Match: provider score
- Travel Duration Fit: against user limits
- Accommodation Quality: rating + recommendation + stars
- Amenities/Board Fit: match percentage + exact board bonus

**topReason**: one-sentence explanation based on strongest contributors.

---

## 6. Heuristics

### 6.1 classifyActivity(text)
- Keyword-based tagging (case-insensitive, plural-safe):
  - Beach/Sea → beach, sunset, relax
  - Nature/Hiking → nature, hiking
  - Culture/City → culture, city
  - Party/Nightlife → party
  - Wellness/Spa → wellness
  - Food → food
  - Shopping → shopping
  - Family → family
  - Quiet/Relaxed → quiet, relax
- Final tags = auto tags ∪ manual tags (deduplicated).

### 6.2 parseRefinement(text)
- Produces `refinementEffects`:
  - Weight adjustments
  - Filters (e.g. max price clamp)
  - Tag biases
- Examples:
  - “cheaper” → increase budget weight, clamp max price
  - “quieter” → reduce party bias, increase quiet bias
  - “more nature” → boost nature bias
- UI displays applied effects as chips.

---

## 7. Step‑Specific Requirements

### Step 1 – Questionnaire
- Form inputs + live validation
- On "Next": normalize data, generate seed, run pipeline, go to Step 2

### Step 2 – Select & Refine
- Sorted list of TripOptions
- Initial display: 10 items, load 10 more on demand
- Cards show outbound, hotel summary, topReason, inbound, images, price, score
- Filters and refinement debounced (300 ms)
- List updates without full re-render
- Optional map stub with normalized coordinates

### Step 3 – Details
- Full TripOption view
- Transport details, accommodation details, activities, price breakdown
- Navigation: Back / Book

### Step 4 – Booking
- Single-page booking form
- Conditional payment fields
- On submit: validate, create bookingConfirmation, go to Step 5

### Step 5 – Confirmation
- All steps marked complete
- Confirmation text, booking number, summary
- Actions: Back to results / Manage trips

---

## 8. Subpages
- Support & Help
- FAQ
- Legal & Settings (cookies, privacy, accessibility, terms, imprint)
- Language & Currency

Simple internal views; no backend required.

---

## 9. Caching & Rate‑Limiting (Mock)

### Cache
- `Map<questionnaireHash, TripOptions[]>`
- Optional size limit and LRU eviction

### Rate Limiting (Simulated)
- Repeated searches within a short time window reuse cache or show loading state

---

## 10. Images
- Two placeholders per TripOption: activity + accommodation
- Generated locally (data URLs or internal assets)
- Skeleton placeholders during simulated loading

---

## 11. Definition of Done
- Stepper navigation works correctly
- Step 1 produces up to 100 options
- Step 2 pagination and refinement work
- Step 3 shows complete option
- Step 4 validates correctly
- Step 5 shows confirmation and booking number
- No external requests
- Deterministic results for identical input

---

## 12. End‑of‑File Comment (to be appended in code)

### Architecture (max 10 lines)
Brief explanation of store, views, domain logic, providers, and caching.

### Manual Tests (10)
1. Happy path: full flow Step 1–5
2. Invalid budget blocks Step 1
3. Duration without end date works
4. Refinement “cheaper” reorders results
5. High min score → empty list
6. Transport mode filter works
7. De-duplication removes duplicates
8. Cache hit returns identical results
9. Missing card data blocks online payment
10. Return to results preserves state

### Extension Points (Bullets)
- Authentication and API keys
- Provider pagination
- Provider normalization maps
- Error and retry handling
- Rate limiting and backoff
- Logging and monitoring
- Price and availability re-check
- Currency conversion
- Real map integration
- Ranking A/B testing

