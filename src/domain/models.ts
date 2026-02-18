export interface Questionnaire {
    startLocation: string;
    destination: string;
    startDate: string; // ISO Date "YYYY-MM-DD"
    endDate?: string;
    durationDays?: number;
    travelers: {
        adults: number;
        children: number;
    };
    budgetEUR: number;
    preferences: string[];
}

export interface Leg {
    id: string;
    mode: 'flight' | 'train' | 'bus';
    carrier: string;
    departureTime: string; // HH:mm
    arrivalTime: string;   // HH:mm
    duration: string;      // "2h 30m"
    priceEUR: number;
    origin: string;
    destination: string;
}

export interface Hotel {
    id: string;
    name: string;
    stars: number;
    rating: number; // 0-5
    priceEUR: number;
    amenities: string[];
    image: string;
    address: {
        street: string;
        city: string;
        country: string;
    };
    coordinates?: { lat: number; lng: number };
}

export interface Activity {
    id: string;
    name: string;
    description: string;
    priceEUR: number;
    category: string;
}

export interface ActivityMatch {
    activity: Activity;
    reason: string[];
    matchScore: number;
}

export interface TripOption {
    id: string;
    hotel: Hotel;
    flights: {
        outbound: Leg;
        inbound: Leg;
    };
    activities: ActivityMatch[];
    totalCost: number;
    score: number; // 0-1
    topReason: string;
}

export interface Booking {
    tripId: string;
    guest: {
        firstName: string;
        lastName: string;
        email: string;
    };
    // ...
}

export interface BookingConfirmation {
    id: string;
    tripId: string;
    status: 'confirmed' | 'pending';
    totalPaid: number;
    customerEmail: string;
    bookingDate: string;
}
