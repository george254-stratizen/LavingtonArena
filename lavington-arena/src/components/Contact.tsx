import React, { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0B0C] border-t border-white/5 relative">
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#D4FF00]/1 rounded-none blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4FF00] font-mono text-xs font-bold tracking-widest uppercase bg-[#D4FF00]/10 border border-[#D4FF00]/20 px-3 py-1">
            Location & Contact
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter text-white mt-4 leading-tight">
            Find the Best 5-aside Turf Lavington
          </h2>
          <p className="font-sans text-gray-400 text-xs sm:text-sm mt-4">
            Centrally located on Olenguruone Road with ample secure parking. Join our vibrant football community today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details & Form (Left 5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display font-black text-xl uppercase tracking-tight text-white">
                Get in Touch
              </h3>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">
                Have questions regarding team registrations, weekend tournaments, or custom academy training schedules? Drop us a message or reach us directly.
              </p>

              <div className="space-y-4">
                {/* MapPin */}
                <div className="flex items-start space-x-4 bg-[#111111]/80 border border-white/5 p-4 rounded-none">
                  <div className="p-3 bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-[#D4FF00] rounded-none shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-wider text-[#D4FF00] text-xs">Arena Address</h4>
                    <p className="font-sans text-xs text-gray-400 mt-1 leading-normal">
                      Lavington Arena, Olenguruone Road, Lavington, Nairobi, Kenya.
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4 bg-[#111111]/80 border border-white/5 p-4 rounded-none">
                  <div className="p-3 bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-[#D4FF00] rounded-none shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-wider text-[#D4FF00] text-xs">Phone Line</h4>
                    <a
                      href="tel:+254700000000"
                      className="font-sans text-xs text-gray-400 hover:text-[#D4FF00] mt-1 block font-bold transition-colors"
                    >
                      +254 700 000 000
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4 bg-[#111111]/80 border border-white/5 p-4 rounded-none">
                  <div className="p-3 bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-[#D4FF00] rounded-none shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-wider text-[#D4FF00] text-xs">Official Email</h4>
                    <a
                      href="mailto:play@lavingtonarena.co.ke"
                      className="font-sans text-xs text-gray-400 hover:text-[#D4FF00] mt-1 block font-bold transition-colors"
                    >
                      play@lavingtonarena.co.ke
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <div className="bg-[#111111]/80 border border-white/10 p-6 rounded-none">
              <h4 className="font-display font-bold uppercase tracking-wider text-white text-xs mb-4">Send a Quick Message</h4>
              {submitted ? (
                <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 p-4 rounded-none flex items-center space-x-3 text-[#D4FF00]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="font-sans text-xs font-bold uppercase tracking-wider">Message sent successfully! Our managers will contact you.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all"
                    />
                  </div>
                  <textarea
                    required
                    placeholder="Your inquiry details..."
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#D4FF00] hover:bg-[#b8de00] text-black font-sans font-black uppercase text-xs tracking-wider rounded-none flex items-center justify-center space-x-1.5 transition-all active:scale-95 cursor-pointer"
                  >
                    <Send size={12} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Embedded Google Map Element (Right 7 columns) */}
          <div className="lg:col-span-7 h-[450px] lg:h-auto min-h-[350px] bg-[#111111]/80 border border-white/10 p-2.5 rounded-none overflow-hidden relative group">
            {/* Real Interactive Map Iframe */}
            <iframe
              title="Lavington Arena Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8242491185013!2d36.7725350!3d-1.278912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a3bcf4ecabf%3A0xf65780337d6e6be!2sOlenguruone%20Rd%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1710000000000!5m2!1sen!2ske"
              className="w-full h-full rounded-none filter brightness-75 contrast-125 grayscale-[30%] group-hover:brightness-90 transition-all duration-300"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Floating indicator */}
            <div className="absolute bottom-5 left-5 bg-[#0A0B0C]/90 backdrop-blur-md border border-[#D4FF00]/20 px-4 py-2.5 rounded-none shadow-lg flex items-center space-x-2">
              <span className="flex h-2 w-2 bg-[#D4FF00] animate-ping" />
              <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">
                Lavington Arena FC • Active Pitch
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
