
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedPackages from '@/components/FeaturedPackages';
import MembershipSection from '@/components/MembershipSection';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';
import PopularDestinations from '@/components/PopularDestinations';
import PopularFlightBookings from '@/components/PopularFlightBookings';
import OfferBanner from '@/components/OfferBanner';


const Index = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />
      <Hero />
      <PopularFlightBookings/>
      <FeaturedPackages />
      <OfferBanner/>
      <MembershipSection />
      <PopularDestinations/>
      
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppFloat />
      <ContactFormFloat />
      <ScrollToTop />
    </div>
  );
};

export default Index;
