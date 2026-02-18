import type { ActivityMatch, Activity } from '../domain/models';
import { SeededRandom } from './utils';

const ACTIVITIES: Record<string, string[]> = {
    beach: ['Sunset Beach Walk', 'Snorkeling Tour', 'Private Beach Access', 'Boat Trip'],
    culture: ['Museum Governance Tour', 'Historic City Walk', 'Cathedral Visit', 'Local Art Workshop'],
    party: ['Pub Crawl', 'VIP Club Entry', 'Sunset Party Boat', 'Rooftop Bar Experience'],
    nature: ['Mountain Hiking', 'Forest Trail', 'National Park Visit', 'Waterfall Expedition'],
    food: ['Culinary Tasting Tour', 'Local Cooking Class', 'Wine Tasting', 'Street Food Market'],
    relax: ['Spa Day Pass', 'Yoga Session', 'Meditation Retreat', 'Thermal Bath Entry'],
    shopping: ['Designer Outlet Visit', 'Local Market Tour', 'Souvenir Shopping', 'Fashion District Walk'],
    family: ['Amusement Park Ticket', 'Zoo Visit', 'Aquarium Tour', 'Family Picnic Spot'],
    generic: ['City Sightseeing', 'Hop-on Hop-off Bus', 'Local Park Visit', 'River Cruise']
};

export class ActivityProvider {
    static getMatches(seed: number, destination: string, userTags: string[]): ActivityMatch[] {
        const rng = new SeededRandom(seed);
        const matches: ActivityMatch[] = [];

        // Determine potential activities
        let pool: string[] = [];
        let primaryTag = 'generic';

        if (userTags.length > 0) {
            primaryTag = rng.pick(userTags);
            userTags.forEach(tag => {
                if (ACTIVITIES[tag]) pool.push(...ACTIVITIES[tag]);
            });
        }

        if (pool.length === 0) {
            pool = ACTIVITIES['generic'];
        }

        // Generate 1-2 activities
        const count = 1 + Math.floor(rng.next() * 2);

        for (let i = 0; i < count; i++) {
            const name = `${rng.pick(pool)} in ${destination}`;
            const activity: Activity = {
                id: `act-${seed}-${i}`,
                name,
                description: `Enjoy a wonderful ${name.toLowerCase()}. Top rated by travelers like you.`,
                priceEUR: rng.range(10, 100),
                category: primaryTag
            };

            matches.push({
                activity,
                reason: ['Matching your preference'],
                matchScore: 0.9
            });
        }

        return matches;
    }
}
