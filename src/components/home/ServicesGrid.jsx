import { Wrench, Zap, BookOpen, Sparkles, Thermometer, Car, ArrowRight } from 'lucide-react';

const categories = [
    { id: 1, name: 'Plumber', icon: Wrench, color: 'bg-blue-100 text-blue-600' },
    { id: 2, name: 'Electrician', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
    { id: 3, name: 'Home Cleaner', icon: Sparkles, color: 'bg-purple-100 text-purple-600' },
    { id: 4, name: 'AC Repair', icon: Thermometer, color: 'bg-cyan-100 text-cyan-600' },
    { id: 5, name: 'Tutors', icon: BookOpen, color: 'bg-pink-100 text-pink-600' },
    { id: 6, name: 'Mechanic', icon: Car, color: 'bg-orange-100 text-orange-600' },
];

export default function ServicesGrid() {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Popular Services</h2>
                        <p className="text-slate-600 text-lg">
                            Explore our most requested services. Verified experts ready to help.
                        </p>
                    </div>
                    <a href="#" className="hidden md:flex items-center text-primary-600 font-semibold hover:underline mt-4 md:mt-0">
                        View all services <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            className="group flex flex-col items-center p-6 bg-slate-50 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer border border-transparent hover:border-primary-100 hover:bg-white"
                        >
                            <div className={`p-4 rounded-full mb-4 transition-transform group-hover:scale-110 ${cat.color}`}>
                                <cat.icon className="w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-slate-800 text-center">{cat.name}</h3>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a href="#" className="inline-flex items-center text-primary-600 font-semibold hover:underline">
                        View all services <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}
