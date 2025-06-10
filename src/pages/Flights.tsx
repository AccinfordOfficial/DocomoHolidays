
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';

const Flights = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />
      
      <HeroBanner
        title="Find Your Perfect Flight"
        subtitle="Book flights to destinations worldwide with competitive prices and excellent service"
        backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=400&fit=crop"
        ctaText="Search Flights"
        ctaAction={() => console.log('Search flights')}
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-8">Flight Booking</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Find and book flights to your favorite destinations
          </p>
          <p className="text-lg text-muted-foreground">
            Flight booking system coming soon...
          </p>
        </div>
      </div>
      
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppFloat />
      <ContactFormFloat />
      <ScrollToTop />
    </div>
  );
};

export default Flights;
