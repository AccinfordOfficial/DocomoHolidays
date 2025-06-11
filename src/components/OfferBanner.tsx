import React from "react";
import { Plane, Hotel, Gift } from "lucide-react";

const offers = [
  {
    icon: <Plane className="w-10 h-10 text-white" />,
    title: "Flight Bookings",
    description: "Get up to ₹2,000 OFF on domestic & international flights. Use code: FLYDOCOMO",
    bg: "from-blue-500 to-blue-700",
  },
  {
    icon: <Hotel className="w-10 h-10 text-white" />,
    title: "Hotel Stays",
    description: "Flat 15% OFF on top hotels across India. Use code: HOTELDOCOMO",
    bg: "from-green-500 to-green-700",
  },
  {
    icon: <Gift className="w-10 h-10 text-white" />,
    title: "Holiday Packages",
    description: "Save up to ₹10,000 on curated holiday packages. Use code: HOLIDAYDOCOMO",
    bg: "from-pink-500 to-pink-700",
  },
];

const OfferBanner: React.FC = () => {
  return (
    <section className="w-full py-10 bg-gradient-to-r from-orange-100 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rounded-3xl shadow-2xl bg-gradient-to-r from-orange-400 to-yellow-400 flex flex-col md:flex-row items-center justify-between p-8 md:p-12 gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
              Big Savings with Docomo Holidays!
            </h2>
            <p className="text-lg text-white/90 mb-6 max-w-xl">
              Book flights, hotels, and holiday packages at unbeatable prices. Limited period offers for your next adventure!
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-6 flex-1 justify-center">
            {offers.map((offer, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center justify-center bg-gradient-to-br ${offer.bg} rounded-2xl shadow-lg px-6 py-8 min-w-[220px] max-w-xs transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}
              >
                <div className="mb-4">{offer.icon}</div>
                <div className="text-xl font-semibold text-white mb-2">{offer.title}</div>
                <div className="text-white/90 text-center text-base">{offer.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferBanner;