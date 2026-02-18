import { useAppStore } from '../../store/store';
import { TripCard } from '../components/TripCard';
import type { TripOption } from '../../domain/models';

export function ResultsPage() {
    const { state, dispatch } = useAppStore();
    const { tripOptions, questionnaire, isLoading } = state;

    const handleSelectTrip = (trip: TripOption) => {
        dispatch({ type: 'SELECT_TRIP', payload: trip });
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-slate-600 font-medium">Curating the best packages for you...</p>
            </div>
        );
    }

    if (tripOptions.length === 0) {
        return (
            <div className="text-center py-20">
                <h3 className="text-xl font-semibold text-slate-900">No matching trips found.</h3>
                <p className="text-slate-500 mt-2">Try adjusting your budget or dates.</p>
                <button
                    onClick={() => dispatch({ type: 'RESET' })}
                    className="mt-6 text-blue-600 hover:underline font-medium"
                >
                    Start Over
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        We found {tripOptions.length} packages for {questionnaire.destination}
                    </h2>
                    <p className="text-slate-600">
                        {new Date(questionnaire.startDate).toLocaleDateString()} • {questionnaire.durationDays} Days • {questionnaire.travelers.adults + questionnaire.travelers.children} Travelers
                    </p>
                </div>

                {/* Simple Refinement - Tag Filters (Just purely visual/mock for now unless we implement filtering in state) */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {['Under Budget', 'Top Rated', 'Near Beach'].map(filter => (
                        <button key={filter} className="px-3 py-1 rounded-full border border-slate-200 text-sm whitespace-nowrap hover:bg-slate-50">
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tripOptions.map((trip, idx) => (
                    <TripCard
                        key={trip.id}
                        trip={trip}
                        onClick={handleSelectTrip}
                        rank={idx + 1}
                    />
                ))}
            </div>

            <div className="text-center pt-8">
                <p className="text-sm text-slate-400">
                    Prices include flights, hotel, and checked activities.
                </p>
            </div>
        </div>
    );
}
