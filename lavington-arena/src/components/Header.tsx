import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Trophy, CalendarDays } from "lucide-react";

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Amenities & Safety", href: "#amenities" },
    { name: "Pricing", href: "#pricing" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#home");
              }}
              className="flex items-center space-x-3 group"
            >
              <div className="w-8 h-8 bg-[#D4FF00] rounded-sm flex items-center justify-center text-black font-black text-xl italic shadow-md group-hover:scale-105 transition-transform duration-200">
                L
              </div>
              <span className="font-display font-black tracking-tighter text-lg sm:text-xl uppercase text-white group-hover:text-[#D4FF00] transition-colors duration-200">
                LAVINGTON <span className="text-[#D4FF00]">ARENA FC</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-sans font-bold text-xs uppercase tracking-widest text-gray-300 hover:text-[#D4FF00] transition-colors duration-200 relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4FF00] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <button
                onClick={onBookClick}
                className="flex items-center space-x-2 bg-[#D4FF00] hover:bg-[#b8de00] text-black font-black font-sans text-xs uppercase tracking-tighter py-2.5 px-6 rounded-none shadow-lg shadow-[#D4FF00]/10 hover:shadow-[#D4FF00]/30 hover:scale-[1.03] active:scale-95 transition-all duration-200"
              >
                <CalendarDays size={14} className="stroke-[2.5]" />
                <span>Book a Pitch</span>
              </button>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-black/95 border-b border-white/10 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="block px-3 py-2.5 rounded-none text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-white hover:bg-[#D4FF00]/10 transition-all"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-2 px-3">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onBookClick();
                    }}
                    className="w-full flex items-center justify-center space-x-2 bg-[#D4FF00] hover:bg-[#b8de00] text-black font-black font-sans text-xs uppercase tracking-tighter py-3 px-5 rounded-none shadow-md shadow-[#D4FF00]/10"
                  >
                    <CalendarDays size={16} className="stroke-[2.5]" />
                    <span>Book Your Pitch Slot</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
