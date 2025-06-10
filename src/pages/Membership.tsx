
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Star, Gift, Users, Shield, Clock, Award } from 'lucide-react';

const Membership = () => {
  const plans = [
    {
      name: "Standard",
      icon: Star,
      price: "Free",
      period: "",
      color: "text-muted-foreground",
      bgColor: "bg-muted/20",
      borderColor: "border-muted",
      features: [
        "Basic flight search",
        "Hotel bookings",
        "Email support",
        "Standard deals",
        "Mobile app access"
      ]
    },
    {
      name: "Premium",
      icon: Gift,
      price: "₹2,999",
      period: "/year",
      color: "text-primary",
      bgColor: "travel-gradient",
      borderColor: "border-primary",
      features: [
        "Priority customer support",
        "Exclusive deals & discounts up to 25%",
        "Free cancellation on bookings",
        "Loyalty points program",
        "Travel insurance included",
        "Airport lounge access (2x/year)",
        "Early access to deals",
        "Mobile app premium features"
      ],
      popular: true,
      savings: "Save ₹15,000+ per year"
    },
    {
      name: "Lifetime",
      icon: Crown,
      price: "₹25,000",
      period: "one-time",
      color: "text-accent",
      bgColor: "purple-gradient",
      borderColor: "border-accent",
      features: [
        "All Premium benefits for life",
        "Unlimited airport lounge access",
        "Personal travel consultant",
        "VIP customer support",
        "Exclusive vacation packages",
        "Free travel insurance for life",
        "Priority booking & upgrades",
        "Special member-only events",
        "Concierge services",
        "Family plan included (up to 4 members)"
      ],
      savings: "Best value for frequent travelers"
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Secure Booking",
      description: "100% secure payment processing and booking protection"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your travel needs"
    },
    {
      icon: Award,
      title: "Best Price Guarantee",
      description: "We guarantee the best prices or we'll match any competitor"
    },
    {
      icon: Users,
      title: "Exclusive Community",
      description: "Connect with fellow travelers and share experiences"
    }
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 travel-gradient text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Club Membership & Lifetime Access
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Join our exclusive travel club and unlock premium benefits, special discounts, and lifetime access to amazing deals
          </p>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={plan.name} 
                className={`relative overflow-hidden hover:shadow-xl transition-all duration-300 ${
                  plan.popular ? `border-2 ${plan.borderColor} shadow-lg scale-105` : ''
                } animate-fade-up`}
                style={{animationDelay: `${0.1 * index}s`}}
              >
                {plan.popular && (
                  <Badge className="absolute top-4 right-4 orange-gradient text-white border-0">
                    Most Popular
                  </Badge>
                )}

                <CardHeader className="text-center pb-4">
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-full ${plan.bgColor} flex items-center justify-center`}>
                    <plan.icon className={`w-10 h-10 ${plan.name === 'Standard' ? 'text-muted-foreground' : 'text-white'}`} />
                  </div>
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="text-center mb-3">
                    <span className={`text-4xl font-bold ${plan.color}`}>{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                  </div>
                  {plan.savings && (
                    <div className="text-sm text-green-600 font-medium">{plan.savings}</div>
                  )}
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full ${
                      plan.name === 'Standard' 
                        ? 'bg-muted text-muted-foreground hover:bg-muted/80' 
                        : plan.name === 'Premium'
                        ? 'travel-gradient text-white hover:opacity-90'
                        : 'purple-gradient text-white hover:opacity-90'
                    }`}
                    size="lg"
                  >
                    {plan.name === 'Standard' ? 'Get Started' : `Choose ${plan.name}`}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose Docomo Holidays Membership?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the difference with our premium travel services and exclusive member benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center animate-fade-up" style={{animationDelay: `${0.1 * index}s`}}>
                <div className="w-16 h-16 mx-auto mb-4 travel-gradient rounded-full flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How do I upgrade my membership?",
                answer: "You can upgrade your membership anytime from your account dashboard or by contacting our support team."
              },
              {
                question: "Can I cancel my membership?",
                answer: "Yes, you can cancel your Premium membership anytime. Lifetime memberships are non-refundable after 30 days."
              },
              {
                question: "What happens to my bookings if I cancel?",
                answer: "All existing bookings remain valid. You'll continue to receive support for current bookings even after cancellation."
              },
              {
                question: "Are there any hidden fees?",
                answer: "No hidden fees. The membership price is all-inclusive with no additional charges for the listed benefits."
              }
            ].map((faq, index) => (
              <Card key={index} className="animate-fade-up" style={{animationDelay: `${0.1 * index}s`}}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Membership;
