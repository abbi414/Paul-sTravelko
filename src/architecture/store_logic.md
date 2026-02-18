# Layer 2: Navigation & State Management (SOP)

## Goal
Manage the global application state and transition logic between the 5 steps of the flow.

## State Interface
```typescript
interface AppState {
  currentStep: number; // 1: Search, 2: Results, 3: Details, 4: Booking, 5: Confirmation
  searchCriteria: SearchCriteria;
  tripOptions: TripOption[];
  selectedTrip: TripOption | null;
  bookingConfirmation: BookingConfirmation | null;
  isLoading: boolean;
  error: string | null;
}
```

## Actions
1. **setSearchCriteria(criteria: SearchCriteria)**: Updates the search inputs.
2. **performSearch()**: 
   - Sets `isLoading = true`.
   - Calls `MockProvider.generateOptions(criteria)`.
   - Sets `tripOptions` and advances to Step 2.
   - Sets `isLoading = false`.
3. **selectTrip(tripId: string)**:
   - Finds trip in `tripOptions`.
   - Sets `selectedTrip`.
   - Advances to Step 3.
4. **confirmBooking(passengerInfo: PassengerInfo)**:
   - simple validation.
   - Generates `BookingConfirmation`.
   - Advances to Step 5.
5. **goBack()**: Decrements `currentStep` if > 1.
6. **reset()**: Clears all state and returns to Step 1.

## Invariants
- **Persistence**: State is saved to `localStorage` on every change.
- **Validation**: Cannot advance step if data is missing.
- **Error Handling**: Any error in `performSearch` sets `error` state.
