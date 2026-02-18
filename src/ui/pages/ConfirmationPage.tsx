import { useAppStore } from '../../store/store';
import { CheckCircle, Home } from 'lucide-react';

export function ConfirmationPage() {
    const { state, dispatch } = useAppStore();
    const { bookingConfirmation } = state;

    if (!bookingConfirmation) return null;

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 shadow-sm">
                <CheckCircle size={40} />
            </div>

            <div className="space-y-2">
                <h1 className="text-4xl font-bold text-slate-900">Booking Confirmed!</h1>
                <p className="text-slate-600 text-lg">Your trip has been booked successfully.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 w-full max-w-md shadow-inner">
                <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Booking Reference</span>
                        <span className="font-mono font-bold text-slate-900">{bookingConfirmation.id}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Amount Paid</span>
                        <span className="font-medium">€{bookingConfirmation.totalPaid}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Sent to</span>
                        <span className="font-medium">{bookingConfirmation.customerEmail}</span>
                    </div>
                </div>
            </div>

            <button
                onClick={() => dispatch({ type: 'RESET' })}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mt-8"
            >
                <Home size={18} />
                Return to Home
            </button>
        </div>
    );
}
