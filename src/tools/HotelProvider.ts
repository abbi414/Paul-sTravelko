import type { Hotel } from '../domain/models';
import { SeededRandom } from './utils';

const HOTEL_NAMES_PREFIX = ['Grand', 'Hotel', 'The', 'Royal', 'City', 'Park', 'Plaza', 'Beach', 'Mountain', 'Lake'];
const HOTEL_NAMES_SUFFIX = ['View', 'Resort', 'Suites', 'Inn', 'Lodge', 'Place', 'Stay', 'Palace', 'Hotel', 'Spa'];
const AMENITIES_POOL = ['WiFi', 'Pool', 'Spa', 'Gym', 'Bar', 'Restaurant', 'Parking', 'AC', 'Breakfast'];

export class HotelProvider {
    static getHotels(seed: number, destination: string, count: number = 20): Hotel[] {
        const rng = new SeededRandom(seed);
        const hotels: Hotel[] = [];

        for (let i = 0; i < count; i++) {
            const name = `${rng.pick(HOTEL_NAMES_PREFIX)} ${destination} ${rng.pick(HOTEL_NAMES_SUFFIX)}`;
            const stars = rng.range(2, 5);
            const rating = rng.range(35, 50) / 10; // 3.5 to 5.0
            const priceBase = stars * 30 + rng.range(20, 100);

            // Generate amenities (random subset)
            const amenitiesCount = rng.range(2, 6);
            const amenities = new Set<string>();
            while (amenities.size < amenitiesCount) {
                amenities.add(rng.pick(AMENITIES_POOL));
            }

            hotels.push({
                id: `hotel-${seed}-${i}`,
                name,
                stars,
                rating,
                priceEUR: priceBase,
                amenities: Array.from(amenities),
                image: `/placeholder-hotel-${(i % 5) + 1}.jpg`,
                address: {
                    street: `${rng.range(1, 999)} Main St`,
                    city: destination,
                    country: "Unknown"
                },
                coordinates: { lat: 0, lng: 0 }
            });
        }

        return hotels;
    }
}
