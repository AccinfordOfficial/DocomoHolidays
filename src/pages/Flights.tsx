import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ContactFormFloat from '@/components/ContactFormFloat';
import ScrollToTop from '@/components/ScrollToTop';
import { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { addDays, format } from 'date-fns';
import { Plane, Clock, Sun, Moon, CloudSun, CloudMoon, ChevronLeft, ChevronRight } from 'lucide-react';

const airlinesWithLogos = [
  { code: 'AI', name: 'Air India', price: '₹5,728', logo: '/airlines/air-india.png' },
  { code: 'IX', name: 'Air-India Express', price: '₹5,098', logo: '/airlines/air-india-express.png' },
  { code: 'QP', name: 'Akasa Air', price: '₹5,656', logo: '/airlines/akasa-air.png' },
  { code: '6E', name: 'IndiGo', price: '₹5,688', logo: '/airlines/indigo.png' },
  { code: 'SG', name: 'SpiceJet', price: '₹5,556', logo: '/airlines/spicejet.png' },
];

const stopsOptions = [
  { label: 'Non-Stop', value: 'nonstop' },
  { label: '1 Stop', value: '1stop' },
  { label: '2+ Stops', value: '2plus' },
];

const departureTimes = [
  { label: 'Early Morning', sub: 'Before 6AM', icon: <CloudMoon className="w-5 h-5" /> },
  { label: 'Morning', sub: '6AM - 12PM', icon: <Sun className="w-5 h-5" /> },
  { label: 'Mid Day', sub: '12PM - 6PM', icon: <CloudSun className="w-5 h-5" /> },
  { label: 'Night', sub: 'After 6PM', icon: <Moon className="w-5 h-5" /> },
];

type Flight = {
  id: number;
  airline: string;
  from: string;
  to: string;
  fromCity: string;
  toCity: string;
  departure: string;
  arrival: string;
  duration: string;
  price: string;
  stops: string;
  badge?: string;
};

const mockFlights: Flight[] = [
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
    stops: "stop"
  },
  {
    id: 2,
    airline: "IndiGo",
    from: "BLR",
    to: "HYD",
    fromCity: "Bangalore",
    toCity: "Hyderabad",
    departure: "09:15",
    arrival: "10:30",
    duration: "1h 15m",
    price: "₹2,800",
    stops: "Non-stop"
  },
  {
    id: 3,
    airline: "Vistara",
    from: "MAA",
    to: "DEL",
    fromCity: "Chennai",
    toCity: "Delhi",
    departure: "07:00",
    arrival: "09:45",
    duration: "2h 45m",
    price: "₹5,200",
    stops: "Non-stop"
  },
  {
    id: 4,
    airline: "SpiceJet",
    from: "BOM",
    to: "GOI",
    fromCity: "Mumbai",
    toCity: "Goa",
    departure: "11:00",
    arrival: "12:20",
    duration: "1h 20m",
    price: "₹3,100",
    stops: "stop"
  },
  {
    id: 5,
    airline: "AirAsia",
    from: "HYD",
    to: "CCU",
    fromCity: "Hyderabad",
    toCity: "Kolkata",
    departure: "13:40",
    arrival: "15:55",
    duration: "2h 15m",
    price: "₹3,900",
    stops: "stop"
  },
  {
    id: 6,
    airline: "Go First",
    from: "CCU",
    to: "IXB",
    fromCity: "Kolkata",
    toCity: "Bagdogra",
    departure: "08:00",
    arrival: "09:15",
    duration: "1h 15m",
    price: "₹2,300",
    stops: "Non-stop"
  },
  {
    id: 7,
    airline: "Vistara",
    from: "DEL",
    to: "BLR",
    fromCity: "Delhi",
    toCity: "Bangalore",
    departure: "16:00",
    arrival: "18:30",
    duration: "2h 30m",
    price: "₹4,800",
    stops: "stop"
  },
  {
    id: 8,
    airline: "SpiceJet",
    from: "GOI",
    to: "DEL",
    fromCity: "Goa",
    toCity: "Delhi",
    departure: "14:20",
    arrival: "16:50",
    duration: "2h 30m",
    price: "₹4,200",
    stops: "Non-stop"
  },
  {
    id: 9,
    airline: "AirAsia",
    from: "BLR",
    to: "MAA",
    fromCity: "Bangalore",
    toCity: "Chennai",
    departure: "17:10",
    arrival: "18:10",
    duration: "1h 00m",
    price: "₹2,000",
    stops: "stop"
  },
  {
    id: 10,
    airline: "IndiGo",
    from: "BOM",
    to: "DEL",
    fromCity: "Mumbai",
    toCity: "Delhi",
    departure: "19:00",
    arrival: "21:10",
    duration: "2h 10m",
    price: "₹4,700",
    stops: "stop"
  }
];

