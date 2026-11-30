import { Search, MapPin } from 'lucide-react';
import Button from '../shared/Button';

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-primary-50 to-white" />
            <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary-50/50 -skew-x-12 translate-x-1/2" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 leading-tight mb-6">
                            Find trusted local services, <br className="hidden lg:block" />
                            <span className="text-primary-600">right when you need them.</span>
                        </h1>
                        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                            From leaky taps to home cleaning, connect with verified professionals in your neighborhood instantly. Trustworthy, skilled, and ready to help.
                        </p>

                        {/* Search Box */}
                        <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-2 max-w-2xl mx-auto lg:mx-0 mb-8">
                            <div className="flex-1 flex items-center px-4 py-2 bg-gray-50 rounded-xl">
                                <Search className="text-slate-400 w-5 h-5 mr-3" />
                                <input
                                    type="text"
                                    placeholder="What service do you need?"
                                    className="bg-transparent w-full outline-none text-slate-700 placeholder-slate-400"
                                />
                            </div>
                            <div className="flex-1 flex items-center px-4 py-2 bg-gray-50 rounded-xl">
                                <MapPin className="text-slate-400 w-5 h-5 mr-3" />
                                <input
                                    type="text"
                                    placeholder="Enter your location / Pincode"
                                    className="bg-transparent w-full outline-none text-slate-700 placeholder-slate-400"
                                />
                            </div>
                            <Button size="lg" className="md:w-auto w-full">Search</Button>
                        </div>

                        {/* Dual CTAs */}
                        <div className="flex items-center justify-center lg:justify-start gap-4">
                            <span className="text-slate-500 text-sm font-medium">Are you a skilled professional?</span>
                            <a href="#join" className="text-primary-700 font-semibold hover:underline">Join as a Karigar</a>
                        </div>
                    </div>

                    {/* Hero Image / Illustration Placeholder */}
                    <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-slate-200">
                            {/* Replace with actual image later */}
                            <div className="w-full h-full flex items-center justify-center bg-primary-100 text-primary-300">
                                <span className="text-lg font-semibold">Hero Image: Smiling Service Provider</span>
                            </div>
                        </div>
                        {/* Floating Badges */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
                            <div className="bg-green-100 p-2 rounded-full text-green-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 font-medium">Verified Professionals</p>
                                <p className="text-sm font-bold text-slate-800">100% Trusted</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
