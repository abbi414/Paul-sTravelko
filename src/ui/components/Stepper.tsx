import { useAppStore } from '../../store/store';
import { Check } from 'lucide-react';


// I'll inline cn for now if lib/utils doesn't exist, or create it.
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const steps = [
    { id: 1, label: 'Search' },
    { id: 2, label: 'Results' },
    { id: 3, label: 'Details' },
    { id: 4, label: 'Booking' },
    { id: 5, label: 'Confirm' },
];

export function Stepper() {
    const { state } = useAppStore();
    const current = state.currentStep;

    return (
        <div className="w-full py-4">
            <div className="flex items-center justify-between relative">
                {/* Connector Line */}
                <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-0"></div>
                <div
                    className="absolute left-0 top-1/2 h-1 bg-blue-600 -z-0 transition-all duration-500"
                    style={{ width: `${((current - 1) / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step) => {
                    const isCompleted = current > step.id;
                    const isActive = current === step.id;

                    return (
                        <div key={step.id} className="relative z-10 flex flex-col items-center group">
                            <div
                                className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 bg-white",
                                    isActive ? "border-blue-600 text-blue-600 scale-110 shadow-md" :
                                        isCompleted ? "border-blue-600 bg-blue-600 text-white" : "border-gray-300 text-gray-400"
                                )}
                            >
                                {isCompleted ? <Check size={20} /> : <span>{step.id}</span>}
                            </div>
                            <span className={cn(
                                "absolute top-12 text-xs font-semibold whitespace-nowrap transition-colors duration-300",
                                isActive ? "text-blue-600" : isCompleted ? "text-gray-700" : "text-gray-400"
                            )}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
