import { ShieldCheck, IndianRupee, Clock, ThumbsUp } from 'lucide-react';

const features = [
    {
        icon: ShieldCheck,
        title: 'Verified Professionals',
        description: 'Every Karigar goes through a strict background check and skill verification process.'
    },
    {
        icon: IndianRupee,
        title: 'Transparent Pricing',
        description: 'No hidden costs. Get fair quotes directly from providers before you book.'
    },
    {
        icon: ThumbsUp,
        title: 'Quality Guaranteed',
        description: 'We ensure high standards. If you are not satisfied, our support team is here to help.'
    },
    {
        icon: Clock,
        title: 'Punctual Service',
        description: 'Your time is valued. Our professionals are committed to arriving on schedule.'
    }
];

export default function TrustSection() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Visual Side */}
                    <div className="flex-1 w-full relative">
                        <div className="grid grid-cols-2 gap-4">
                            {/* Placeholder grid images */}
                            <div className="aspect-square bg-slate-100 rounded-2xl"></div>
                            <div className="aspect-square bg-slate-200 rounded-2xl translate-y-8"></div>
                        </div>
                        {/* Overlay Card */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl w-64 text-center">
                            <p className="text-4xl font-bold text-primary-600 mb-1">4.8/5</p>
                            <p className="text-slate-600 font-medium">Average User Rating</p>
                            <div className="flex justify-center gap-1 text-yellow-500 mt-2">
                                {[1, 2, 3, 4, 5].map(i => <ShieldCheck key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Why thousands trust <span className="text-primary-600">Karigar</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-10">
                            We are building a community of reliable, skilled professionals who take pride in their work.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8">
                            {features.map((feature, idx) => (
                                <div key={idx} className="flex flex-col gap-3">
                                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-700">
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-lg">{feature.title}</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
