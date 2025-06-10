
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, Users } from 'lucide-react';

const FeaturedPackages = () => {
  const packages = [
    {
      id: 1,
      title: "Bali Paradise Getaway",
      location: "Bali, Indonesia",
      duration: "7 Days / 6 Nights",
      price: "₹45,000",
      originalPrice: "₹55,000",
      rating: 4.8,
      reviews: 127,
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400",
      features: ["4-Star Hotel", "All Meals", "Airport Transfer", "Guided Tours"],
      discount: "18% OFF"
    },
    {
      id: 2,
      title: "Swiss Alps Adventure",
      location: "Switzerland",
      duration: "10 Days / 9 Nights",
      price: "₹1,25,000",
      originalPrice: "₹1,45,000",
      rating: 4.9,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400",
      features: ["5-Star Resort", "Adventure Activities", "Cable Car Rides", "Local Guide"],
      discount: "14% OFF"
    },
    {
      id: 3,
      title: "Maldives Luxury Escape",
      location: "Maldives",
      duration: "5 Days / 4 Nights",
      price: "₹85,000",
      originalPrice: "₹1,00,000",
      rating: 4.9,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      features: ["Water Villa", "All Inclusive", "Spa Treatment", "Water Sports"],
      discount: "15% OFF"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Travel Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked travel packages designed to give you the perfect vacation experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-up" style={{animationDelay: '0.2s'}}>
          {packages.map((pkg, index) => (
            <Card key={pkg.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-up" style={{animationDelay: `${0.1 * index}s`}}>
              <div className="relative overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3 orange-gradient text-white border-0">
                  {pkg.discount}
                </Badge>
                <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{pkg.rating}</span>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg mb-1 group-hover:text-primary transition-colors">
                      {pkg.title}
                    </CardTitle>
                    <div className="flex items-center text-muted-foreground text-sm mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {pkg.location}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {pkg.duration}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{pkg.price}</div>
                    <div className="text-sm text-muted-foreground line-through">{pkg.originalPrice}</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-1" />
                    {pkg.reviews} reviews
                  </div>
                </div>

                <Button className="w-full travel-gradient text-white hover:opacity-90">
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
            View All Packages
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
