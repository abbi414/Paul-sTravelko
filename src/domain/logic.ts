import type { Questionnaire } from './models';
import { hashString } from '../tools/utils'; // We'll move or import this

export class QuestionnaireLogic {
    static normalize(input: Partial<Questionnaire>): Questionnaire {
        const normalized: Questionnaire = {
            startLocation: (input.startLocation || '').trim(),
            destination: (input.destination || '').trim(),
            startDate: input.startDate || new Date().toISOString().split('T')[0],
            travelers: {
                adults: Math.max(1, input.travelers?.adults || 1),
                children: Math.max(0, input.travelers?.children || 0),
            },
            budgetEUR: Math.max(0, input.budgetEUR || 0),
            preferences: (input.preferences || []).map(p => p.trim().toLowerCase()).filter(Boolean),
        };

        // Date Logic: Duration vs End Date
        if (input.endDate) {
            normalized.endDate = input.endDate;
            const start = new Date(normalized.startDate);
            const end = new Date(input.endDate);
            const diffTime = Math.abs(end.getTime() - start.getTime());
            normalized.durationDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        } else if (input.durationDays) {
            normalized.durationDays = Math.max(1, input.durationDays);
            const start = new Date(normalized.startDate);
            start.setDate(start.getDate() + normalized.durationDays);
            normalized.endDate = start.toISOString().split('T')[0];
        } else {
            // Default
            normalized.durationDays = 7;
            const start = new Date(normalized.startDate);
            start.setDate(start.getDate() + 7);
            normalized.endDate = start.toISOString().split('T')[0];
        }

        return normalized;
    }

    static generateSeed(q: Questionnaire): number {
        // Deterministic hash based on core fields
        const key = `${q.startLocation.toLowerCase()}|${q.destination.toLowerCase()}|${q.startDate}|${q.durationDays}|${q.budgetEUR}|${q.preferences.sort().join(',')}`;
        return hashString(key);
    }
}

export class ActivityLogic {
    static classify(text: string): string[] {
        const lower = text.toLowerCase();
        const tags = new Set<string>();

        if (lower.match(/beach|sea|ocean|coast/)) tags.add('beach').add('relax');
        if (lower.match(/nature|hiking|forest|mountain/)) tags.add('nature').add('outdoor');
        if (lower.match(/culture|city|museum|history/)) tags.add('culture').add('urban');
        if (lower.match(/party|nightlife|club|bar/)) tags.add('party');
        if (lower.match(/wellness|spa|massage/)) tags.add('wellness').add('relax');
        if (lower.match(/food|culinary|dinner|wine/)) tags.add('food');
        if (lower.match(/shop|mall/)) tags.add('shopping');
        if (lower.match(/family|kid|child/)) tags.add('family');
        if (lower.match(/quiet|peace/)) tags.add('quiet').add('relax');

        return Array.from(tags);
    }
}

export class RefinementLogic {
    static parse(text: string) {
        const lower = text.toLowerCase();
        const effects = {
            budgetWeightArg: 1.0,
            durationWeightArg: 1.0,
            preferredTags: [] as string[],
            avoidTags: [] as string[]
        };

        if (lower.includes('cheap')) effects.budgetWeightArg = 1.5;
        if (lower.includes('luxur')) effects.budgetWeightArg = 0.5; // Care less about budget
        if (lower.includes('short') || lower.includes('quick')) effects.durationWeightArg = 1.5;

        // Map common keywords to tags
        const tags = ActivityLogic.classify(text);
        effects.preferredTags.push(...tags);

        if (lower.includes('quiet')) effects.avoidTags.push('party');

        return effects;
    }
}
