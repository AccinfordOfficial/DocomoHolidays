
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Plane, Clock, MapPin, Filter, Calendar, Users, ArrowLeftRight } from 'lucide-react';

const Flights = () => {
  const [tripType, setTripType] = useState('round-trip');

  const mockFlights = [
    {
      id: 1,
      airline: "Air India",
      from: "DEL",
      to: "BOM",
      fromCity: "Delhi",
      toCity: "Mumbai", 
      departure: "06:00",
      arrival: "08:30",
      duration: "2h 30m",
      price: "₹4,500",
      stops: "Non-stop"
    },
    {
      id: 2,
      airline: "IndiGo",
      from: "DEL",
      to: "BOM",
      fromCity: "Delhi",
      toCity: "Mumbai",
      departure: "09:15",
      arrival: "11:45",
      duration: "2h 30m",
      price: "₹3,800",
      stops: "Non-stop"
    },
    {
      id: 3,
      airline: "SpiceJet",
      from: "DEL",
      to: "BOM",
      fromCity: "Delhi",
      toCity: "Mumbai",
      departure: "14:20",
      arrival: "16:50",
      duration: "2h 30m",
      price: "₹4,200",
      stops: "Non-stop"
    }
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      <Header />
      
      {/* Search Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-foreground mb-6">Search Flights</h1>
          
          <Card className="p-6">
            {/* Trip Type Selector */}
            <div className="flex space-x-4 mb-6">
              <Button
                variant={tripType === 'round-trip' ? 'default' : 'outline'}
                onClick={() => setTripType('round-trip')}
                className={tripType === 'round-trip' ? 'travel-gradient text-white' : ''}
              >
                Round Trip
              </Button>
              <Button
                variant={tripType === 'one-way' ? 'default' : 'outline'}
                onClick={() => setTripType('one-way')}
                className={tripType === 'one-way' ? 'travel-gradient text-white' : ''}
              >
                One Way
              </Button>
            </div>

            {/* Search Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  From
                </label>
                <Input placeholder="Delhi (DEL)" defaultValue="Delhi (DEL)" />
              </div>
              
              <div className="space-y-2 relative">
                <label className="text-sm font-medium flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  To
                </label>
                <Input placeholder="Mumbai (BOM)" defaultValue="Mumbai (BOM)" />
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="absolute right-2 top-8 p-1 h-6 w-6"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Departure
                </label>
                <Input type="date" defaultValue="2024-06-15" />
              </div>
              
              {tripType === 'round-trip' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Return
                  </label>
                  <Input type="date" defaultValue="2024-06-20" />
                </div>
              )}
              
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  Passengers
                </label>
                <Input placeholder="1 Adult" defaultValue="1 Adult" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1 travel-gradient text-white text-lg py-6">
                <Search className="w-5 h-5 mr-2" />
                Search Flights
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
            <h2 className="text-2xl font-bold">Available Flights</h2>
            <div className="text-sm text-muted-foreground">
              Showing {mockFlights.length} flights
            </div>
          </div>

          <div className="space-y-4">
            {mockFlights.map((flight) => (
              <Card key={flight.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                    {/* Airline Info */}
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Plane className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">{flight.airline}</div>
                        <div className="text-sm text-muted-foreground">{flight.stops}</div>
                      </div>
                    </div>

                    {/* Flight Details */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{flight.departure}</div>
                          <div className="text-sm text-muted-foreground">{flight.from}</div>
                          <div className="text-xs text-muted-foreground">{flight.fromCity}</div>
                        </div>
                        
                        <div className="flex-1 text-center relative">
                          <div className="h-px bg-border my-3 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="bg-background px-3">
                                <Plane className="w-4 h-4 text-muted-foreground" />
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center justify-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {flight.duration}
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-2xl font-bold">{flight.arrival}</div>
                          <div className="text-sm text-muted-foreground">{flight.to}</div>
                          <div className="text-xs text-muted-foreground">{flight.toCity}</div>
                        </div>
                      </div>
                    </div>

                    {/* Price and Book */}
                    <div className="text-center lg:text-right">
                      <div className="text-2xl font-bold text-primary mb-2">{flight.price}</div>
                      <div className="text-sm text-muted-foreground mb-3">per person</div>
                      <Button className="w-full lg:w-auto travel-gradient text-white hover:opacity-90">
                        Select Flight
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              Load More Flights
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Flights;
