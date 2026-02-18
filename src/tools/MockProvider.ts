import type { Questionnaire, TripOption, Hotel, Leg, ActivityMatch } from '../domain/models';
import { SeededRandom, hashString } from './utils';

export class MockProvider {
    static generateOptions(criteria: Questionnaire): TripOption[] {
        const rng = new SeededRandom(hashString(JSON.stringify(criteria)));
        const options: TripOption[] = [];
        const count = 5 + Math.floor(rng.next() * 5); // 5-10 options

        for (let i = 0; i < count; i++) {
            // Generate Hotel
            const hotelPrice = 100 + Math.floor(rng.next() * 300);
            const hotel: Hotel = {
                id: `ht-${i}`,
                name: `${criteria.destination} ${['Grand', 'Plaza', 'View', 'Resort', 'Boutique'][Math.floor(rng.next() * 5)]} Hotel`,
                stars: 3 + Math.floor(rng.next() * 3),
                rating: 3.5 + (rng.next() * 1.5),
                priceEUR: hotelPrice * (criteria.durationDays || 7),
                amenities: ['WiFi', 'Pool', 'Breakfast', 'Gym'].filter(() => rng.next() > 0.3),
                image: 'placeholder.jpg',
                address: {
                    street: `${Math.floor(rng.next() * 100)} Main St`,
                    city: criteria.destination,
                    country: 'Unknown'
                }
            };

            // Generate Flights
            const flightPrice = 150 + Math.floor(rng.next() * 200);
            const outbound: Leg = {
                id: `fl-out-${i}`,
                mode: 'flight',
                carrier: ['Lufthansa', 'Ryanair', 'British Airways', 'Air France'][Math.floor(rng.next() * 4)],
                departureTime: `${8 + Math.floor(rng.next() * 12)}:00`,
                arrivalTime: `${10 + Math.floor(rng.next() * 12)}:30`,
                duration: "2h 30m",
                priceEUR: flightPrice,
                origin: criteria.startLocation || 'BER',
                destination: criteria.destination
            };
            const inbound: Leg = {
                ...outbound,
                id: `fl-in-${i}`,
                origin: criteria.destination,
                destination: criteria.startLocation || 'BER'
            };

            // Generate Activities
            const activities: ActivityMatch[] = criteria.preferences.map((pref, idx) => ({
                activity: {
                    id: `act-${i}-${idx}`,
                    name: `${pref} Tour`,
                    description: `Enjoy a wonderful ${pref} experience.`,
                    priceEUR: 50,
                    category: pref
                },
                reason: ['Matching your preference'],
                matchScore: 0.9
            }));

            // Total Cost
            const totalCost = hotel.priceEUR + outbound.priceEUR + inbound.priceEUR + (activities.length * 50);

            if (criteria.budgetEUR > 0 && totalCost > criteria.budgetEUR * 1.2) continue; // Skip if way over budget

            options.push({
                id: `trip-${i}`,
                hotel,
                flights: { outbound, inbound },
                activities,
                totalCost,
                score: 0.8 + (rng.next() * 0.2), // Mock score
                topReason: "Great value"
            });
        }

        return options.sort((a, b) => b.score - a.score);
    }
}
