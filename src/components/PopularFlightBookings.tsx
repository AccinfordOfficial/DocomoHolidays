import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, Users, PlaneTakeoff } from 'lucide-react';

const popularFlights = [
  {
    id: 1,
    route: "Mumbai → Delhi",
    airline: "IndiGo",
    duration: "2h 10m",
    price: "₹4,200",
    originalPrice: "₹5,000",
    rating: 4.7,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    features: ["Non-stop", "Free Meal", "Morning Departure", "Flexible Fare"],
    discount: "16% OFF"
  },
  {
    id: 2,
    route: "Delhi → Bengaluru",
    airline: "Air India",
    duration: "2h 45m",
    price: "₹5,800",
    originalPrice: "₹6,900",
    rating: 4.6,
    reviews: 198,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    features: ["Non-stop", "In-flight Entertainment", "Evening Departure", "Refundable"],
    discount: "16% OFF"
  },
  {
    id: 3,
    route: "Bengaluru → Goa",
    airline: "SpiceJet",
    duration: "1h 20m",
    price: "₹3,100",
    originalPrice: "₹3,800",
    rating: 4.8,
    reviews: 154,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    features: ["Non-stop", "Window Seat", "Afternoon Departure", "Free Baggage"],
    discount: "18% OFF"
  }
];

const PopularFlightBookings = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Popular Flight Bookings
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the most booked flights by our travelers and grab the best deals for your next journey!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-up" style={{animationDelay: '0.2s'}}>
          {popularFlights.map((flight, index) => (
            <Card key={flight.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-up" style={{animationDelay: `${0.1 * index}s`}}>
              <div className="relative overflow-hidden">
                <img
                  src={flight.image}
                  alt={flight.route}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3 orange-gradient text-white border-0">
                  {flight.discount}
                </Badge>
                <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{flight.rating}</span>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg mb-1 group-hover:text-primary transition-colors flex items-center gap-2">
                      <PlaneTakeoff className="w-5 h-5 text-primary" />
                      {flight.route}
                    </CardTitle>
                    <div className="flex items-center text-muted-foreground text-sm mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {flight.airline}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {flight.duration}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{flight.price}</div>
                    <div className="text-sm text-muted-foreground line-through">{flight.originalPrice}</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {flight.features.map((feature, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-1" />
                    {flight.reviews} reviews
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
            View All Flights
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularFlightBookings;