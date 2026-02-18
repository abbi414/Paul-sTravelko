import { useState } from 'react';
import { useAppStore } from '../../store/store';
import type { Questionnaire } from '../../domain/models';
import { MapPin, Calendar, Users, Euro, Briefcase } from 'lucide-react';

export function SearchPage() {
    const { search } = useAppStore();
    const [formData, setFormData] = useState<Questionnaire>({
        startLocation: '',
        destination: '',
        startDate: new Date().toISOString().split('T')[0],
        durationDays: 7,
        travelers: { adults: 2, children: 0 },
        budgetEUR: 2000,
        preferences: []
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const TAGS = ['Beach', 'Nature', 'City', 'Party', 'Relax', 'Culture', 'Food', 'Shopping', 'Family'];

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!formData.startLocation.trim()) newErrors.startLocation = 'Start location required';
        if (!formData.destination.trim()) newErrors.destination = 'Destination required';
        if (!formData.startDate) newErrors.startDate = 'Start date required';
        if ((formData.durationDays || 0) < 1) newErrors.durationDays = 'Duration must be at least 1 day';
        if (formData.budgetEUR <= 0) newErrors.budgetEUR = 'Budget must be positive';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSearch = () => {
        if (validate()) {
            search(formData);
        }
    };

    const toggleTag = (tag: string) => {
        const lowerTag = tag.toLowerCase();
        setFormData(prev => ({
            ...prev,
            preferences: prev.preferences.includes(lowerTag)
                ? prev.preferences.filter(t => t !== lowerTag)
                : [...prev.preferences, lowerTag]
        }));
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                    Find Your Perfect Trip
                </h1>
                <p className="text-lg text-slate-600">
                    Tell us what you need, and we'll build the perfect package.
                </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 space-y-6">

                {/* Locations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">From</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.startLocation ? 'border-red-500' : 'border-slate-200'}`}
                                placeholder="Your City"
                                value={formData.startLocation}
                                onChange={e => setFormData({ ...formData, startLocation: e.target.value })}
                            />
                        </div>
                        {errors.startLocation && <p className="text-xs text-red-500">{errors.startLocation}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">To</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.destination ? 'border-red-500' : 'border-slate-200'}`}
                                placeholder="Dream Destination"
                                value={formData.destination}
                                onChange={e => setFormData({ ...formData, destination: e.target.value })}
                            />
                        </div>
                        {errors.destination && <p className="text-xs text-red-500">{errors.destination}</p>}
                    </div>
                </div>

                {/* Date & Duration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Start Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <input
                                type="date"
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.startDate}
                                onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Duration (Days)</label>
                        <div className="relative">
                            <Briefcase className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <input
                                type="number"
                                min="1"
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.durationDays}
                                onChange={e => setFormData({ ...formData, durationDays: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                    </div>
                </div>

                {/* Travelers & Budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Travelers</label>
                        <div className="relative">
                            <Users className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <select
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
                                value={formData.travelers.adults}
                                onChange={e => setFormData({ ...formData, travelers: { ...formData.travelers, adults: parseInt(e.target.value) } })}
                            >
                                {[1, 2, 3, 4, 5, 6].map(n => (
                                    <option key={n} value={n}>{n} Adults</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Max Budget (€)</label>
                        <div className="relative">
                            <Euro className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <input
                                type="number"
                                step="100"
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.budgetEUR}
                                onChange={e => setFormData({ ...formData, budgetEUR: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                        {errors.budgetEUR && <p className="text-xs text-red-500">{errors.budgetEUR}</p>}
                    </div>
                </div>

                {/* Preferences */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-700">What are you looking for?</label>
                    <div className="flex flex-wrap gap-2">
                        {TAGS.map(tag => (
                            <button
                                key={tag}
                                type="button"
                                onClick={() => toggleTag(tag)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${formData.preferences.includes(tag.toLowerCase())
                                        ? 'bg-blue-600 text-white shadow-md transform scale-105'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        onClick={handleSearch}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Search Packages
                    </button>
                </div>

            </div>
        </div>
    );
}
