
import { Card, CardContent } from '@/components/ui/card';
import HeroBanner from '@/components/HeroBanner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';
import { Target, Heart, Award, Users, Globe, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To make travel accessible and memorable for everyone by providing exceptional service and competitive prices."
    },
    {
      icon: Heart,
      title: "Our Vision",
      description: "To be India's most trusted travel partner, connecting people with their dream destinations worldwide."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our service, from booking to your return journey."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Our customers are at the heart of everything we do. Your satisfaction is our success."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "With partnerships worldwide, we bring you the best travel experiences across the globe."
    },
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "Your safety and trust are paramount. We ensure secure bookings and reliable service."
    }
  ];

  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />
      
      <HeroBanner
        title="About Docomo Holidays"
        subtitle="Your trusted travel partner for amazing destinations and unforgettable experiences"
        backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=400&fit=crop"
      />

      <div className="container mx-auto px-4 py-16">
        {/* Company Overview */}
        <section className="mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Docomo Holidays is a premier travel company dedicated to creating extraordinary travel experiences. 
              Founded with a passion for exploration and discovery, we have been helping travelers realize their 
              dreams for over a decade. Our expertise spans across domestic and international destinations, 
              offering everything from budget-friendly packages to luxury escapes.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With our headquarters in India and a network of partners worldwide, we bring you competitive prices, 
              personalized service, and the peace of mind that comes with booking through a trusted travel partner. 
              Whether you're planning a family vacation, romantic getaway, or adventure trip, we're here to make it happen.
            </p>
          </div>
        </section>

        {/* Mission, Vision & Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 docomo-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Statistics */}
        <section className="bg-primary/5 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey in Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <div className="text-muted-foreground">Years of Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Destinations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Customer Support</div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Docomo Holidays?</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Expert Travel Planning</h3>
                <p className="text-muted-foreground">Our experienced travel consultants craft personalized itineraries tailored to your preferences and budget.</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Best Price Guarantee</h3>
                <p className="text-muted-foreground">We offer competitive pricing and our best price guarantee ensures you get the best value for your money.</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">24/7 Support</h3>
                <p className="text-muted-foreground">Our dedicated support team is available round the clock to assist you before, during, and after your trip.</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Secure Booking</h3>
                <p className="text-muted-foreground">Your personal and payment information is protected with industry-standard security measures.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default About;
