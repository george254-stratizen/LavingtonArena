import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, Sparkles, Check, CheckCircle, Trash2, Ticket, ShieldAlert } from "lucide-react";
import { Booking, TimeSlot } from "../types";

interface BookingSystemProps {
  selectedPackage: string | null;
  onClearPackage: () => void;
}

export default function BookingSystem({ selectedPackage, onClearPackage }: BookingSystemProps) {
  // Booking State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [duration, setDuration] = useState<number>(1);
  const [packageType, setPackageType] = useState<string>("");
  const [notes, setNotes] = useState("");

  // UI States
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [latestBookingRef, setLatestBookingRef] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState("");

  // Package matching
  useEffect(() => {
    if (selectedPackage) {
      setPackageType(selectedPackage);
      // Auto adjust time if they pick Corporate Night lights
      if (selectedPackage.includes("Corporate") && !selectedTime) {
        setSelectedTime("18:00");
      } else if (selectedPackage.includes("Casual") && !selectedTime) {
        setSelectedTime("14:00");
      }
    } else {
      setPackageType("Casual Squads (Weekend/Day)");
    }
  }, [selectedPackage]);

  // Load existing bookings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("lavington_arena_bookings");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error("Could not parse saved bookings", e);
      }
    } else {
      // Set some demo initial bookings to make it look active!
      const demoBookings: Booking[] = [
        {
          id: "LAV-8910",
          fullName: "Gor Mahia Fans Club",
          email: "gormahia@gmail.com",
          phone: "+254 712 345 678",
          date: new Date().toISOString().split("T")[0],
          startTime: "16:00",
          duration: 2,
          packageName: "Casual Squads (Weekend/Day)",
          totalCost: 9000,
          notes: "Regular friendly match. Training bibs needed.",
          status: "confirmed",
          createdAt: new Date().toISOString()
        }
      ];
      setBookings(demoBookings);
      localStorage.setItem("lavington_arena_bookings", JSON.stringify(demoBookings));
    }

    // Set default date to today or tomorrow
    const today = new Date();
    const todayStr = today.toISOString().split("T")[0];
    setSelectedDate(todayStr);
  }, []);

  // Sync to local storage
  const saveBookingsToStorage = (updatedBookings: Booking[]) => {
    setBookings(updatedBookings);
    localStorage.setItem("lavington_arena_bookings", JSON.stringify(updatedBookings));
  };

  // Generate simulated time slots (6:00 AM to 10:00 PM)
  const generateSlots = (): TimeSlot[] => {
    const hours = [
      { time: "06:00", label: "06:00 AM" },
      { time: "07:00", label: "07:00 AM" },
      { time: "08:00", label: "08:00 AM" },
      { time: "09:00", label: "09:00 AM" },
      { time: "10:00", label: "10:00 AM" },
      { time: "11:00", label: "11:00 AM" },
      { time: "12:00", label: "12:00 PM" },
      { time: "13:00", label: "13:00 PM" },
      { time: "14:00", label: "14:00 PM" },
      { time: "15:00", label: "15:00 PM" },
      { time: "16:00", label: "16:00 PM" },
      { time: "17:00", label: "17:00 PM" },
      { time: "18:00", label: "06:00 PM" },
      { time: "19:00", label: "07:00 PM" },
      { time: "20:00", label: "08:00 PM" },
      { time: "21:00", label: "09:00 PM" },
      { time: "22:00", label: "10:00 PM" }
    ];

    return hours.map((h) => {
      const hourNum = parseInt(h.time.split(":")[0]);
      const isNightRate = hourNum >= 18;

      // Deterministic simulation of booked slots based on the date, so different dates have different mock bookings
      let isBooked = false;
      if (selectedDate) {
        const dateSum = selectedDate.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const slotHash = (dateSum + hourNum) % 7;
        isBooked = slotHash === 0 || slotHash === 3; // Mock some busy slots
      }

      return {
        time: h.time,
        label: h.label,
        isNightRate,
        isBooked
      };
    });
  };

  const slots = generateSlots();

  // Price Calculation
  const calculateTotalCost = (): number => {
    if (!selectedTime) return 0;
    const hourNum = parseInt(selectedTime.split(":")[0]);
    let rate = 4500; // casual daytime
    if (hourNum >= 18 || packageType.includes("Corporate")) {
      rate = 6500; // corporate nightlights
    }
    return rate * duration;
  };

  const cost = calculateTotalCost();

  // Handle slot selection
  const handleSlotSelect = (slot: TimeSlot) => {
    if (slot.isBooked) return;
    setSelectedTime(slot.time);

    // Auto-adjust package based on time selected
    const hourNum = parseInt(slot.time.split(":")[0]);
    if (hourNum >= 18) {
      setPackageType("Corporate Night Lights (Weekday/Evening)");
    } else {
      setPackageType("Casual Squads (Weekend/Day)");
    }
  };

  // Calendar Helpers
  const daysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const selectDateHandler = (dayNum: number) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), dayNum + 1);
    const dateStr = d.toISOString().split("T")[0];
    setSelectedDate(dateStr);
    setSelectedTime(""); // Reset time on date change to ensure availability is checked
  };

  // Render Custom Calendar
  const renderCalendar = () => {
    const totalDays = daysInMonth(currentMonth);
    const startDay = firstDayOfMonth(currentMonth);
    const days = [];

    // Blank cells before first day
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 w-10" />);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let day = 1; day <= totalDays; day++) {
      const cellDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const cellDateStr = cellDate.toISOString().split("T")[0];
      const isPast = cellDate < today;
      const isSelected = selectedDate === cellDateStr;

      days.push(
        <button
          key={day}
          type="button"
          disabled={isPast}
          onClick={() => selectDateHandler(day)}
          className={`h-10 w-10 text-xs font-bold flex items-center justify-center transition-all rounded-none ${
            isPast
              ? "text-gray-600 cursor-not-allowed opacity-30"
              : isSelected
              ? "bg-[#D4FF00] text-black shadow-lg shadow-[#D4FF00]/20 ring-2 ring-[#D4FF00] ring-offset-2 ring-offset-[#0A0B0C]"
              : "text-gray-200 hover:bg-white/10"
          }`}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  // Submit Booking Form
  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName || !email || !phone) {
      setErrorMsg("Please fill out your complete contact details.");
      return;
    }

    if (!selectedDate) {
      setErrorMsg("Please pick a valid date on the calendar.");
      return;
    }

    if (!selectedTime) {
      setErrorMsg("Please pick an available time slot.");
      return;
    }

    // Check conflict (just in case)
    const isConflict = bookings.some(
      (b) => b.date === selectedDate && b.startTime === selectedTime && b.status === "confirmed"
    );

    if (isConflict) {
      setErrorMsg("This slot was just taken by another squad. Please select another slot.");
      return;
    }

    const bookingRef = `LAV-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: Booking = {
      id: bookingRef,
      fullName,
      email,
      phone,
      date: selectedDate,
      startTime: selectedTime,
      duration,
      packageName: packageType,
      totalCost: cost,
      notes,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    const updated = [newBooking, ...bookings];
    saveBookingsToStorage(updated);
    setLatestBookingRef(bookingRef);
    setIsSuccess(true);

    // Reset Form fields except contact info for quick rebooking
    setSelectedTime("");
    setNotes("");
    onClearPackage();
  };

  const handleCancelBooking = (id: string) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      const updated = bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b));
      saveBookingsToStorage(updated);
    }
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <section id="booking-section" className="py-24 bg-[#0A0B0C] border-t border-white/5 relative">
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-[#D4FF00]/1 rounded-none blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4FF00] font-mono text-xs font-bold tracking-widest uppercase bg-[#D4FF00]/10 border border-[#D4FF00]/20 px-3 py-1">
            Reservations
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tighter text-white mt-4">
            Book Your Pitch Slot Now
          </h2>
          <p className="font-sans text-gray-400 text-xs sm:text-sm mt-4">
            Select your preferred date and time. Lock in your corporate league or weekend casual match in less than 2 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Booking Engine (Left 8 columns) */}
          <div className="lg:col-span-8 bg-[#111111]/80 border border-white/10 rounded-none p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <form onSubmit={handleSubmitBooking} className="space-y-8">
                  {/* Step 1: Contact Information */}
                  <div className="space-y-4">
                    <h3 className="font-display font-bold uppercase tracking-tight text-white text-base flex items-center space-x-3">
                      <span className="flex items-center justify-center h-6 w-6 bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-[#D4FF00] font-mono text-xs font-black rounded-none">1</span>
                      <span>Squad Contact & Details</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider font-sans text-gray-400 flex items-center space-x-1.5">
                          <User size={12} className="text-[#D4FF00]" />
                          <span>Full Name / Team Captain:</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. George Makau"
                          className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider font-sans text-gray-400 flex items-center space-x-1.5">
                          <Mail size={12} className="text-[#D4FF00]" />
                          <span>Email Address:</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. play@squad.com"
                          className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider font-sans text-gray-400 flex items-center space-x-1.5">
                          <Phone size={12} className="text-[#D4FF00]" />
                          <span>Phone Number:</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +254 700 000 000"
                          className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider font-sans text-gray-400 flex items-center space-x-1.5">
                          <Sparkles size={12} className="text-[#D4FF00]" />
                          <span>Selected Package:</span>
                        </label>
                        <select
                          value={packageType}
                          onChange={(e) => setPackageType(e.target.value)}
                          className="w-full bg-[#0A0B0C]/80 border border-white/10 focus:border-[#D4FF00] rounded-none px-4 py-3 text-sm text-white focus:outline-none transition-all cursor-pointer"
                        >
                          <option value="Casual Squads (Weekend/Day)">Casual Squads (Weekend/Day) - KES 4,500/hr</option>
                          <option value="Corporate Night Lights (Weekday/Evening)">Corporate Night Lights - KES 6,500/hr</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Date and Time Schedule */}
                  <div className="space-y-6 pt-6 border-t border-white/10">
                    <h3 className="font-display font-bold uppercase tracking-tight text-white text-base flex items-center space-x-3">
                      <span className="flex items-center justify-center h-6 w-6 bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-[#D4FF00] font-mono text-xs font-black rounded-none">2</span>
                      <span>Choose Date & Time</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                      {/* Left Side: Calendar Component */}
                      <div className="md:col-span-5 bg-[#0A0B0C]/90 border border-white/10 rounded-none p-4 flex flex-col items-center">
                        <div className="flex items-center justify-between w-full mb-4">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="p-1.5 hover:bg-white/5 rounded-none text-gray-400 hover:text-white transition-all font-mono"
                          >
                            &larr;
                          </button>
                          <span className="font-display font-bold text-sm text-white">
                            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1.5 hover:bg-white/5 rounded-none text-gray-400 hover:text-white transition-all font-mono"
                          >
                            &rarr;
                          </button>
                        </div>

                        {/* Calendar Header */}
                        <div className="grid grid-cols-7 gap-1 w-full text-center text-[10px] font-mono font-bold text-gray-500 uppercase mb-2">
                          <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1 w-full justify-items-center">
                          {renderCalendar()}
                        </div>

                        <div className="mt-4 flex items-center space-x-2 text-[10px] uppercase font-bold tracking-wider text-gray-400">
                          <CalendarIcon className="w-3.5 h-3.5 text-[#D4FF00]" />
                          <span>Selected: <strong className="text-white">{selectedDate || "None"}</strong></span>
                        </div>
                      </div>

                      {/* Right Side: Slots Grid */}
                      <div className="md:col-span-7 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-xs uppercase tracking-wider text-gray-400">
                            Available Hours
                          </span>
                          <div className="flex space-x-3 text-[10px] font-mono">
                            <span className="flex items-center text-gray-400">
                              <span className="w-2 h-2 rounded-none bg-white/20 mr-1.5" /> Available
                            </span>
                            <span className="flex items-center text-red-400">
                              <span className="w-2 h-2 rounded-none bg-red-950 border border-red-500/30 mr-1.5" /> Booked
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[220px] overflow-y-auto pr-1">
                          {slots.map((slot) => (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={slot.isBooked}
                              onClick={() => handleSlotSelect(slot)}
                              className={`py-2 px-3 border font-mono text-xs font-semibold flex flex-col items-center justify-center relative transition-all rounded-none ${
                                slot.isBooked
                                  ? "bg-red-950/10 border-red-950/20 text-red-500/30 cursor-not-allowed"
                                  : selectedTime === slot.time
                                  ? "bg-[#D4FF00] border-[#D4FF00] text-black shadow-md shadow-[#D4FF00]/10 scale-[1.03]"
                                  : "bg-[#0A0B0C]/80 border-white/5 text-gray-300 hover:border-[#D4FF00]/30 hover:text-white"
                              }`}
                            >
                              <span>{slot.label}</span>
                              <span className={`text-[9px] mt-0.5 font-sans ${
                                selectedTime === slot.time
                                  ? "text-black/70"
                                  : "text-gray-500"
                              }`}>
                                {slot.isNightRate ? "Night 💡" : "Day ☀️"}
                              </span>
                            </button>
                          ))}
                        </div>

                        {/* Match Duration Selector */}
                        <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                          <div className="space-y-1">
                            <span className="text-[11px] font-bold uppercase tracking-wider font-sans text-gray-400 block">Match Duration:</span>
                            <div className="flex items-center bg-[#0A0B0C]/85 border border-white/10 rounded-none px-2 py-1 max-w-[150px]">
                              <button
                                type="button"
                                disabled={duration <= 1}
                                onClick={() => setDuration(duration - 1)}
                                className="px-3 py-1.5 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 text-sm font-bold font-mono"
                              >
                                -
                              </button>
                              <span className="flex-1 text-center font-mono text-sm font-bold text-white">
                                {duration} hr
                              </span>
                              <button
                                type="button"
                                disabled={duration >= 5}
                                onClick={() => setDuration(duration + 1)}
                                className="px-3 py-1.5 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 text-sm font-bold font-mono"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          <div className="p-3 bg-[#D4FF00]/5 border border-[#D4FF00]/15 rounded-none">
                            <div className="flex items-center space-x-1.5 text-[#D4FF00]">
                              <Clock size={14} />
                              <span className="text-[11px] font-bold uppercase tracking-wider font-display">Schedule Summary:</span>
                            </div>
                            <p className="font-sans text-[11px] text-gray-300 mt-1 leading-normal">
                              {selectedDate ? selectedDate : "Select date"} @ {selectedTime ? selectedTime : "Select time"} for {duration} {duration === 1 ? "hour" : "hours"}.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Additional Notes & Cost Breakdown */}
                  <div className="space-y-4 pt-6 border-t border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-7 space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider font-sans text-gray-400 block">
                          Match Notes / Custom Squad Requests (Optional):
                        </label>
                        <textarea
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Need bibs color (e.g. red vs blue), organizing a corporate cup, special coaching request, etc..."
                          className="w-full bg-[#0A0B0C]/80 border border-white/10 hover:border-white/20 focus:border-[#D4FF00] rounded-none px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D4FF00] transition-all resize-none"
                        />
                      </div>

                      {/* Checkout Summary */}
                      <div className="md:col-span-5 bg-gradient-to-tr from-[#D4FF00]/10 via-black/80 to-[#111111] border border-[#D4FF00]/20 rounded-none p-5 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-xs text-gray-400">
                            <span>Pitch Hire Rate:</span>
                            <span className="font-mono">
                              KES {selectedTime && parseInt(selectedTime.split(":")[0]) >= 18 ? "6,500" : "4,500"} / Hr
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-gray-400">
                            <span>Duration booked:</span>
                            <span className="font-mono">{duration} hr</span>
                          </div>
                          <div className="border-t border-white/10 pt-2 flex justify-between items-baseline">
                            <span className="font-display font-bold uppercase tracking-tight text-white text-sm">Total Amount:</span>
                            <span className="font-mono text-[#D4FF00] font-bold text-lg sm:text-xl">
                              KES {cost.toLocaleString()}
                            </span>
                          </div>
                        </div>

                        {errorMsg && (
                          <div className="mt-3 text-xs text-red-400 bg-red-950/10 border border-red-500/20 p-2 rounded-none flex items-start">
                            <ShieldAlert size={14} className="mr-1.5 shrink-0 mt-0.5" />
                            <span>{errorMsg}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="mt-4 w-full py-3.5 bg-[#D4FF00] hover:bg-[#b8de00] text-black font-black uppercase font-sans text-xs tracking-wider rounded-none shadow-lg shadow-[#D4FF00]/10 hover:shadow-[#D4FF00]/20 transition-all active:scale-95"
                        >
                          Confirm & Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              ) : (
                /* Success Message */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 px-4 sm:px-8 space-y-6 flex flex-col items-center"
                >
                  <div className="h-16 w-16 bg-[#D4FF00]/10 border border-[#D4FF00]/30 text-[#D4FF00] rounded-none flex items-center justify-center shadow-lg shadow-[#D4FF00]/10">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tighter text-white">
                      Pitch Slot Confirmed!
                    </h3>
                    <p className="font-sans text-xs text-gray-400 max-w-md mx-auto">
                      Thank you! Your 5-aside AstroTurf session is locked in at Lavington Arena. An email confirmation has been dispatched.
                    </p>
                  </div>

                  {/* Booking Details Ticket */}
                  <div className="bg-black/90 border border-white/10 rounded-none p-6 max-w-md w-full relative overflow-hidden text-left font-mono">
                    {/* Circle cutouts for ticket look */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#0A0B0C] rounded-full border-r border-white/10" />
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#0A0B0C] rounded-full border-l border-white/10" />

                    <div className="flex justify-between border-b border-dashed border-white/15 pb-4 mb-4 items-center">
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest font-black text-[#D4FF00]">Lavington Arena FC</span>
                      <span className="text-xs bg-[#D4FF00]/15 border border-[#D4FF00]/30 px-2 py-0.5 rounded-none text-[#D4FF00] font-bold uppercase">
                        {latestBookingRef}
                      </span>
                    </div>

                    <div className="space-y-3 text-xs text-gray-300">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Player:</span>
                        <span className="text-white font-sans font-semibold">{fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Match Date:</span>
                        <span className="text-white">{selectedDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Kick-off:</span>
                        <span className="text-white">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Duration:</span>
                        <span className="text-white">{duration} Hour{duration > 1 ? "s" : ""}</span>
                      </div>
                      <div className="flex justify-between border-t border-dashed border-white/15 pt-3 mt-3 items-baseline">
                        <span className="text-gray-500 text-[10px]">Total Paid:</span>
                        <span className="text-[#D4FF00] text-base font-bold">KES {cost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="py-2.5 px-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-none font-sans font-bold uppercase text-xs tracking-wider text-white"
                    >
                      Book Another Session
                    </button>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById("contact");
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }}
                      className="py-2.5 px-6 bg-[#D4FF00] hover:bg-[#b8de00] text-black font-sans font-black uppercase text-xs tracking-wider rounded-none text-center"
                    >
                      View Location & Rules
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bookings List & Rules (Right 4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Live active bookings list */}
            <div className="bg-[#111111]/80 border border-white/10 rounded-none p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Ticket className="w-5 h-5 text-[#D4FF00]" />
                <h3 className="font-display font-bold uppercase tracking-tight text-white text-base">Your Reserved Slots</h3>
              </div>

              {bookings.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs">
                  No active session reservations found. Select a date above to book!
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className={`p-3.5 border text-xs relative rounded-none ${
                        booking.status === "cancelled"
                          ? "bg-red-950/5 border-red-950/10 opacity-60"
                          : "bg-[#0A0B0C] border-[#D4FF00]/10"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-xs font-bold text-[#D4FF00]">{booking.id}</span>
                        <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded-none ${
                          booking.status === "confirmed"
                            ? "bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}>
                          {booking.status}
                        </span>
                      </div>

                      <div className="space-y-1 text-gray-400">
                        <div className="flex justify-between">
                          <span>Date:</span>
                          <span className="text-white font-mono">{booking.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Kick-off:</span>
                          <span className="text-white font-mono">{booking.startTime} ({booking.duration} hr)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Cost:</span>
                          <span className="text-white font-mono font-bold">KES {booking.totalCost.toLocaleString()}</span>
                        </div>
                      </div>

                      {booking.status === "confirmed" && (
                        <div className="mt-3 pt-2.5 border-t border-white/5 flex justify-end">
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="text-[10px] text-red-400 hover:text-red-300 font-sans font-bold uppercase tracking-wider flex items-center space-x-1 py-1 px-2 hover:bg-red-500/10 rounded-none transition-all"
                          >
                            <Trash2 size={11} />
                            <span>Cancel Session</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Arena Pitch Rules */}
            <div className="bg-[#111111]/90 border border-white/10 rounded-none p-6">
              <h3 className="font-display font-bold uppercase tracking-tight text-white text-sm mb-3">Pitch Rules & Guidelines</h3>
              <ul className="space-y-3.5 text-xs text-gray-400 leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[#D4FF00] mr-2.5 font-mono font-bold">•</span>
                  <span>Molded boots, AstroTurf trainers, or flat sneakers ONLY. <strong className="text-white">Strictly no metal studs</strong>.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4FF00] mr-2.5 font-mono font-bold">•</span>
                  <span>Please arrive <strong className="text-white">15 minutes</strong> before your booked time slot to warm up.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4FF00] mr-2.5 font-mono font-bold">•</span>
                  <span>Cancellation or slot rescheduling must be initiated at least 24 hours in advance.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4FF00] mr-2.5 font-mono font-bold">•</span>
                  <span>Fairplay first. Rough play or abusive behavior will result in an immediate ban from the arena.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
