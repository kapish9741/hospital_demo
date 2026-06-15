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

        {/* Footer */}
        <footer className="w-full text-center border-t border-slate-100 pt-6 text-[10px] text-slate-400 font-medium">
          <p>© 2026 Websual Health. All Rights Reserved. Demo purposes only.</p>
        </footer>
      </div>
    </div>
  );
}
