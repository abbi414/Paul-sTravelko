import { useState } from 'react';
import { useAppStore } from '../../store/store';
import { hashString } from '../../tools/utils';
import type { BookingConfirmation } from '../../domain/models';
import { ShieldCheck, CreditCard, User } from 'lucide-react';

export function BookingPage() {
    const { state, dispatch } = useAppStore();
    const { selectedTrip } = state;

    const [guestName, setGuestName] = useState('');
    const [email, setEmail] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'paypal'>('credit_card');
    const [isProcessing, setIsProcessing] = useState(false);

    if (!selectedTrip) return null; // Should not happen

    const handleConfirm = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const confirmation: BookingConfirmation = {
            id: `BK-${hashString(guestName + Date.now()).toString().slice(0, 8)}`,
            tripId: selectedTrip.id,
            status: 'confirmed',
            totalPaid: selectedTrip.totalCost,
            customerEmail: email,
            bookingDate: new Date().toISOString()
        };

        dispatch({ type: 'CONFIRM_BOOKING', payload: confirmation });
    };

    return (
        <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold mb-8 text-center">Secure Your Booking</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Form */}
                <div className="md:col-span-2 space-y-6">
                    <form onSubmit={handleConfirm} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold flex items-center">
                                <User className="mr-2 text-blue-500" /> Guest Details
                            </h3>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={guestName}
                                    onChange={e => setGuestName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <hr className="border-slate-100" />

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold flex items-center">
                                <CreditCard className="mr-2 text-blue-500" /> Payment
                            </h3>
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod('credit_card')}
                                    className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium ${paymentMethod === 'credit_card'
                                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                                            : 'border-slate-200 hover:border-slate-300'
                                        }`}
                                >
                                    Credit Card
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod('paypal')}
                                    className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium ${paymentMethod === 'paypal'
                                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                                            : 'border-slate-200 hover:border-slate-300'
                                        }`}
                                >
                                    PayPal
                                </button>
                            </div>

                            {paymentMethod === 'credit_card' && (
                                <div className="p-4 bg-slate-50 rounded-lg text-sm text-slate-500 text-center border border-slate-100">
                                    Mock Payment Form - No real card required.
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                            {isProcessing ? 'Processing Payment...' : `Pay €${selectedTrip.totalCost}`}
                        </button>

                        <div className="flex items-center justify-center text-xs text-slate-400 gap-1">
                            <ShieldCheck size={12} />
                            Generic SSL padding for trust.
                        </div>

                    </form>
                </div>

                {/* Recap Sidebar */}
                <div className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-semibold text-slate-900 mb-4">Order Summary</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-600">Hotel</span>
                                <span className="font-medium">{selectedTrip.hotel.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-600">Flight</span>
                                <span className="font-medium">{selectedTrip.flights.outbound.carrier}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-600">Travelers</span>
                                <span className="font-medium">{state.questionnaire.travelers.adults} Adults</span>
                            </div>
                            <hr className="border-slate-200 my-2" />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>€{selectedTrip.totalCost}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
