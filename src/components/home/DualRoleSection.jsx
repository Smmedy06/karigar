import Button from '../shared/Button';
import { User, Briefcase } from 'lucide-react';

export default function DualRoleSection() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="rounded-3xl overflow-hidden bg-slate-900 shadow-2xl flex flex-col md:flex-row">

                    {/* Customer Side */}
                    <div className="flex-1 p-10 md:p-16 text-center md:text-left border-b md:border-b-0 md:border-r border-slate-700/50">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-900/50 rounded-xl text-primary-400 mb-6">
                            <User className="w-6 h-6" />
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-4">For Customers</h3>
                        <p className="text-slate-300 mb-8 max-w-sm mx-auto md:mx-0">
                            Need something fixed, cleaned, or built? Find the right expert in minutes. Verified pros, clear pricing.
                        </p>
                        <Button variant="white">Find a Service</Button>
                    </div>

                    {/* Provider Side */}
                    <div className="flex-1 p-10 md:p-16 text-center md:text-left bg-gradient-to-br from-primary-900 to-slate-900">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl text-white mb-6">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-4">For Service Providers</h3>
                        <p className="text-slate-300 mb-8 max-w-sm mx-auto md:mx-0">
                            Are you a skilled Karigar? Join our network, find local jobs, and grow your business on your terms.
                        </p>
                        <Button className="bg-primary-600 hover:bg-primary-500 text-white border-transparent">
                            Join as a Professional
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    );
}
