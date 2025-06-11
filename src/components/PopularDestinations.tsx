import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FaCube, FaRocket, FaMagic } from "react-icons/fa";


const destinations = [
  {
    name: "Mumbai",
    country: "Maharashtra",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Delhi",
    country: "Delhi",
    image: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Bangalore",
    country: "Karnataka",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Chennai",
    country: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kolkata",
    country: "West Bengal",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Hyderabad",
    country: "Telangana",
    image: "../../lovable-uploads/cities/hyd2.jpg",
  },
  {
    name: "Goa",
    country: "Goa",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Jaipur",
    country: "Rajasthan",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
  },
];

const features = [
  {
    icon: <FaCube className="text-5xl text-blue-500" />,
    title: "3D Integration",
    description: "Experience immersive 3D visuals with our advanced technology.",
  },
  {
    icon: <FaRocket className="text-5xl text-pink-500" />,
    title: "Fast Performance",
    description: "Lightning-fast load times and smooth animations.",
  },
  {
    icon: <FaMagic className="text-5xl text-purple-500" />,
    title: "Magical Experience",
    description: "Enjoy a seamless and magical user experience.",
  },
  {
    icon: <FaRocket className="text-5xl text-pink-500" />,
    title: "Fast Performance",
    description: "Lightning-fast load times and smooth animations.",
  },
];

const PopularDestinations: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: dir === "left" ? -340 : 340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12 bg-[#f8f9fa] relative">
      {/* Features Section */}
      <div className="flex flex-wrap justify-center gap-8 py-12 bg-gradient-to-r from-blue-50 to-purple-50 mb-12">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.08, rotateY: 10 }}
            className="bg-white shadow-xl rounded-3xl p-8 w-80 flex flex-col items-center transition-all duration-300"
            style={{ perspective: 1000 }}
          >
            <div className="mb-4 animate-bounce">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-500 text-center">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Carousel Section */}
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">
          Popular Destinations
        </h2>
        <div className="relative">
          <button
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full shadow w-10 h-10 items-center justify-center text-2xl hover:bg-gray-100 transition"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            type="button"
            style={{ left: "-20px" }}
          >
            &#10094;
          </button>
          <div
            ref={carouselRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide pb-2"
            style={{ scrollBehavior: "smooth" }}
          >
            {destinations.map((dest, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-md h-100  min-w-[320px] max-w-[320px] transition-transform duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-xl cursor-pointer group overflow-hidden relative"
              >
                {/* City Name on top of image */}
                <div className="absolute bottom-20 left-20 -translate-x-1/2 z-10 bg-black/60 px-5 py-2 rounded-full">
                  <span className="text-lg font-semibold text-white tracking-wide">{dest.name}</span>
                </div>
                {/* Enlarged Image */}
                <div className="w-full h-64 overflow-hidden rounded-2xl">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-100 h-100 object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-2deg]"
                  />
                </div>
                {/* State/Region below image */}
                
              </div>
            ))}
          </div>
          <button
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full shadow w-10 h-10 items-center justify-center text-2xl hover:bg-gray-100 transition"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            type="button"
            style={{ right: "-20px" }}
          >
            &#10095;
          </button>
        </div>
      </div>
      {/* Hide scrollbar for all browsers */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default PopularDestinations;