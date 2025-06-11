import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Calendar, Users, Star, Wifi, Car, Coffee, Filter } from 'lucide-react';

const mockHotels = [
  {
    id: 1,
    name: "Grand Plaza Hotel",
    location: "Mumbai, Maharashtra",
    rating: 4.5,
    reviews: 234,
    price: "₹3,500",
    originalPrice: "₹4,200",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
    amenities: ["Free WiFi", "Parking", "Restaurant", "Pool"],
    discount: 17
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Goa, India",
    rating: 4.8,
    reviews: 189,
    price: "₹6,800",
    originalPrice: "₹8,000",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400",
    amenities: ["Beach Access", "Spa", "Free WiFi", "Pool"],
    discount: 15
  },
  {
    id: 3,
    name: "Mountain Retreat",
    location: "Manali, Himachal Pradesh",
    rating: 4.3,
    reviews: 156,
    price: "₹2,800",
    originalPrice: "₹3,500",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
    amenities: ["Mountain View", "Heating", "Restaurant", "Parking"],
    discount: 20
  }
];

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

      {/* Search Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-foreground mb-6">Find Hotels</h1>
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  Destination
                </label>
                <Input placeholder="Mumbai" defaultValue="Mumbai" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Check-in
                </label>
                <Input type="date" defaultValue="2024-06-15" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Check-out
                </label>
                <Input type="date" defaultValue="2024-06-18" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  Guests
                </label>
                <Input placeholder="2 Adults, 1 Room" defaultValue="2 Adults, 1 Room" />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1 travel-gradient text-white text-lg py-6">
                <Search className="w-5 h-5 mr-2" />
                Search Hotels
              </Button>
              <Button variant="outline" className="sm:w-auto border-primary text-primary hover:bg-primary hover:text-white">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Available Hotels</h2>
            <div className="text-sm text-muted-foreground">
              Showing {mockHotels.length} properties
            </div>
          </div>

          <div className="space-y-6">
            {mockHotels.map((hotel) => (
              <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Hotel Image */}
                    <div className="relative">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-64 lg:h-full object-cover"
                      />
                      <Badge className="absolute top-3 left-3 orange-gradient text-white border-0">
                        {hotel.discount}% OFF
                      </Badge>
                    </div>
                    {/* Hotel Details */}
                    <div className="lg:col-span-2 p-6">
                      <div className="flex flex-col lg:flex-row lg:justify-between h-full">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-semibold mb-1">{hotel.name}</h3>
                              <div className="flex items-center text-muted-foreground text-sm mb-2">
                                <MapPin className="w-4 h-4 mr-1" />
                                {hotel.location}
                              </div>
                              <div className="flex items-center mb-3">
                                <div className="flex items-center bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm">
                                  <Star className="w-4 h-4 mr-1 fill-current" />
                                  {hotel.rating}
                                </div>
                                <span className="text-sm text-muted-foreground ml-2">
                                  ({hotel.reviews} reviews)
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* Amenities */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                              <div key={idx} className="flex items-center text-sm text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                                {amenity === 'Free WiFi' && <Wifi className="w-3 h-3 mr-1" />}
                                {amenity === 'Parking' && <Car className="w-3 h-3 mr-1" />}
                                {amenity === 'Restaurant' && <Coffee className="w-3 h-3 mr-1" />}
                                <span>{amenity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {/* Price and Book */}
                        <div className="lg:text-right lg:ml-6">
                          <div className="mb-2">
                            <div className="text-sm text-muted-foreground line-through">
                              {hotel.originalPrice}
                            </div>
                            <div className="text-2xl font-bold text-primary">
                              {hotel.price}
                            </div>
                            <div className="text-sm text-muted-foreground">per night</div>
                          </div>
                          <Button className="w-full lg:w-auto travel-gradient text-white hover:opacity-90 mt-4">
                            Book Now
                          </Button>
                          <Button variant="outline" className="w-full lg:w-auto mt-2 border-primary text-primary hover:bg-primary hover:text-white">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              Load More Hotels
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
      <ContactFormFloat />
      <ScrollToTop />
    </div>
  );
};

export default Hotels;