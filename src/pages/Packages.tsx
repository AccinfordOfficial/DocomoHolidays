
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, Users, Plane, Building, Camera, Calendar } from 'lucide-react';

const Packages = () => {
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
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=500",
      category: "Beach",
      highlights: ["4-Star Resort", "All Meals Included", "Airport Transfers", "Guided Tours", "Water Sports"],
      discount: "18% OFF",
      includes: ["Flights", "Accommodation", "Meals", "Activities"]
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
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=500",
      category: "Adventure",
      highlights: ["5-Star Hotels", "Cable Car Rides", "Mountain Hiking", "Local Guide", "Photography Tours"],
      discount: "14% OFF",
      includes: ["Flights", "Luxury Hotels", "Adventure Activities", "Guide"]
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
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500",
      category: "Luxury",
      highlights: ["Overwater Villa", "All Inclusive", "Spa Treatments", "Water Sports", "Private Dining"],
      discount: "15% OFF",
      includes: ["Seaplane Transfer", "Water Villa", "All Meals", "Spa"]
    },
    {
      id: 4,
      title: "Kerala Backwaters",
      location: "Kerala, India",
      duration: "6 Days / 5 Nights",
      price: "₹25,000",
      originalPrice: "₹30,000",
      rating: 4.6,
      reviews: 145,
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500",
      category: "Nature",
      highlights: ["Houseboat Stay", "Ayurvedic Spa", "Spice Gardens", "Cultural Shows", "Local Cuisine"],
      discount: "17% OFF",
      includes: ["Accommodation", "Houseboat", "Meals", "Sightseeing"]
    },
    {
      id: 5,
      title: "Japan Cherry Blossom",
      location: "Japan",
      duration: "8 Days / 7 Nights",
      price: "₹95,000",
      originalPrice: "₹1,15,000",
      rating: 4.7,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500",
      category: "Cultural",
      highlights: ["Cherry Blossom Season", "Traditional Ryokan", "Bullet Train", "Temple Visits", "Cultural Experiences"],
      discount: "17% OFF",
      includes: ["Flights", "Hotels", "JR Pass", "Cultural Tours"]
    },
    {
      id: 6,
      title: "Dubai Desert Safari",
      location: "Dubai, UAE",
      duration: "4 Days / 3 Nights",
      price: "₹35,000",
      originalPrice: "₹42,000",
      rating: 4.5,
      reviews: 176,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500",
      category: "Adventure",
      highlights: ["Desert Safari", "Burj Khalifa", "Dubai Mall", "Luxury Hotel", "City Tours"],
      discount: "17% OFF",
      includes: ["Flights", "4-Star Hotel", "Desert Safari", "City Tour"]
    }
  ];

  const categories = ["All", "Beach", "Adventure", "Luxury", "Nature", "Cultural"];

  return (
    <div className="min-h-screen bg-muted/20">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 travel-gradient text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Travel Packages
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Discover our curated travel packages designed to give you the perfect vacation experience
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "travel-gradient text-white" : "border-primary text-primary hover:bg-primary hover:text-white"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card key={pkg.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-up" style={{animationDelay: `${0.1 * index}s`}}>
                <div className="relative overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 orange-gradient text-white border-0">
                    {pkg.discount}
                  </Badge>
                  <Badge className="absolute top-3 right-3 bg-white/90 text-slate-800 border-0">
                    {pkg.category}
                  </Badge>
                  <div className="absolute bottom-3 left-3 bg-white/90 rounded-full px-2 py-1 flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{pkg.rating}</span>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                        {pkg.title}
                      </CardTitle>
                      <div className="flex items-center text-muted-foreground text-sm mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {pkg.location}
                      </div>
                      <div className="flex items-center text-muted-foreground text-sm mb-3">
                        <Clock className="w-4 h-4 mr-1" />
                        {pkg.duration}
                      </div>
                      <div className="flex items-center text-muted-foreground text-sm">
                        <Users className="w-4 h-4 mr-1" />
                        {pkg.reviews} reviews
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary">{pkg.price}</div>
                      <div className="text-sm text-muted-foreground line-through">{pkg.originalPrice}</div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Highlights */}
                  <div className="mb-4">
                    <h4 className="font-medium text-sm mb-2">Package Highlights:</h4>
                    <div className="space-y-1">
                      {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                        <div key={idx} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Includes */}
                  <div className="mb-4">
                    <h4 className="font-medium text-sm mb-2">Includes:</h4>
                    <div className="flex flex-wrap gap-1">
                      {pkg.includes.map((item, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full travel-gradient text-white hover:opacity-90">
                      Book Package
                    </Button>
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
              Load More Packages
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Packages;
