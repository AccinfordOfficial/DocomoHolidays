
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';

const Membership = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />
      
      <HeroBanner
        title="Join Our Exclusive Membership"
        subtitle="Unlock exclusive benefits, special discounts, and premium travel experiences"
        backgroundImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=400&fit=crop"
        ctaText="Become a Member"
        ctaAction={() => console.log('Join membership')}
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-8">Membership Benefits</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Join our exclusive membership program and enjoy premium benefits
          </p>
          <p className="text-lg text-muted-foreground">
            Membership details coming soon...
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

export default Membership;
