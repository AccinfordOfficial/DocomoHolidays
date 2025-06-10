
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedPackages from '@/components/FeaturedPackages';
import MembershipSection from '@/components/MembershipSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedPackages />
      <MembershipSection />
      <Footer />
    </div>
  );
};

export default Index;
