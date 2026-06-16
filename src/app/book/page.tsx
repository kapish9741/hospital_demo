"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Sun,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

// Specialty list (10 random specialties)
const specialties = [
  "Orthopedics & Joint Replacement",
  "Cardiology & Heart Care",
  "Neurology & Brain Sciences",
  "Pediatrics & Child Health",
  "Dermatology & Skin Care",
  "Oncology & Cancer Therapy",
  "Ophthalmology & Eye Care",
  "Gastroenterology & Digestive Health",
  "Obstetrics & Gynecology",
  "Endocrinology & Diabetes Care"
];

// Hospital branches
const branches = [
  "Websual Medical Center - Downtown",
  "Websual General Hospital - Northside",
  "Websual Clinical Hub - West End",
  "Websual Pediatrics Center - East Valley",
  "Websual Specialty Hospital - South Shore"
];

// Available Time Slots
const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM"
];

// Simple calendar generator for June 2026
// June 1st, 2026 is a Monday. June has 30 days.
const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);
// Pad with 1 empty slot for Sunday (since week starts on Sunday in standard calendars and Monday is day 1)
const calendarPadding = Array.from({ length: 1 }, () => null);
const allGridDays = [...calendarPadding, ...calendarDays];

export default function BookAppointment() {
  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState("United States");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(branches[0]);
  const [selectedSpecialty, setSelectedSpecialty] = useState(specialties[0]);
  
  // Date/Time State
  const [selectedDay, setSelectedDay] = useState<number | null>(15);
  const [selectedTime, setSelectedTime] = useState<string | null>("10:00 AM");
  
  // Submission Screen State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !mobile || !selectedDay || !selectedTime) {
      alert("Please fill out all required fields, date, and time slot.");
      return;
    }
    
    // Generate random reference ID
    const randomRef = `WEBS-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    setBookingRef(randomRef);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-2 sm:p-5 flex justify-center items-start selection:bg-sky-500 selection:text-white">
      <div className="w-full max-w-[1440px] bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100 relative flex flex-col p-4 sm:p-8 gap-8">
        
        {/* Navigation / Header */}
        <nav className="w-full flex items-center justify-between z-30 relative border-b border-slate-100 pb-4">
          <Link 
            href="/"
            className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold px-4 py-2 rounded-full border border-slate-200/60 active:scale-95 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          
          <div className="flex items-center gap-2 font-bold text-sm text-slate-900 tracking-tight uppercase">
            <div className="p-0.5 bg-sky-500 rounded-full text-white">
              <Sun className="h-3 w-3 fill-white" />
            </div>
            <span>Websual</span>
          </div>

          <div className="text-[10px] text-slate-400 font-medium hidden sm:flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-full px-3 py-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Secure Booking System</span>
          </div>
        </nav>

        {/* Content Wrapper */}
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div 
              key="booking-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto w-full flex flex-col gap-6"
            >
              <div className="text-center">
                <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">Schedule an Appointment</h1>
                <p className="text-sm text-slate-500 mt-2">
                  Enter patient details and choose a preferred time at any of our branches.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-8 mt-4">
                
                {/* Section 1: Patient Information */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 flex flex-col gap-6">
                  <h2 className="text-sm font-bold text-slate-800 tracking-wide uppercase border-b border-slate-100 pb-2">
                    1. Patient Details
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <User className="h-4 w-4" />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="e.g. John Doe"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <Mail className="h-4 w-4" />
                        </span>
                        <input
                          type="email"
                          required
                          placeholder="johndoe@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                        />
                      </div>
                    </div>

                    {/* Mobile Number */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">Mobile Number *</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <Phone className="h-4 w-4" />
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 123-4567"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                        />
                      </div>
                    </div>

                    {/* Country */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">Country *</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <MapPin className="h-4 w-4" />
                        </span>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition appearance-none"
                        >
                          <option value="United States">United States</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Canada">Canada</option>
                          <option value="Australia">Australia</option>
                          <option value="India">India</option>
                          <option value="Germany">Germany</option>
                        </select>
                      </div>
                    </div>

                    {/* State */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">State / Province *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. California"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                      />
                    </div>

                    {/* City */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">City *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Los Angeles"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Clinical Details */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 flex flex-col gap-6">
                  <h2 className="text-sm font-bold text-slate-800 tracking-wide uppercase border-b border-slate-100 pb-2">
                    2. Location & Specialty
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Hospital Branch */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">Hospital Branch *</label>
                      <select
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                      >
                        {branches.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    {/* Doctor Specialty */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700">Doctor Specialty *</label>
                      <select
                        value={selectedSpecialty}
                        onChange={(e) => setSelectedSpecialty(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition"
                      >
                        {specialties.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Date & Time Booking (Shadcn Calendar design) */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 flex flex-col gap-6">
                  <h2 className="text-sm font-bold text-slate-800 tracking-wide uppercase border-b border-slate-100 pb-2">
                    3. Date & Time Selection
                  </h2>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Calendar (Shadcn UI Theme style) */}
                    <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-2">
                        <span className="text-sm font-bold text-slate-800">June 2026</span>
                        <div className="flex gap-1">
                          <button type="button" className="p-1 hover:bg-slate-100 rounded-lg text-slate-400">
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button type="button" className="p-1 hover:bg-slate-100 rounded-lg text-slate-400">
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Weekday labels */}
                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                          <span key={day} className="text-[11px] font-semibold text-slate-400 uppercase py-1">
                            {day}
                          </span>
                        ))}
                      </div>

                      {/* Day Grid */}
                      <div className="grid grid-cols-7 gap-1">
                        {allGridDays.map((day, idx) => {
                          if (day === null) {
                            return <div key={`empty-${idx}`} className="aspect-square" />;
                          }
                          const isSelected = selectedDay === day;
                          return (
                            <button
                              key={`day-${day}`}
                              type="button"
                              onClick={() => setSelectedDay(day)}
                              className={`aspect-square rounded-full text-xs font-semibold flex items-center justify-center transition active:scale-90 ${
                                isSelected
                                  ? "bg-slate-950 text-white shadow-sm"
                                  : "text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slot Picker */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                        <Clock className="h-4 w-4 text-sky-500" />
                        <span>Select Time Slot</span>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                        {timeSlots.map((time) => {
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`py-3 px-4 rounded-xl text-xs font-bold border text-center transition active:scale-95 ${
                                isSelected
                                  ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                      
                      {selectedDay && selectedTime && (
                        <div className="bg-sky-50/50 border border-sky-100/60 rounded-2xl p-4 mt-2">
                          <p className="text-[11px] font-semibold text-sky-800 leading-relaxed">
                            Selected schedule: <br />
                            <span className="font-bold text-sky-950">Monday, June {selectedDay}, 2026 at {selectedTime}</span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="bg-slate-950 hover:bg-slate-900 text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-3 transition active:scale-98 shadow-md mt-4"
                >
                  <CalendarIcon className="h-4 w-4" />
                  <span>Confirm and Schedule Appointment</span>
                </button>
              </form>
            </motion.div>
          ) : (
            // Success Overlay screen
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="max-w-md mx-auto w-full bg-slate-50 border border-slate-100 rounded-[2rem] p-8 text-center flex flex-col items-center gap-6 shadow-inner mt-8"
            >
              <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-sm">
                <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
              </div>
              
              <div>
                <h2 className="text-2xl font-black text-slate-950 tracking-tight">Booking Confirmed!</h2>
                <p className="text-xs text-slate-400 mt-1">Your appointment has been successfully scheduled.</p>
              </div>

              <div className="w-full bg-white border border-slate-200/60 rounded-2xl p-4 text-left flex flex-col gap-3.5 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                  <span className="text-slate-400 font-semibold">Reference ID:</span>
                  <span className="font-bold text-slate-900 select-all tracking-wider font-mono">{bookingRef}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block mb-0.5">Patient Name:</span>
                  <span className="font-bold text-slate-900">{fullName}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 font-semibold block mb-0.5">Specialty:</span>
                    <span className="font-bold text-slate-900">{selectedSpecialty.split(" & ")[0]}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block mb-0.5">Branch:</span>
                    <span className="font-bold text-slate-900">{selectedBranch.replace("Websual ", "")}</span>
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block mb-0.5">Date & Time:</span>
                  <span className="font-bold text-slate-900">June {selectedDay}, 2026 - {selectedTime}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 w-full mt-2">
                <Link
                  href="/"
                  className="bg-slate-950 hover:bg-slate-900 text-white font-bold py-3.5 px-6 rounded-full text-xs transition active:scale-95"
                >
                  Return to Home
                </Link>
                <button
                  onClick={() => {
                    // Reset Form
                    setFullName("");
                    setEmail("");
                    setMobile("");
                    setState("");
                    setCity("");
                    setSelectedDay(15);
                    setSelectedTime("10:00 AM");
                    setIsSubmitted(false);
                  }}
                  className="bg-transparent hover:bg-slate-100 text-slate-600 font-bold py-3.5 px-6 rounded-full text-xs transition active:scale-95"
                >
                  Book Another Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Footer */}
        <footer className="w-full text-center border-t border-slate-100 pt-6 text-[10px] text-slate-400 font-medium">
          <p>© 2026 Websual Health. All Rights Reserved. Demo purposes only.</p>
        </footer>
      </div>
    </div>
  );
}
