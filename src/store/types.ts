import type { Questionnaire, TripOption, BookingConfirmation } from '../domain/models';

export interface AppState {
    currentStep: number;
    questionnaire: Questionnaire;
    tripOptions: TripOption[];
    selectedTrip: TripOption | null;
    bookingConfirmation: BookingConfirmation | null;
    isLoading: boolean;
    error: string | null;
}

export type Action =
    | { type: 'SET_CRITERIA'; payload: Questionnaire }
    | { type: 'START_SEARCH' }
    | { type: 'SEARCH_SUCCESS'; payload: TripOption[] }
    | { type: 'SEARCH_FAILURE'; payload: string }
    | { type: 'SELECT_TRIP'; payload: TripOption }
    | { type: 'PROCEED_TO_BOOKING' }
    | { type: 'CONFIRM_BOOKING'; payload: BookingConfirmation }
    | { type: 'GO_BACK' }
    | { type: 'RESET' }
    | { type: 'LOAD_STATE'; payload: AppState };
