export interface SearchCriteria {
    // Core Questionnaire
    destination: string;       // Target city/region
    dates: {
        checkIn: string;         // ISO Date YYYY-MM-DD
        checkOut: string;        // ISO Date YYYY-MM-DD
    };
    travelers: {
        adults: number;
        children: number;
    };
    budget?: {
        min: number;
        max: number;
        currency: string;        // default "USD"
    };
    preferences: string[];     // e.g., ["Non-stop", "4-star+", "Pool", "WiFi"]
}

export interface TripOption {
    id: string;               // Unique ID derived from hash
    flight: {
        airline: string;
        flightNumber: string;
        departure: string;      // ISO DateTime
        arrival: string;        // ISO DateTime
        price: number;
        duration: string;
    };
    hotel: {
        name: string;
        rating: number;         // 1-5
        price: number;
        imagePlaceholder: string; // specific color/pattern, NO external URLs
    };
    totalPrice: number;
    matchScore: number;       // 0-100 float
    topReason: string;        // "Top Value" or "Fastest"
}

export interface BookingConfirmation {
    confirmationCode: string; // Deterministic hash
    status: 'CONFIRMED';
    timestamp: string;
    customer: {
        firstName: string;
        lastName: string;
        email: string;
    };
    trip: TripOption;
}
