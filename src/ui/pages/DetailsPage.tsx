import { useAppStore } from '../../store/store';
import { Plane, MapPin, Star, CheckCircle, ArrowLeft, Euro } from 'lucide-react';
import type { ActivityMatch } from '../../domain/models';

export function DetailsPage() {
    const { state, dispatch } = useAppStore();
    const { selectedTrip } = state;

    if (!selectedTrip) {
        return (
            <div className="text-center py-20">
                <p>No trip selected.</p>
                <button onClick={() => dispatch({ type: 'GO_BACK' })} className="text-blue-600 underline">
                    Go Back
                </button>
            </div>
        );
    }

    const { hotel, flights, activities, totalCost } = selectedTrip;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button
                onClick={() => dispatch({ type: 'GO_BACK' })}
                className="flex items-center text-slate-500 hover:text-slate-800 transition-colors"
            >
                <ArrowLeft size={20} className="mr-1" /> Back to Results
            </button>

            {/* Header / Hotel Hero */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="h-64 bg-slate-200 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                        Top Hotel Image Area
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                        <h1 className="text-4xl font-bold text-white">{hotel.name}</h1>
                        <div className="flex items-center text-white/90 gap-2 mt-2">
                            <div className="flex text-yellow-400">
                                {[...Array(Math.floor(hotel.rating))].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <span>•</span>
                            <MapPin size={16} />
                            <span>{hotel.address.street}, {hotel.address.city}, {hotel.address.country}</span>
                        </div>
                    </div>
                </div>
                <div className="p-8">
                    <h3 className="text-lg font-semibold mb-2">About this stay</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Experience world-class service at {hotel.name}. Located in the heart of {hotel.address.city},
                        this top-rated hotel offers luxury amenities including {hotel.amenities.join(', ')}.
                    </p>
                </div>
            </div>

            {/* Flights */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                    <Plane className="mr-2" /> Flight Itinerary
                </h3>

                <div className="space-y-8">
                    {/* Outbound */}
                    <div className="relative pl-8 border-l-2 border-slate-200">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white" />
                        <div className="mb-1 text-sm text-slate-500">Outbound • {flights.outbound.carrier}</div>
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-lg font-bold">{flights.outbound.departureTime}</div>
                                <div className="text-slate-600">{flights.outbound.origin}</div>
                            </div>
                            <div className="flex-1 px-8 text-center text-xs text-slate-400 mt-2">
                                <hr className="border-t-2 border-dotted border-slate-300 mb-1" />
                                {flights.outbound.duration}
                            </div>
                            <div className="text-right">
                                <div className="text-lg font-bold">{flights.outbound.arrivalTime}</div>
                                <div className="text-slate-600">{flights.outbound.destination}</div>
                            </div>
                        </div>
                    </div>

                    {/* Inbound */}
                    <div className="relative pl-8 border-l-2 border-slate-200">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 ring-4 ring-white" />
                        <div className="mb-1 text-sm text-slate-500">Return • {flights.inbound.carrier}</div>
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-lg font-bold">{flights.inbound.departureTime}</div>
                                <div className="text-slate-600">{flights.inbound.origin}</div>
                            </div>
                            <div className="flex-1 px-8 text-center text-xs text-slate-400 mt-2">
                                <hr className="border-t-2 border-dotted border-slate-300 mb-1" />
                                {flights.inbound.duration}
                            </div>
                            <div className="text-right">
                                <div className="text-lg font-bold">{flights.inbound.arrivalTime}</div>
                                <div className="text-slate-600">{flights.inbound.destination}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Activities */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                    <CheckCircle className="mr-2" /> Included Activities
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activities.map((act: ActivityMatch, i: number) => (
                        <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                            <div className="bg-white p-2 rounded-lg shadow-sm">
                                <Star size={16} className="text-blue-600" />
                            </div>
                            <div>
                                <div className="font-semibold text-slate-900">{act.activity.name}</div>
                                <div className="text-sm text-slate-500 line-clamp-2">{act.activity.description}</div>
                                <div className="mt-2 flex gap-2">
                                    {act.reason.map((tag, j) => (
                                        <span key={j} className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Summary & CTA */}
            <div className="sticky bottom-4 bg-white/80 backdrop-blur-md border border-white/20 shadow-2xl p-6 rounded-2xl flex items-center justify-between">
                <div>
                    <div className="text-sm text-slate-500">Total Package Price</div>
                    <div className="text-3xl font-bold text-slate-900 flex items-center">
                        {totalCost} <Euro size={24} className="ml-1 text-slate-400" />
                    </div>
                    <div className="text-xs text-green-600 font-medium">Includes all taxes & fees</div>
                </div>
                <button
                    onClick={() => dispatch({ type: 'PROCEED_TO_BOOKING' })}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all transform hover:-translate-y-1"
                >
                    Book This Trip
                </button>
            </div>
        </div>
    );
}