const Flights = () => {
  const [tripType, setTripType] = useState<'round-trip' | 'one-way'>('round-trip');
  const [selectedStops, setSelectedStops] = useState<string[]>([]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [allAirlines, setAllAirlines] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([5098, 36785]);
  const [selectedDeparture, setSelectedDeparture] = useState<string | null>(null);

  // Calendar carousel state
  const today = new Date();
  const calendarDates = Array.from({ length: 5 }).map((_, i) => {
    const date = addDays(today, i);
    const prices = [5200, 5098, 5300, 5400, 5250];
    return {
      date,
      label: format(date, 'EEE, dd MMM'),
      price: `₹${prices[i % prices.length]}`,
      value: format(date, 'yyyy-MM-dd'),
    };
  });
  const [activeDate, setActiveDate] = useState(calendarDates[1].value);

  // Carousel scroll logic
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollAmount = 220;

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };
  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleStopsChange = (value: string) => {
    setSelectedStops((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleAirlineChange = (code: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(code) ? prev.filter((v) => v !== code) : [...prev, code]
    );
  };

  const handleAllAirlines = () => {
    if (allAirlines) {
      setSelectedAirlines([]);
    } else {
      setSelectedAirlines(airlinesWithLogos.map((a) => a.code));
    }
    setAllAirlines(!allAirlines);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const val = Number(e.target.value);
    setPriceRange((prev) => idx === 0 ? [val, prev[1]] : [prev[0], val]);
  };

  const handleDepartureChange = (label: string) => {
    setSelectedDeparture(label === selectedDeparture ? null : label);
  };

  return (
    <div className="min-h-screen">
      <TopBar />
      <Header />

      <HeroBanner
        title="Find Your Perfect Flight"
        subtitle="Book flights to destinations worldwide with competitive prices and excellent service"
        backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=400&fit=crop"
        ctaText="Search Flights"
        ctaAction={() => console.log('Search flights')}
      />

      <section className="py-4 bg-white border-b">
        <div className="flex justify-center w-full overflow-x-hidden">
          <div className="flex bg-[#f7f8fa] min-h-screen max-w-screen-xl w-full overflow-x-hidden">
            {/* Sidebar Filters */}
            <aside className="w-[250px] min-w-[300px] max-w-[300px] p-6 bg-white border-r rounded-xl shadow-sm hidden lg:block flex-shrink-0">
              <div className="font-bold text-lg mb-3">Filters</div>
              <hr className="mb-3" />
              {/* Stops */}
              <div className="mb-6">
                <div className="font-semibold mb-2">Stops</div>
                {stopsOptions.map((stop) => (
                  <label key={stop.value} className="flex items-center gap-2 mb-2">
                    <input
                      type="checkbox"
                      checked={selectedStops.includes(stop.value)}
                      onChange={() => handleStopsChange(stop.value)}
                    />
                    <span>{stop.label}</span>
                  </label>
                ))}
              </div>
              {/* Price Range */}
              <div className="mb-6">
                <div className="font-semibold mb-2">Flight Price</div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={5098}
                    max={36785}
                    value={priceRange[0]}
                    onChange={(e) => handlePriceChange(e, 0)}
                    className="w-full"
                  />
                  <input
                    type="range"
                    min={5098}
                    max={36785}
                    value={priceRange[1]}
                    onChange={(e) => handlePriceChange(e, 1)}
                    className="w-full"
                  />
                </div>
                <div className="flex justify-between text-xs mt-1">
                  <span>{priceRange[0]}</span>
                  <span>{priceRange[1]}</span>
                </div>
              </div>
              {/* Departure Times */}
              <div className="mb-6">
                <div className="font-semibold mb-2">Departure from Mumbai</div>
                <div className="grid grid-cols-2 gap-2">
                  {departureTimes.map((d) => (
                    <button
                      key={d.label}
                      className={`border rounded-lg px-2 py-2 flex flex-col items-center text-xs ${
                        selectedDeparture === d.label
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 bg-white'
                      }`}
                      onClick={() => handleDepartureChange(d.label)}
                      type="button"
                    >
                      <span>{d.icon}</span>
                      <span className="font-semibold">{d.label}</span>
                      <span className="text-gray-500">{d.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
              {/* Airlines */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Popular Airlines</span>
                  <label className="flex items-center gap-1">
                    <span className="text-xs">All</span>
                    <input
                      type="checkbox"
                      checked={allAirlines}
                      onChange={handleAllAirlines}
                    />
                  </label>
                </div>
                {airlinesWithLogos.map((airline) => (
                  <label key={airline.code} className="flex items-center gap-2 mb-3">
                    <img src={airline.logo} alt={airline.name} className="w-7 h-7 object-contain" />
                    <span className="flex-1">{airline.name}</span>
                    <span className="text-xs text-gray-500">{airline.price}</span>
                    <input
                      type="checkbox"
                      checked={selectedAirlines.includes(airline.code)}
                      onChange={() => handleAirlineChange(airline.code)}
                    />
                  </label>
                ))}
              </div>
            </aside>

            {/* Main Content + Right Ads */}
            <div className="flex flex-1 min-w-0">
              {/* Main Content */}
              <main className="flex-1 p-4 min-w-0">
                {/* Search Bar */}
                <Card className="mb-4 p-4 flex flex-col md:flex-row gap-4 items-center">
                  <Input placeholder="From" className="max-w-xs" />
                  <Input placeholder="To" className="max-w-xs" />
                  <Input type="date" className="max-w-xs" />
                  <Input type="date" className="max-w-xs" />
                  <Input placeholder="2 Travellers, Economy" className="max-w-xs" />
                  <Button className="bg-orange-500 text-white px-6 py-2">Search</Button>
                </Card>

                {/* Date Selector Carousel */}
                <div className="relative mb-4 w-full max-w-full">
                  <button
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full shadow p-1"
                    onClick={scrollLeft}
                    aria-label="Scroll left"
                    type="button"
                    style={{ left: '-18px' }}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <div
                    ref={carouselRef}
                    className="flex gap-2 overflow-x-auto scrollbar-hide px-8"
                    style={{ scrollBehavior: 'smooth', maxWidth: '100%' }}
                  >
                    {calendarDates.map((d) => (
                      <Button
                        key={d.value}
                        variant="outline"
                        className={
                          activeDate === d.value
                            ? "border-orange-500 text-orange-500 font-bold shadow"
                            : ""
                        }
                        onClick={() => setActiveDate(d.value)}
                        style={{ minWidth: 110 }}
                      >
                        <span className="block">{d.label}</span>
                        <span className="block">{d.price}</span>
                      </Button>
                    ))}
                  </div>
                  <button
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full shadow p-1"
                    onClick={scrollRight}
                    aria-label="Scroll right"
                    type="button"
                    style={{ right: '-18px' }}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Sort By */}
                <div className="flex gap-4 mb-4">
                  <span className="font-semibold">Sort by:</span>
                  <Button variant="outline" size="sm">Price</Button>
                  <Button variant="outline" size="sm">Fastest</Button>
                  <Button variant="outline" size="sm">Departure</Button>
                </div>

                {/* Flight Results */}
                <div className="space-y-4">
                  {mockFlights.map(flight => (
                    <Card key={flight.id} className="flex flex-col md:flex-row items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <Plane className="w-6 h-6 text-orange-500" />
                        </div>
                        <div>
                          <div className="font-semibold">{flight.airline}</div>
                          <div className="text-xs text-gray-500">{flight.stops}</div>
                          {flight.badge && (
                            <span className="inline-block bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded mt-1">{flight.badge}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-6">
                        <div className="text-center">
                          <div className="text-xl font-bold">{flight.departure}</div>
                          <div className="text-xs text-gray-500">{flight.from}</div>
                          <div className="text-xs text-gray-400">{flight.fromCity}</div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {flight.duration}
                          </div>
                          <div className="h-px w-16 bg-gray-300 my-1"></div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold">{flight.arrival}</div>
                          <div className="text-xs text-gray-500">{flight.to}</div>
                          <div className="text-xs text-gray-400">{flight.toCity}</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="text-xl font-bold text-orange-500">{flight.price}</div>
                        <Button className="bg-orange-500 text-white mt-2">Book</Button>
                        <Button variant="ghost" size="sm" className="text-orange-500">Flight Details</Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </main>

              {/* Right Side Advertisement Section */}
              <aside className="w-[200px] min-w-[200px] max-w-[200px] hidden lg:flex flex-col gap-6 pt-2 flex-shrink-0">
                <div className="rounded-xl bg-white shadow p-4 flex flex-col items-center">
                  <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80"
                    alt="Ad 1"
                    className="rounded-lg w-full h-28 object-cover mb-3"
                  />
                  <div className="font-semibold text-center mb-1">Get up to ₹2,000 Off</div>
                  <div className="text-xs text-gray-500 text-center mb-2">On Domestic Flights with HDFC Bank Cards EMI</div>
                  <Button size="sm" className="bg-orange-500 text-white w-full">Know More</Button>
                </div>
                <div className="rounded-xl bg-white shadow p-4 flex flex-col items-center">
                  <img
                    src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=300&q=80"
                    alt="Ad 2"
                    className="rounded-lg w-full h-28 object-cover mb-3"
                  />
                  <div className="font-semibold text-center mb-1">Unlock 12% Off on First Booking</div>
                  <div className="text-xs text-gray-500 text-center mb-2">Use code: <span className="font-bold text-orange-500">NEW</span></div>
                  <Button size="sm" variant="outline" className="w-full border-orange-500 text-orange-500">Login & Book</Button>
                </div>
                <div className="rounded-xl bg-white shadow p-4 flex flex-col items-center">
                  <img
                    src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=300&q=80"
                    alt="Ad 3"
                    className="rounded-lg w-full h-28 object-cover mb-3"
                  />
                  <div className="font-semibold text-center mb-1">Travel Insurance</div>
                  <div className="text-xs text-gray-500 text-center mb-2">Secure your trip starting at just ₹99</div>
                  <Button size="sm" variant="outline" className="w-full border-orange-500 text-orange-500">Get Quote</Button>
                </div>
              </aside>
            </div>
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

export default Flights;