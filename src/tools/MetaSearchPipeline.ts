import type { Questionnaire, TripOption } from '../domain/models';
import { MockProvider } from './MockProvider';
import { ScoringEngine } from './ScoringEngine';

export class MetaSearchPipeline {
    static search(criteria: Questionnaire): TripOption[] {
        // 1. Fetch raw options
        let options = MockProvider.generateOptions(criteria);

        // 2. Score & Rank
        options = ScoringEngine.rank(options, criteria);

        // 3. Deduplicate (Simulated)
        // In a real app, we'd check for identical flight+hotel combos

        return options;
    }
}
