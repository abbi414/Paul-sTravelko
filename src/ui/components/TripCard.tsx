import type { TripOption, ActivityMatch } from '../../domain/models';
import { Plane, ArrowRight, MapPin, Euro } from 'lucide-react';

interface TripCardProps {
    trip: TripOption;
    onClick: (trip: TripOption) => void;
    rank?: number;
}

export function TripCard({ trip, onClick }: TripCardProps) {
    const { hotel, flights, activities, totalCost, score } = trip;
    const outbound = flights.outbound;
    const inbound = flights.inbound;

    return (
        <div
            onClick={() => onClick(trip)}
            className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden relative"
        >
            {/* Score Badge */}
            <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md z-10">
                {(score * 100).toFixed(0)}% Match
            </div>

            {/* Image Banner (Mock) */}
            <div className="h-40 bg-slate-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {/* Imagine a real image here based on hotel id */}
                <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{hotel.name}</h3>
                    <div className="flex items-center text-sm gap-1 opacity-90">
                        <MapPin size={14} />
                        <span>{hotel.address.city}, {hotel.address.country}</span>
                    </div>
                </div>
            </div>

            <div className="p-5 space-y-4">

                {/* Flights */}
                <div className="space-y-3">
                    {/* Outbound */}
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                            <Plane className="text-slate-400 rotate-45" size={16} />
                            <div>
                                <div className="font-semibold text-slate-700">{outbound.carrier}</div>
                                <div className="text-xs text-slate-500">{outbound.departureTime} - {outbound.arrivalTime}</div>
                            </div>
                        </div>
                        <div className="text-xs text-slate-500 font-mono">
                            {outbound.origin} <ArrowRight size={10} className="inline" /> {outbound.destination}
                        </div>
                    </div>

                    {/* Inbound */}
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                            <Plane className="text-slate-400 -rotate-135" size={16} />
                            <div>
                                <div className="font-semibold text-slate-700">{inbound.carrier}</div>
                                <div className="text-xs text-slate-500">{inbound.departureTime} - {inbound.arrivalTime}</div>
                            </div>
                        </div>
                        <div className="text-xs text-slate-500 font-mono">
                            {inbound.origin} <ArrowRight size={10} className="inline" /> {inbound.destination}
                        </div>
                    </div>
                </div>

                <div className="h-px bg-slate-100" />

                {/* Activities Preview */}
                <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Included Activities</p>
                    <div className="flex flex-wrap gap-2">
                        {activities.slice(0, 3).map((act: ActivityMatch, i: number) => (
                            <span key={i} className="inline-flex items-center px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-medium">
                                {act.activity.name}
                            </span>
                        ))}
                        {activities.length > 3 && (
                            <span className="text-xs text-slate-400 self-center">+{activities.length - 3} more</span>
                        )}
                    </div>
                </div>

                <div className="pt-2 flex items-end justify-between">
                    <div>
                        <div className="text-xs text-slate-500">Total Price</div>
                        <div className="text-2xl font-bold text-slate-900 flex items-center">
                            {totalCost} <Euro size={20} className="ml-1 text-slate-400" />
                        </div>
                    </div>
                    <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 transition-transform">
                        View Deal
                    </button>
                </div>

            </div>
        </div>
    );
}
