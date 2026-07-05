/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import BookingSystem from "./components/BookingSystem";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const handleBookClick = () => {
    // Scroll smoothly to booking section
    const element = document.getElementById("booking-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectPackage = (packageName: string) => {
    setSelectedPackage(packageName);
  };

  const handleClearPackage = () => {
    setSelectedPackage(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0C] font-sans antialiased text-gray-200">
      {/* Dynamic Header */}
      <Header onBookClick={handleBookClick} />

      {/* Main Sections */}
      <main>
        {/* Section 1: Hero Banner */}
        <Hero onBookClick={handleBookClick} />

        {/* Section 2: Why Choose Lavington Arena / Amenities & Safety */}
        <Features />

        {/* Section 3: Pricing Cards & Live Cost Estimator */}
        <Pricing onSelectPackage={handleSelectPackage} />

        {/* Dynamic Pitch Scheduler (Interactive Core) */}
        <BookingSystem
          selectedPackage={selectedPackage}
          onClearPackage={handleClearPackage}
        />

        {/* Section 4: Location Map & Contact Details */}
        <Contact />
      </main>

      {/* Footer & Rules Summary */}
      <Footer />
    </div>
  );
}
