/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { Questionnaire } from '../domain/models';
import { MetaSearchPipeline } from '../tools/MetaSearchPipeline';
import type { AppState, Action } from './types';
import { appReducer, initialState } from './reducer';

// --- Context ---

interface AppContextType {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    search: (criteria: Questionnaire) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// --- Provider ---

const STORAGE_KEY = 'travel_meta_search_state_v2';

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, initialState);

    // Load state from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed.questionnaire) {
                    dispatch({ type: 'LOAD_STATE', payload: parsed });
                }
            } catch (e) {
                console.error('Failed to load state', e);
            }
        }
    }, []);

    // Save state to local storage on change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    // Enhanced Action: Search
    const search = (criteria: Questionnaire) => {
        dispatch({ type: 'SET_CRITERIA', payload: criteria });
        dispatch({ type: 'START_SEARCH' });

        // Emulating async process so UI shows loading state
        setTimeout(() => {
            try {
                const results = MetaSearchPipeline.search(criteria);
                dispatch({ type: 'SEARCH_SUCCESS', payload: results });
            } catch (err) {
                console.error(err);
                dispatch({ type: 'SEARCH_FAILURE', payload: 'Failed to generate results.' });
            }
        }, 800);
    };

    return (
        <AppContext.Provider value={{ state, dispatch, search }}>
            {children}
        </AppContext.Provider>
    );
}

// --- Hook ---

export function useAppStore() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppStore must be used within an AppProvider');
    }
    return context;
}
