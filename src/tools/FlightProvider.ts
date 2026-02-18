import type { Leg } from '../domain/models';
import { SeededRandom } from './utils';

const CARRIERS = ['Lufthansa', 'Ryanair', 'British Airways', 'Air France', 'EasyJet', 'KLM', 'Eurowings'];
const TRAIN_CARRIERS = ['Deutsche Bahn', 'SNCF', 'Eurostar', 'Renfe'];

export class FlightProvider {
    static getLegs(seed: number, origin: string, destination: string, date: string, type: 'outbound' | 'inbound'): Leg[] {
        const rng = new SeededRandom(seed);
        const count = rng.range(3, 8);
        const legs: Leg[] = [];

        for (let i = 0; i < count; i++) {
            const mode = rng.next() > 0.8 ? 'train' : 'flight'; // 20% trains
            const carrier = mode === 'flight' ? rng.pick(CARRIERS) : rng.pick(TRAIN_CARRIERS);

            // Time generation
            const hour = rng.range(6, 22);
            const minute = rng.pick([0, 15, 30, 45]);
            const durationMin = mode === 'flight' ? rng.range(60, 300) : rng.range(120, 600);

            // Format duration string
            const h = Math.floor(durationMin / 60);
            const m = durationMin % 60;
            const duration = `${h}h ${m}m`;

            const departDate = new Date(date);
            departDate.setHours(hour, minute, 0, 0);

            const arriveDate = new Date(departDate);
            arriveDate.setMinutes(arriveDate.getMinutes() + durationMin);

            // Format HH:mm
            const formatTime = (d: Date) => d.toTimeString().slice(0, 5);

            const price = mode === 'flight' ? rng.range(50, 400) : rng.range(30, 150);

            legs.push({
                id: `${type}-${seed}-${i}`,
                mode,
                carrier,
                departureTime: formatTime(departDate),
                arrivalTime: formatTime(arriveDate),
                duration,
                priceEUR: price,
                origin,
                destination
            });
        }
        return legs;
    }
}
