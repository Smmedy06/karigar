import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'Anita Sharma',
        role: 'Homeowner, Delhi',
        content: "Finding a reliable plumber was always a headache until I tried Karigar. The professional arrived on time, fixed the issue, and charged exactly what was quoted.",
        rating: 5,
    },
    {
        id: 2,
        name: 'Rajesh Verma',
        role: 'Small Business Owner',
        content: "I use Karigar for all my shop maintenance needs. Electricians, AC repair, you name it. It's so convenient to have a trusted network in one app.",
        rating: 5,
    },
    {
        id: 3,
        name: 'Priya Singh',
        role: 'Teacher',
        content: "Safe and transparent. As a single woman living alone, safety is my priority. Karigar's verified professionals give me peace of mind.",
        rating: 4,
    },
];

export default function Testimonials() {
    return (
        <section id="reviews" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What our neighbors say</h2>
                    <p className="text-slate-600 text-lg">
                        Real stories from people who found the right help.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t) => (
                        <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 ${i < t.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                            <p className="text-slate-700 mb-6 italic leading-relaxed">"{t.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                                    {t.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                                    <p className="text-slate-500 text-xs">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
