import React from "react";
import { Trophy, Mail, Phone, MapPin, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = 2026;

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Amenities & Safety", href: "#amenities" },
    { name: "Pricing", href: "#pricing" },
    { name: "Book Your Pitch", href: "#booking-section" }
  ];

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[#070708] border-t border-white/10 py-16 text-gray-400 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#D4FF00]/1 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Left Column (Brand) */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center space-x-2">
            <span className="bg-[#D4FF00] text-black font-black italic px-2 py-1 text-sm tracking-tighter rounded-none">
              LAVINGTON ARENA FC
            </span>
          </div>
          <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-sm">
            Nairobi's premier 5-aside AstroTurf football pitch. Purpose-built for competitive corporate leagues, weekend friendlies, and junior academy training under premium LED lights.
          </p>
        </div>

        {/* Middle Column (Links) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-[#D4FF00] text-xs uppercase tracking-wider">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="hover:text-[#D4FF00] transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Middle-Right Column (Operating Hours) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-[#D4FF00] text-xs uppercase tracking-wider">
            Hours of Operation
          </h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li className="flex justify-between">
              <span>Monday – Friday:</span>
              <span className="text-white font-mono">06:00 AM – 11:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturdays:</span>
              <span className="text-white font-mono">06:00 AM – 11:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sundays:</span>
              <span className="text-white font-mono">07:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Right Column (Contact overview) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-[#D4FF00] text-xs uppercase tracking-wider">
            Match Support
          </h4>
          <ul className="space-y-2.5 text-xs text-gray-500">
            <li className="flex items-center space-x-2">
              <Phone size={14} className="text-[#D4FF00]" />
              <span>+254 700 000 000</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={14} className="text-[#D4FF00]" />
              <span className="truncate">play@lavingtonarena.co.ke</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <span>
          © {currentYear} Lavington Arena FC. All Rights Reserved.
        </span>
        <div className="flex items-center space-x-1">
          <span>Crafted with passion for Kenyan Football</span>
          <Heart size={10} className="fill-[#D4FF00] stroke-[#D4FF00]" />
        </div>
      </div>
    </footer>
  );
}
