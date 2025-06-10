
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Calendar, Users, Plane, Building } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] hero-bg flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-20 left-10 text-white/20 animate-float">
        <Plane className="w-16 h-16" />
      </div>
      <div className="absolute top-40 right-20 text-white/20 animate-float" style={{animationDelay: '1s'}}>
        <Building className="w-12 h-12" />
      </div>
      <div className="absolute bottom-20 left-20 text-white/20 animate-float" style={{animationDelay: '2s'}}>
        <MapPin className="w-14 h-14" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 animate-fade-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Your Dream Vacation
            <br />
            <span className="text-yellow-300">Starts Here</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Discover amazing destinations, exclusive deals, and lifetime membership benefits with Docomo Holidays
          </p>
          
          {/* Strong CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button className="docomo-gradient text-white text-lg px-8 py-4 hover:opacity-90 hover:scale-105 transition-all duration-300">
              Explore Packages
            </Button>
            <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4 transition-all duration-300">
              Plan My Trip
            </Button>
          </div>
        </div>

        {/* Search Card */}
        <Card className="max-w-4xl mx-auto p-6 bg-white/95 backdrop-blur-sm shadow-xl animate-fade-up" style={{animationDelay: '0.3s'}}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                From
              </label>
              <Input placeholder="Departure city" className="border-2 focus:border-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                To
              </label>
              <Input placeholder="Destination" className="border-2 focus:border-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                Date
              </label>
              <Input type="date" className="border-2 focus:border-primary" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center">
                <Users className="w-4 h-4 mr-1" />
                Travelers
              </label>
              <Input placeholder="2 Adults" className="border-2 focus:border-primary" />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 docomo-gradient text-white text-lg py-6 hover:opacity-90 transition-all duration-300 hover:scale-105">
              <Search className="w-5 h-5 mr-2" />
              Search Flights
            </Button>
            <Button variant="outline" className="flex-1 border-2 border-primary text-primary hover:bg-primary hover:text-white text-lg py-6 transition-all duration-300">
              <Building className="w-5 h-5 mr-2" />
              Find Hotels
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 animate-fade-up" style={{animationDelay: '0.6s'}}>
          {[
            { number: '50K+', label: 'Happy Travelers' },
            { number: '1000+', label: 'Destinations' },
            { number: '5000+', label: 'Hotels' },
            { number: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="text-2xl md:text-3xl font-bold mb-1">{stat.number}</div>
              <div className="text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
