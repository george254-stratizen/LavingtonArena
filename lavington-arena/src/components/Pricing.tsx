import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Calendar, Calculator, Info } from "lucide-react";
import { PricingPackage } from "../types";

interface PricingProps {
  onSelectPackage: (packageName: string) => void;
}

export default function Pricing({ onSelectPackage }: PricingProps) {
  const [calcPackage, setCalcPackage] = useState<"casual" | "corporate">("casual");
  const [calcHours, setCalcHours] = useState<number>(2);
  const [needAddonBalls, setNeedAddonBalls] = useState<boolean>(false);
  const [needAddonReferee, setNeedAddonReferee] = useState<boolean>(false);

  const packages: PricingPackage[] = [
    {
      id: "casual",
      name: "Casual Squads (Weekend/Day)",
      price: 4500,
      unit: "Hour",
      description: "Perfect for weekend kickabouts, friendly matches, and day-time casual runouts with friends.",
      includes: [
        "Premium match ball rental included",
        "Assorted professional team training bibs",
        "Pitch access before 6:00 PM",
        "Complimentary basic first aid stand-by"
      ],
      type: "casual"
    },
    {
      id: "corporate",
      name: "Corporate Night Lights (Weekday/Evening)",
      price: 6500,
      unit: "Hour",
      description: "Our signature package. Designed for executive team-building, competitive local business leagues, and high-energy evening matches under the lights.",
      includes: [
        "Full professional LED floodlight access",
        "Clean, private locker rooms & hot shower facilities",
        "Dedicated security team & reserved parking spaces",
        "Multiple premium match balls & colored bibs",
        "Pitch access from 6:00 PM up to 11:00 PM"
      ],
      type: "corporate",
      popular: true
    },
    {
      id: "academy",
      name: "Youth Academy / School Package",
      price: 0, // custom
      unit: "Custom",
      description: "Nurturing the future of Kenyan football. Tailored schedules for soccer camps, schools, and youth training programs.",
      includes: [
        "Dedicated block weekend morning slots",
        "On-site secure equipment storage facilities",
        "Specialized training cones and training aids",
        "Flexible, heavily discounted monthly contract rates"
      ],
      type: "academy"
    }
  ];

  // Rates
  const ratePerHour = calcPackage === "casual" ? 4500 : 6500;
  const ballAddonCost = needAddonBalls ? 500 : 0;
  const refereeAddonCost = needAddonReferee ? 1500 * calcHours : 0;
  const totalEstimatedCost = (ratePerHour * calcHours) + ballAddonCost + refereeAddonCost;

  const handleBookNow = (pkgName: string) => {
    onSelectPackage(pkgName);
    const element = document.getElementById("booking-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-[#0A0B0C] border-t border-white/5 relative overflow-hidden">
      {/* Background grid accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4FF00] font-mono text-xs font-bold tracking-widest uppercase bg-[#D4FF00]/10 border border-[#D4FF00]/20 px-3 py-1">
            Pricing & Subscriptions
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter text-white mt-4 leading-tight">
            Affordable Corporate Sports Venues Nairobi
          </h2>
          <p className="font-sans text-gray-400 text-xs sm:text-sm mt-4">
            Pick a pitch hire package designed to fit your squad's schedule. Simple hourly pricing, no hidden registration fees.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col justify-between p-8 transition-all duration-300 relative rounded-none ${
                pkg.popular
                  ? "bg-gradient-to-b from-[#D4FF00]/10 to-[#0A0B0C] border-2 border-[#D4FF00] shadow-xl shadow-[#D4FF00]/5"
                  : "bg-[#111111]/80 border border-white/10 hover:border-[#D4FF00]/30"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4FF00] text-black font-mono font-black text-[10px] px-4 py-1 rounded-none uppercase tracking-widest shadow-md">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="font-sans text-xs text-gray-400 leading-relaxed mb-6">
                  {pkg.description}
                </p>

                {/* Price Display */}
                <div className="mb-6 flex items-baseline">
                  {pkg.price > 0 ? (
                    <>
                      <span className="font-mono text-xs text-gray-400 font-bold uppercase mr-1.5">KES</span>
                      <span className="font-display font-black text-4xl text-white">
                        {pkg.price.toLocaleString()}
                      </span>
                      <span className="text-gray-400 text-xs font-sans ml-2">/ {pkg.unit}</span>
                    </>
                  ) : (
                    <>
                      <span className="font-display font-black text-3xl sm:text-4xl text-[#D4FF00] uppercase tracking-tight">
                        Custom Rates
                      </span>
                      <span className="text-gray-400 text-xs font-sans ml-2">/ Monthly</span>
                    </>
                  )}
                </div>

                {/* Divider */}
                <div className="border-t border-white/5 my-6" />

                {/* Includes List */}
                <ul className="space-y-4">
                  {pkg.includes.map((include, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-[#D4FF00] shrink-0 mr-3 mt-1.5 rounded-none" />
                      <span className="font-sans text-xs sm:text-sm text-gray-300 leading-normal">
                        {include}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-8 border-t border-white/5">
                {pkg.price > 0 ? (
                  <button
                    onClick={() => handleBookNow(pkg.name)}
                    className={`w-full py-3.5 px-6 font-sans font-black uppercase text-xs tracking-wider flex items-center justify-center space-x-2 transition-all active:scale-95 rounded-none ${
                      pkg.popular
                        ? "bg-[#D4FF00] hover:bg-[#b8de00] text-black shadow-lg shadow-[#D4FF00]/10"
                        : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Select & Book Now</span>
                  </button>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById("contact");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="w-full py-3.5 px-6 font-sans font-bold uppercase text-xs tracking-wider bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center space-x-2 transition-all active:scale-95 rounded-none text-center"
                  >
                    <span>Enquire for Academy Rates</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live Booking Cost Calculator Sub-Section */}
        <div className="bg-[#111111]/90 border border-white/10 rounded-none p-6 sm:p-10 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-white/10 gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-white/5 border border-white/10 rounded-none text-[#D4FF00]">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold uppercase tracking-tight text-white text-lg">Live Cost Calculator</h3>
                <p className="font-sans text-xs text-gray-400 mt-0.5">
                  Estimate your match expenses and add-ons instantly in Kenyan Shillings.
                </p>
              </div>
            </div>

            <div className="flex bg-black/60 p-1 rounded-none border border-white/10 self-stretch md:self-auto justify-center">
              <button
                onClick={() => setCalcPackage("casual")}
                className={`px-4 py-1.5 rounded-none text-[10px] uppercase tracking-wider font-bold font-sans transition-all ${
                  calcPackage === "casual"
                    ? "bg-[#D4FF00] text-black shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Day/Casual Rate
              </button>
              <button
                onClick={() => setCalcPackage("corporate")}
                className={`px-4 py-1.5 rounded-none text-[10px] uppercase tracking-wider font-bold font-sans transition-all ${
                  calcPackage === "corporate"
                    ? "bg-[#D4FF00] text-black shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Evening/Night Rate
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Range and Toggles */}
            <div className="space-y-6">
              {/* Hours Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="font-display font-bold uppercase text-xs tracking-wider text-gray-300">
                    Match Duration:
                  </label>
                  <span className="font-mono text-xs font-bold text-[#D4FF00] bg-[#D4FF00]/10 border border-[#D4FF00]/20 px-2.5 py-0.5 rounded-none">
                    {calcHours} {calcHours === 1 ? "Hour" : "Hours"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={calcHours}
                  onChange={(e) => setCalcHours(parseInt(e.target.value))}
                  className="w-full accent-[#D4FF00] h-1 bg-white/5 rounded-none appearance-none cursor-pointer border border-white/10"
                />
                <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
                  <span>1 Hour</span>
                  <span>2 Hrs</span>
                  <span>3 Hrs</span>
                  <span>4 Hrs</span>
                  <span>5 Hours Max</span>
                </div>
              </div>

              {/* Addons */}
              <div className="space-y-3">
                <label className="font-display font-bold uppercase text-xs tracking-wider text-gray-300 block">
                  Select Custom Add-ons:
                </label>
                
                <div className="flex items-center justify-between p-3 bg-[#0A0B0C] border border-white/5 rounded-none">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="addon-balls"
                      checked={needAddonBalls}
                      onChange={(e) => setNeedAddonBalls(e.target.checked)}
                      className="w-4 h-4 accent-[#D4FF00] bg-black border-white/10 rounded-none cursor-pointer"
                    />
                    <label htmlFor="addon-balls" className="font-sans text-xs text-gray-300 cursor-pointer">
                      Extra Premium Ball Set
                    </label>
                  </div>
                  <span className="font-mono text-xs text-gray-400 font-semibold">KES 500 flat</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#0A0B0C] border border-white/5 rounded-none">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="addon-referee"
                      checked={needAddonReferee}
                      onChange={(e) => setNeedAddonReferee(e.target.checked)}
                      className="w-4 h-4 accent-[#D4FF00] bg-black border-white/10 rounded-none cursor-pointer"
                    />
                    <label htmlFor="addon-referee" className="font-sans text-xs text-gray-300 cursor-pointer">
                      Official Dedicated Match Referee
                    </label>
                  </div>
                  <span className="font-mono text-xs text-gray-400 font-semibold">KES 1,500/hr</span>
                </div>
              </div>
            </div>

            {/* Price Output */}
            <div className="bg-[#0A0B0C] border border-[#D4FF00]/20 rounded-none p-6 flex flex-col items-center justify-center text-center">
              <span className="text-gray-400 font-mono text-[10px] uppercase tracking-wider font-bold">
                Estimated Match Expenses
              </span>
              <div className="mt-2 flex items-baseline justify-center">
                <span className="font-mono text-sm text-gray-400 mr-1.5 font-bold">KES</span>
                <span className="font-display font-black text-4xl sm:text-5xl text-white">
                  {totalEstimatedCost.toLocaleString()}
                </span>
              </div>
              <p className="font-sans text-[10px] text-gray-400 mt-2 max-w-xs leading-normal">
                Based on the <strong className="text-[#D4FF00]">{calcPackage === "casual" ? "Daytime Casual rate" : "Evening Floodlight rate"}</strong> of KES {ratePerHour.toLocaleString()} / Hour for {calcHours} {calcHours === 1 ? "hour" : "hours"}.
              </p>

              <button
                onClick={() => handleBookNow(calcPackage === "casual" ? "Casual Squads (Weekend/Day)" : "Corporate Night Lights (Weekday/Evening)")}
                className="mt-6 w-full py-3.5 px-5 rounded-none bg-[#D4FF00] hover:bg-[#b8de00] text-black font-sans font-black uppercase text-xs tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center space-x-1.5"
              >
                <span>📅 Book This Configuration</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
