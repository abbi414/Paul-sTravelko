# Findings

## Research
- **No external APIs**: Strictly mock data.
- **Deterministic**: Need a seedable PRNG (Pseudo-Random Number Generator).
- **SPA**: Client-side routing required (or simple conditional rendering since it's a stepper).

## Discoveries
- **Offline Requirement**: The app must function 100% without internet after initial load.
- **State Persistence**: Users expect to not lose progress if they navigate back.
- **Explainability**: "Top Reason" is a key requirement for user trust in the ranking.

## Constraints
- **Zero Backend**: All logic in browser JS.
- **De-duplication**: Must handle potential duplicate flight/hotel combinations gracefully.
- **Performance**: 100 items max list size allows for simple array operations, no complex indexing needed.
