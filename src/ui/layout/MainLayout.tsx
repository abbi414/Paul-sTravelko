import { ArrowLeft } from 'lucide-react';
import { useAppStore } from '../../store/store';
import { Stepper } from '../components/Stepper';
import { Background } from '../components/Background';
import { Footer } from '../components/Footer';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const { state, dispatch } = useAppStore();

    return (
        <div className="min-h-screen text-slate-900 font-sans flex flex-col relative">
            <Background />

            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 transition-all duration-300">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {state.currentStep > 1 && (
                            <button
                                onClick={() => dispatch({ type: 'GO_BACK' })}
                                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
                                aria-label="Go Back"
                            >
                                <ArrowLeft size={20} />
                            </button>
                        )}
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => dispatch({ type: 'RESET' })}>
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/20">T</div>
                            <h1 className="text-xl font-bold tracking-tight text-slate-800">TravelMeta</h1>
                        </div>
                    </div>
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wider border border-slate-200 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
                        Offline Mode
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 relative z-10">
                <Stepper />
                <div className="mt-12">
                    {children}
                </div>
            </main>

            <Footer />
        </div>
    );
}
