# Project Constitution (gemini.md) - v2

## 1. Data Schemas

### Input Schema (Questionnaire)
```typescript
interface Questionnaire {
  startLocation: string;
  destination: string;
  startDate: string;        // ISO Date
  endDate?: string;         // ISO Date (Optional if duration set)
  durationDays?: number;
  travelers: {
    adults: number;         // >= 1
    children: number;
  };
  budgetEUR: number;        // > 0
  preferences: string[];    // Activity tags
}
```

### Output Schema (TripOption)
```typescript
interface TripOption {
  id: string;
  hotel: Hotel;
  outbound: Leg;
  inbound: Leg;
  activityMatch: {
    score: number;
    description: string;
  };
  totalPriceEUR: number;
  matchScore: number;       // 0-100
  topReason: string;
}

interface Hotel {
  id: string;
  name: string;
  stars: number;
  rating: number;
  priceEUR: number;
  amenities: string[];
  imagePlaceholder: string;
}

interface Leg {
  mode: 'flight' | 'train' | 'bus';
  carrier: string;
  departAt: string;
  arriveAt: string;
  durationMin: number;
  priceEUR: number;
}
```

## 2. Behavioral Rules
- **Determinism**: `hash(questionnaireNormalized)` -> Seed.
- **De-duplication Key**: `hotelName + checkInDate + outbound.mode + outbound.departAt`.
- **Validation**: Strict step requirements (e.g., Duration OR EndDate).
- **Refinement**: Text input parses to weight adjustments/filters.

## 3. Architecture
- **Layer 1**: Domain (`src/domain`) - Models & Pure Logic.
- **Layer 2**: Application (`src/store`, `src/tools/pipeline`) - State & Orchestration.
- **Layer 3**: UI (`src/ui`) - Views & Components.
