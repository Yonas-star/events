import Header from '@/components/Header';
import Hero from '@/components/Hero';
import EventSection from '@/components/EventSection';
import AboutAutomate from '@/components/AboutAutomate';
import ServicesSection from '@/components/ServicesSection'; // Add this
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      <Hero />
      <EventSection />
      <AboutAutomate />
      <ServicesSection /> {/* Add this */}
      <CTASection />
      <Footer />
    </div>
  );
}