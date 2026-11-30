import { useState, useEffect } from 'react';
import { Menu, X, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from '../shared/Button';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Find Services', href: '#services' },
        { name: 'Become a Karigar', href: '#provider' },
        { name: 'How It Works', href: '#how-it-works' },
        { name: 'Reviews', href: '#reviews' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2">
                        <span className={cn(
                            "text-2xl font-bold tracking-tight",
                            isScrolled ? "text-primary-700" : "text-primary-800"
                        )}>
                            Karigar
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary-600",
                                    isScrolled ? "text-slate-600" : "text-slate-700"
                                )}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <a
                            href="#login"
                            className={cn(
                                "text-sm font-semibold hover:underline",
                                isScrolled ? "text-primary-700" : "text-primary-800"
                            )}
                        >
                            Log In
                        </a>
                        <Button size="sm" variant="primary">Sign Up</Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-slate-700"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl md:hidden flex flex-col p-4 gap-4 animate-in slide-in-from-top-5">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-slate-600 font-medium py-2 border-b border-gray-50 last:border-0"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="flex flex-col gap-3 mt-2">
                        <Button variant="outline" className="w-full justify-center">Log In</Button>
                        <Button variant="primary" className="w-full justify-center">Sign Up</Button>
                    </div>
                </div>
            )}
        </nav>
    );
}
