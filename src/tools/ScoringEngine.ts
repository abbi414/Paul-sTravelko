import type { TripOption, Questionnaire } from '../domain/models';

export class ScoringEngine {
    static rank(options: TripOption[], criteria: Questionnaire): TripOption[] {
        return options.map(option => {
            let score = option.score;

            // Adjust based on budget
            if (criteria.budgetEUR > 0) {
                const ratio = option.totalCost / criteria.budgetEUR;
                if (ratio > 1) score -= (ratio - 1) * 0.5; // Penalty for over budget
                else score += (1 - ratio) * 0.2; // Bonus for under budget
            }

            // Adjust based on preferences (already factored in Mock, but let's refine)
            const matchCount = option.activities.length;
            score += matchCount * 0.05;

            return { ...option, score: Math.min(1, Math.max(0, score)) };
        }).sort((a, b) => b.score - a.score);
    }
}
