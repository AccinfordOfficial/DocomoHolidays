
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Star, Gift } from 'lucide-react';

const MembershipSection = () => {
  const plans = [
    {
      name: "Standard",
      icon: Star,
      price: "Free",
      period: "",
      color: "text-muted-foreground",
      bgColor: "bg-muted/20",
      features: [
        "Basic flight search",
        "Hotel bookings",
        "Email support",
        "Standard deals"
      ]
    },
    {
      name: "Premium",
      icon: Gift,
      price: "₹2,999",
      period: "/year",
      color: "text-primary",
      bgColor: "travel-gradient",
      features: [
        "Priority customer support",
        "Exclusive deals & discounts",
        "Free cancellation",
        "Loyalty points",
        "Travel insurance",
        "Airport lounge access (2x/year)"
      ],
      popular: true
    },
    {
      name: "Lifetime",
      icon: Crown,
      price: "₹25,000",
      period: "one-time",
      color: "text-accent",
      bgColor: "purple-gradient",
      features: [
        "All Premium benefits",
        "Unlimited airport lounge access",
        "Personal travel consultant",
        "VIP customer support",
        "Exclusive vacation packages",
        "Free travel insurance for life",
        "Priority booking",
        "Special member events"
      ]
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Club Membership & Lifetime Access
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Join our exclusive travel club and unlock premium benefits, special discounts, and lifetime access to amazing deals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-fade-up" style={{animationDelay: '0.2s'}}>
          {plans.map((plan, index) => (
            <Card 
              key={plan.name} 
              className={`relative overflow-hidden hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'border-primary shadow-lg scale-105' : ''
              } animate-fade-up`}
              style={{animationDelay: `${0.1 * index}s`}}
            >
              {plan.popular && (
                <Badge className="absolute top-4 right-4 orange-gradient text-white border-0">
                  Most Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${plan.bgColor} flex items-center justify-center`}>
                  <plan.icon className={`w-8 h-8 ${plan.name === 'Standard' ? 'text-muted-foreground' : 'text-white'}`} />
                </div>
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="text-center">
                  <span className={`text-3xl font-bold ${plan.color}`}>{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-6">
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
                >
                  {plan.name === 'Standard' ? 'Get Started' : `Choose ${plan.name}`}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up" style={{animationDelay: '0.5s'}}>
          <p className="text-muted-foreground mb-4">
            All plans include access to our mobile app and basic customer support
          </p>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
            Compare All Features
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
