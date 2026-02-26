import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import OrganizationSection from '@/components/OrganizationSection';
import VisionMissionSection from '@/components/VisionMissionSection';
import ValuesSection from '@/components/ValuesSection';
import ServicesSection from '@/components/ServicesSection';
import ProductsSection from '@/components/ProductsSection';
import LegalitySection from '@/components/LegalitySection';
import CertificatesSection from '@/components/CertificatesSection';
import ClientsSection from '@/components/ClientsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <OrganizationSection />
      <VisionMissionSection />
      <ValuesSection />
      <ServicesSection />
      <ProductsSection />
      <LegalitySection />
      <CertificatesSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
