import { useState } from "react";
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Calendar, Users, Plane, Building, Train, Bus } from 'lucide-react';

const TABS = [
  { key: "flights", label: "Flights", icon: <Plane className="w-5 h-5 mr-2" /> },
  { key: "hotels", label: "Hotels", icon: <Building className="w-5 h-5 mr-2" /> },
  { key: "trains", label: "Trains", icon: <Train className="w-5 h-5 mr-2" /> },
  { key: "bus", label: "Bus", icon: <Bus className="w-5 h-5 mr-2" /> },
];


// InputBlock.jsx
const InputBlock = ({ icon, label, placeholder, type = "text" }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
      {icon}
      {label}
    </label>
    <Input
      type={type}
      placeholder={placeholder}
      className="border-2 focus:border-primary/70 rounded-xl bg-white/80 shadow-sm transition-all duration-200"
    />
  </div>
);

// ActionButton.jsx
const ActionButton = ({ text }) => (
  <div className="flex flex-col sm:flex-row gap-4">
    <Button className="flex-1 bg-gradient-to-r from-primary to-pink-500 text-white text-lg py-6 rounded-2xl shadow-xl hover:opacity-90 transition-all duration-300 hover:scale-105">
      <Search className="w-5 h-5 mr-2" />
      {text}
    </Button>
  </div>
);

const Hero = () => {
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <section
      className="relative min-h-[100vh] hero-bg flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('../../lovable-uploads/docomobanner.png')",
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-20 left-10 text-white/20 animate-float">
        <Plane className="w-16 h-16" />
      </div>
      <div className="absolute top-40 right-20 text-white/20 animate-float" style={{ animationDelay: '1s' }}>
        <Building className="w-12 h-12" />
      </div>
      <div className="absolute bottom-20 left-20 text-white/20 animate-float" style={{ animationDelay: '2s' }}>
        <MapPin className="w-14 h-14" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 animate-fade-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            YOUR DREAM VACATION
            <span className="text-white-300"> STARTS HERE</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Discover amazing destinations, exclusive deals, and lifetime membership benefits with Docomo Holidays
          </p>
          {/* Strong CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button className="bg-orange text-white text-lg px-8 py-4 hover:opacity-90 hover:scale-105 transition-all duration-300">
              Explore Packages
            </Button>
            <Button variant="outline" className="border-2 border-white text-black hover:bg-white hover:text-primary text-lg px-8 py-4 transition-all duration-300">
              Plan My Trip
            </Button>
          </div>
        </div>

        {/* Tabbed Search Card */}
        <Card className="max-w-4xl mx-auto p-8 glass-card animate-fade-up" style={{ animationDelay: '0.3s' }}>
  {/* Tabs */}
  <div className="relative flex gap-4 mb-8 justify-center">
    {TABS.map(tab => (
      <button
        key={tab.key}
        className={`
          flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-lg
          transition-all duration-200 relative
          ${activeTab === tab.key
            ? "bg-gradient-to-r from-primary to-pink-500 text-white shadow-lg scale-105"
            : "bg-white/70 text-primary border border-primary/20 hover:bg-primary/10 hover:scale-105"
          }
        `}
        onClick={() => setActiveTab(tab.key)}
        type="button"
        style={{ boxShadow: activeTab === tab.key ? '0 4px 24px 0 rgba(236,72,153,0.12)' : undefined }}
      >
        <span className="mr-2">{tab.icon}</span>
        {tab.label}
        {activeTab === tab.key && (
          <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2/3 tab-indicator bg-gradient-to-r from-primary to-pink-500"></span>
        )}
      </button>
    ))}
  </div>

  {/* Dynamic Inputs */}
  <div className="transition-all duration-300">
    {activeTab === "flights" && (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="From" placeholder="Departure city" />
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="To" placeholder="Destination" />
          <InputBlock icon={<Calendar className="w-5 h-5 text-primary" />} label="Date" type="date" placeholder={undefined} />
          <InputBlock icon={<Users className="w-5 h-5 text-primary" />} label="Travelers" placeholder="2 Adults" />
        </div>
        <ActionButton text="Search Flights" />
      </div>
    )}

    {activeTab === "hotels" && (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="City/Hotel Name" placeholder="Enter city or hotel" />
          <InputBlock icon={<Calendar className="w-5 h-5 text-primary" />} label="Check-in" type="date" placeholder={undefined} />
          <InputBlock icon={<Calendar className="w-5 h-5 text-primary" />} label="Check-out" type="date" placeholder={undefined} />
          <InputBlock icon={<Users className="w-5 h-5 text-primary" />} label="Guests" placeholder="2 Adults, 1 Room" />
        </div>
        <ActionButton text="Search Hotels" />
      </div>
    )}

    {activeTab === "trains" && (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="From" placeholder="Departure station" />
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="To" placeholder="Arrival station" />
          <InputBlock icon={<Calendar className="w-5 h-5 text-primary" />} label="Date" type="date" placeholder={undefined} />
          <InputBlock icon={<Users className="w-5 h-5 text-primary" />} label="Passengers" placeholder="2 Adults" />
        </div>
        <ActionButton text="Search Trains" />
      </div>
    )}

    {activeTab === "bus" && (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="From" placeholder="Departure city" />
          <InputBlock icon={<MapPin className="w-5 h-5 text-primary" />} label="To" placeholder="Destination city" />
          <InputBlock icon={<Calendar className="w-5 h-5 text-primary" />} label="Date" type="date" placeholder={undefined} />
          <InputBlock icon={<Users className="w-5 h-5 text-primary" />} label="Passengers" placeholder="2 Adults" />
        </div>
        <ActionButton text="Search Bus" />
      </div>
    )}
  </div>
</Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 animate-fade-up" style={{ animationDelay: '0.6s' }}>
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