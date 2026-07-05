import React from "react";
import { motion } from "motion/react";
import { CalendarDays, ShieldCheck, Zap, Users, ShieldAlert } from "lucide-react";
import heroImage from "../assets/images/lavington_arena_pitch_1782985916183.jpg";

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Visual */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Lavington Arena 5-aside Football Turf Pitch"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Dark radial and linear overlays for cinematic look */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#0A0B0C]" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/50 to-[#0A0B0C]" />
      </div>

      {/* Grid Pattern Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Tagline */}
          <div className="inline-block bg-[#D4FF00] text-black text-[10px] font-black px-3 py-1 uppercase tracking-widest italic rounded-none mb-2">
            Now Open 24/7 • Nairobi, Kenya
          </div>

          {/* H1 SEO Headline */}
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tighter text-white max-w-5xl mx-auto">
            Premium Football Turf <br className="hidden sm:inline" />in <span className="text-[#D4FF00]">Lavington, Nairobi</span>
          </h1>

          {/* H2 SEO Sub-headline */}
          <h2 className="font-sans font-medium text-gray-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed pt-2">
            Experience Nairobi's premier 5-aside AstroTurf pitch. Built for competitive corporate leagues, weekend casual squads, and youth academies. Fully secure with 24/7 CCTV and professional floodlights.
          </h2>

          {/* CTA Buttons */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookClick}
              className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-[#D4FF00] hover:bg-[#b8de00] text-black font-black font-sans text-xs uppercase tracking-wider py-4 px-8 rounded-none shadow-xl shadow-[#D4FF00]/10 hover:shadow-[#D4FF00]/25 transition-all duration-300"
            >
              <CalendarDays className="w-4 h-4 stroke-[2.5]" />
              <span>📅 Book Your Pitch Slot Now</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#amenities"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold font-sans text-xs uppercase tracking-wider py-4 px-8 rounded-none backdrop-blur-md transition-all duration-300"
            >
              <span>Explore Amenities</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Feature quick badges */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          <div className="bg-[#111111]/90 border border-white/10 p-5 rounded-none flex flex-col items-start text-left hover:border-[#D4FF00]/30 transition-all duration-300">
            <span className="text-[#D4FF00] font-black text-xs font-mono mb-2">01 —</span>
            <span className="font-display font-bold uppercase text-sm text-white">Pro LED Floodlights</span>
            <span className="font-sans text-[11px] text-gray-400 mt-1 leading-snug">FIFA-Standard night lights that turn night into day.</span>
          </div>

          <div className="bg-[#111111]/90 border border-white/10 p-5 rounded-none flex flex-col items-start text-left hover:border-[#D4FF00]/30 transition-all duration-300">
            <span className="text-[#D4FF00] font-black text-xs font-mono mb-2">02 —</span>
            <span className="font-display font-bold uppercase text-sm text-white">24/7 Security & CCTV</span>
            <span className="font-sans text-[11px] text-gray-400 mt-1 leading-snug">Enclosed perimeter walls and around-the-clock patrol.</span>
          </div>

          <div className="bg-[#111111]/90 border border-white/10 p-5 rounded-none flex flex-col items-start text-left hover:border-[#D4FF00]/30 transition-all duration-300">
            <span className="text-[#D4FF00] font-black text-xs font-mono mb-2">03 —</span>
            <span className="font-display font-bold uppercase text-sm text-white">Squad Friendly</span>
            <span className="font-sans text-[11px] text-gray-400 mt-1 leading-snug">Purpose-built setup ready for corporate leagues & academies.</span>
          </div>

          <div className="bg-[#111111]/90 border border-white/10 p-5 rounded-none flex flex-col items-start text-left hover:border-[#D4FF00]/30 transition-all duration-300">
            <span className="text-[#D4FF00] font-black text-xs font-mono mb-2">04 —</span>
            <span className="font-display font-bold uppercase text-sm text-white">Elite AstroTurf</span>
            <span className="font-sans text-[11px] text-gray-400 mt-1 leading-snug">Shock-absorbent pitch reduces joint injuries and waterlogging.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
