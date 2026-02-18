import type { AppState, Action } from './types';
import type { Questionnaire } from '../domain/models';

const initialQuestionnaire: Questionnaire = {
    startLocation: '',
    destination: '',
    startDate: '',
    travelers: { adults: 1, children: 0 },
    budgetEUR: 0,
    preferences: []
};

export const initialState: AppState = {
    currentStep: 1,
    questionnaire: initialQuestionnaire,
    tripOptions: [],
    selectedTrip: null,
    bookingConfirmation: null,
    isLoading: false,
    error: null
};

export function appReducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case 'SET_CRITERIA':
            return { ...state, questionnaire: action.payload };
        case 'START_SEARCH':
            return { ...state, isLoading: true, error: null };
        case 'SEARCH_SUCCESS':
            return {
                ...state,
                isLoading: false,
                tripOptions: action.payload,
                currentStep: 2
            };
        case 'SEARCH_FAILURE':
            return { ...state, isLoading: false, error: action.payload };
        case 'SELECT_TRIP':
            return {
                ...state,
                selectedTrip: action.payload,
                currentStep: 3
            };
        case 'PROCEED_TO_BOOKING':
            return { ...state, currentStep: 4 };
        case 'CONFIRM_BOOKING':
            return {
                ...state,
                bookingConfirmation: action.payload,
                currentStep: 5
            };
        case 'GO_BACK':
            return {
                ...state,
                currentStep: Math.max(1, state.currentStep - 1)
            };
        case 'RESET':
            return initialState;
        case 'LOAD_STATE':
            return action.payload;
        default:
            return state;
    }
}
