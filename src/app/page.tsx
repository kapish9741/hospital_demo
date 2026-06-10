"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  Sun,
  Play,
  Maximize2,
  Compass,
  Mail,
  Calendar,
  Heart,
  User,
  Menu,
  ChevronRight
} from "lucide-react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

// Doctors list for the animated tooltip card in the hero
const doctors = [
  { id: 1, name: "Dr. Clara Oswald", designation: "Cardiologist", image: "/doctor_avatar.png" },
  { id: 2, name: "Dr. David Thorne", designation: "Chief surgeon", image: "/doctor_avatar.png" },
  { id: 3, name: "Dr. Evelyn Vance", designation: "Neurologist", image: "/doctor_avatar.png" },
];

// Testimonials data
const testimonials = [
  {
    quote: "With our dedication and expertise in healthcare, we strive to provide services that are not just treatments, but a comforting journey toward better health.",
    author: "Emily Rodriguez",
    role: "Product Manager at TechQuest",
    image: "/doctor_avatar.png"
  },
  {
    quote: "Websual has completely transformed how our family accesses healthcare. The speed of booking and the quality of nearby hospitals is unmatched.",
    author: "Marcus Sterling",
    role: "Director at HealthCare Alliance",
    image: "/doctor_avatar.png"
  }
];

export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Hospital");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick action for buttons
  const handleBooking = () => {
    router.push("/book");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-2 sm:p-5 flex justify-center items-start selection:bg-sky-500 selection:text-white">
      <div className="w-full max-w-[1440px] bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100 relative flex flex-col p-4 gap-6">
      
      {/* 2. Hero Section (with built-in floating header nav) */}
      <section className="relative z-0 w-full h-[650px] lg:h-[90vh] min-h-[600px] rounded-[2rem] overflow-hidden flex flex-col justify-between p-6 sm:p-8 text-white select-none">
        
        {/* Hero Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image 
            src="/hospital_hero.png" 
            alt="Websual Hospital" 
            fill 
            priority 
            className="object-cover object-center" 
          />
          <div className="absolute inset-0 bg-slate-950/15" />
        </div>

        {/* 1. Header/Navigation Section inside the Hero */}
        <nav className="w-full flex items-center justify-between z-30 relative gap-4">
          {/* Left Wing - Glassmorphic Navigation */}
          <div className="hidden lg:flex bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 items-center gap-2 shadow-sm">
            {["About Us", "Services", "facilites", "Membership"].map((link) => (
              <a 
                key={link} 
                href={`#${link === "facilites" ? "facilities" : link.toLowerCase().replace(" ", "")}`} 
                className="border border-white/15 rounded-full px-4 py-1.5 text-xs text-white hover:bg-white/10 transition font-medium whitespace-nowrap"
              >
                {link}
              </a>
            ))}
          </div>
          <button 
            className="lg:hidden p-2 bg-white/15 backdrop-blur-md rounded-full text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Center - Brand Logo Tab */}
          <div className="absolute top-[-2rem] left-1/2 -translate-x-1/2 bg-white rounded-b-[2rem] px-8 pb-4 pt-6 shadow-sm flex flex-col items-center gap-1 z-20">
            <div className="p-0.5 bg-sky-500 rounded-full text-white">
              <Sun className="h-3.5 w-3.5 fill-white" />
            </div>
            <span className="text-slate-900 font-bold text-xs tracking-tight uppercase">Websual</span>
          </div>

          {/* Right Wing - Glassmorphic Search & CTA */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-1.5 pl-4 flex items-center gap-3 shadow-sm ml-auto">
            <div className="flex items-center gap-2 pr-2 border-r border-white/20">
              <input 
                type="text" 
                placeholder="Serach here..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-xs placeholder:text-white/60 text-white w-24 sm:w-28 focus:w-36 transition-all duration-300"
              />
              <Search className="h-3.5 w-3.5 text-white/60" />
            </div>
            <button 
              onClick={handleBooking}
              className="bg-slate-950 hover:bg-slate-900 text-white font-medium text-xs rounded-full px-4 py-2 flex items-center gap-2 active:scale-95 transition"
            >
              <span>Book Now</span>
              <span className="bg-white text-slate-950 rounded-full p-0.5">
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </button>
            <button className="h-8 w-8 rounded-full bg-slate-950 flex items-center justify-center text-white active:scale-95 transition">
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-slate-100 shadow-lg rounded-2xl p-6 z-40 flex flex-col gap-4 lg:hidden text-slate-800"
            >
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="font-semibold py-2 border-b border-slate-50">About Us</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="font-semibold py-2 border-b border-slate-50">Services</a>
              <a href="#facilities" onClick={() => setMobileMenuOpen(false)} className="font-semibold py-2 border-b border-slate-50">facilites</a>
              <a href="#members" onClick={() => setMobileMenuOpen(false)} className="font-semibold py-2">Membership</a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Center Text Block (Headline, Subtitle, Find Hospital Button) */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto my-auto relative z-20 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6 drop-shadow-sm"
          >
            Discover Hospitals, Access Care, &<br />Find Trusted Services Nearby
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-sm"
          >
            Search trusted hospitals for top-notch care and easy appointments<br />and find the best medical care near you in seconds!
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            onClick={() => document.getElementById("facilities")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-white text-slate-950 font-bold px-6 py-3 rounded-full flex items-center gap-3 hover:scale-102 active:scale-95 transition shadow-lg group mx-auto"
          >
            <span>Find Hospital</span>
            <span className="bg-slate-950 text-white rounded-full p-1">
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </motion.button>
        </div>

      </section>


    </div>
  </div>
  );
}
