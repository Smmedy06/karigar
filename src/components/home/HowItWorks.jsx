import { Search, Send, Star, CheckCircle } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Search Nearby',
        description: 'Enter your location and finding the right expert for your needs.',
        icon: Search,
    },
    {
        id: 2,
        title: 'Get Connected',
        description: 'Review profiles, ratings, and choose the best Karigar for the job.',
        icon: Send,
    },
    {
        id: 3,
        title: 'Done & Reviewed',
        description: 'Get the job done to your satisfaction and share your experience.',
        icon: CheckCircle,
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How Karigar Works</h2>
                    <p className="text-slate-600 text-lg">
                        Three simple steps to get your home services sorted.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-10" />

                    {steps.map((step) => (
                        <div key={step.id} className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-full bg-white border-4 border-primary-50 shadow-sm flex items-center justify-center mb-6 z-10">
                                <step.icon className="w-10 h-10 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                            <p className="text-slate-600 max-w-xs">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
