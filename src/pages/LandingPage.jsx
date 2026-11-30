import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import ServicesGrid from "../components/home/ServicesGrid";
import HowItWorks from "../components/home/HowItWorks";
import TrustSection from "../components/home/TrustSection";
import DualRoleSection from "../components/home/DualRoleSection";
import Testimonials from "../components/home/Testimonials";
import Footer from "../components/layout/Footer";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
            <Navbar />
            <main>
                <HeroSection />
                <ServicesGrid />
                <HowItWorks />
                <TrustSection />
                <DualRoleSection />
                <Testimonials />
            </main>
            <Footer />
        </div>
    );
}
