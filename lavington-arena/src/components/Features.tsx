import React, { useState } from "react";
import { motion } from "motion/react";
import { Shield, ShieldAlert, Award, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Features() {
  const features = [
    {
      id: "turf",
      icon: <Award className="w-6 h-6 text-[#D4FF00]" />,
      badge: "Premium Pitch",
      heading: "Elite Pro-Grade Turf",
      text: "Play on shock-absorbent, high-drain artificial turf designed to reduce knee injuries and eliminate mud during rainy Nairobi seasons.",
      details: [
        "Symmetrical shockpad base for knee and joint support",
        "Fast-draining base means zero waterlogged spots",
        "FIFA-standard artificial fibers for true ball roll"
      ]
    },
    {
      id: "night",
      icon: <Clock className="w-6 h-6 text-[#D4FF00]" />,
      badge: "No Shutdowns",
      heading: "Night Matches Welcome",
      text: "Our professional-grade LED floodlights turn night into day. Perfect for late-evening corporate games after work hours.",
      details: [
        "400W LED professional sports floodlight panels",
        "Even pitch lighting with minimal glare and shadows",
        "Extended booking hours up to 11:00 PM daily"
      ]
    },
    {
      id: "security",
      icon: <Shield className="w-6 h-6 text-[#D4FF00]" />,
      badge: "Maximum Safety",
      heading: "Unmatched Security & Parking",
      text: "Focus entirely on your game. Enjoy secure, enclosed perimeter walls, ample free parking, and continuous 24/7 CCTV surveillance.",
      details: [
        "Double-walled concrete perimeter with electric fence",
        "Secure parking with dedicated security guards",
        "High-definition CCTV coverage of pitch and parking areas"
      ]
    }
  ];

  const secondaryAmenities = [
    { title: "Locker Rooms", desc: "Clean and private changing facilities for your squad" },
    { title: "Hot Showers", desc: "Wash off the heat of the game immediately" },
    { title: "Ball & Bib Rental", desc: "Standard high-quality footballs and colorful team bibs included" },
    { title: "Hydration Station", desc: "Chilled mineral water and sports drinks available on-site" },
    { title: "First Aid & EMS", desc: "On-site first aid kits and fast-response medical contacts" },
    { title: "Spectator Zone", desc: "Covered viewing area for your fans and substitutes" }
  ];

  return (
    <section id="amenities" className="py-24 bg-[#0A0B0C] border-t border-white/5 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#D4FF00]/2 rounded-none blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-[#D4FF00]/2 rounded-none blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4FF00] font-mono text-xs font-bold tracking-widest uppercase bg-[#D4FF00]/10 border border-[#D4FF00]/20 px-3 py-1">
            Why Play with Us
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter text-white mt-4 leading-tight">
            The Ultimate AstroTurf Football Pitch Lavington Experience
          </h2>
          <p className="font-sans text-gray-400 text-xs sm:text-sm mt-4 tracking-normal">
            We provide a world-class turf venue in Nairobi's prime Lavington suburb, balancing performance, comfort, and security.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#111111]/80 border border-white/10 hover:border-[#D4FF00]/40 p-8 rounded-none transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-none group-hover:bg-[#D4FF00]/10 group-hover:border-[#D4FF00]/20 transition-all">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase tracking-widest px-2.5 py-1 bg-white/5 text-gray-400 border border-white/5 rounded-none">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-white group-hover:text-[#D4FF00] transition-colors">
                  {feat.heading}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-400 mt-3 leading-relaxed">
                  {feat.text}
                </p>

                <ul className="mt-6 space-y-3">
                  {feat.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-xs text-gray-300">
                      <span className="w-1.5 h-1.5 bg-[#D4FF00] shrink-0 mr-3 mt-1.5 rounded-none" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/5 mt-8 flex items-center text-xs font-black uppercase tracking-wider text-[#D4FF00] group-hover:translate-x-1 transition-transform">
                <span>Optimized for Nairobi squads</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Amenities & Safety Sub-Section */}
        <div className="bg-[#111111]/90 border border-white/10 p-8 sm:p-12 rounded-none">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1">
              <span className="text-[#D4FF00] font-mono text-xs font-bold tracking-widest uppercase">
                Premium Standard
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tighter text-white mt-2">
                Amenities & Safety Protocols
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-400 mt-3 leading-relaxed">
                Our facilities are designed to elevate your game and provide full peace of mind. Changing rooms, shower facilities, and premium security protocols are in place at all times.
              </p>
              <div className="mt-6 p-4 bg-[#D4FF00]/5 border border-[#D4FF00]/10 rounded-none flex items-start">
                <ShieldAlert className="w-5 h-5 text-[#D4FF00] shrink-0 mr-3 mt-0.5" />
                <span className="font-sans text-xs text-gray-300 leading-normal">
                  <strong className="text-white">First Aid Certified:</strong> All arena staff are certified in emergency sports first aid. A full kit is always stationed at the reception area.
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {secondaryAmenities.map((amenity, idx) => (
                <div key={idx} className="flex space-x-3 p-4 bg-[#0A0B0C] border border-white/5 rounded-none">
                  <div className="flex h-4 w-4 rounded-none bg-[#D4FF00] items-center justify-center text-black text-[10px] font-black shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-tight text-white text-sm">{amenity.title}</h4>
                    <p className="font-sans text-xs text-gray-400 mt-1 leading-normal">{amenity.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
