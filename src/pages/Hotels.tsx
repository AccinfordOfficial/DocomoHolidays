
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';

const Hotels = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />
      
      <HeroBanner
        title="Discover Amazing Hotels"
        subtitle="Find and book the perfect accommodation for your stay with best prices guaranteed"
        backgroundImage="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&h=400&fit=crop"
        ctaText="Search Hotels"
        ctaAction={() => console.log('Search hotels')}
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-8">Hotel Booking</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Discover and book amazing hotels worldwide
          </p>
          <p className="text-lg text-muted-foreground">
            Hotel booking system coming soon...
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

export default Hotels;
