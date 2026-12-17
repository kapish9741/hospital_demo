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

        {/* Doctor Group (Top Left Floating) */}
        <div className="absolute top-28 left-8 z-20 hidden lg:flex flex-col gap-3 max-w-[200px] text-left">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-1 flex -space-x-2 w-fit">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-white/80">
              <Image src="/doctor_avatar.png" alt="" width={32} height={32} className="object-cover" />
            </div>
            <div className="h-8 w-8 rounded-full overflow-hidden border border-white/80">
              <Image src="/doctor_avatar.png" alt="" width={32} height={32} className="object-cover" />
            </div>
            <div className="h-8 w-8 rounded-full overflow-hidden border border-white/80">
              <Image src="/doctor_avatar.png" alt="" width={32} height={32} className="object-cover" />
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-white/90 font-medium">
            We're committed to delivering a high-quality experience in a welcoming and supportive atmosphere.
          </p>
        </div>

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

        {/* Bottom Left: Satisfied Clients Card */}
        <div className="absolute bottom-6 left-8 z-20 hidden lg:block text-left">
          <div className="bg-white rounded-3xl p-4 shadow-lg flex flex-col gap-3 max-w-[240px]">
            <div className="bg-slate-50 border border-slate-100 rounded-full px-3 py-1 flex items-center gap-2 w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-bold text-slate-700 tracking-tight">25K+ SATISFIED CLIENT WITH US</span>
            </div>
            <div className="flex -space-x-2 pl-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full overflow-hidden border-2 border-white bg-slate-200 shadow-sm">
                  <Image src="/doctor_avatar.png" alt="" width={32} height={32} className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Right: Stacked Social Badges */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-2 items-end">
          {["instagram", "Twitter", "Facebook"].map((social) => (
            <a 
              key={social}
              href="#" 
              className="bg-white hover:bg-slate-50 text-slate-900 px-4 py-1.5 rounded-full text-xs font-semibold shadow-md transition whitespace-nowrap active:scale-95"
            >
              {social}
            </a>
          ))}
        </div>

        {/* Bottom Right: Get the App Pill */}
        <div className="absolute bottom-6 right-8 z-20 hidden lg:block">
          <div className="bg-white rounded-full px-5 py-2 flex items-center gap-4 shadow-lg border border-slate-100">
            <span className="text-xs font-semibold text-slate-900">Get the app</span>
            <div className="flex items-center gap-2">
              {/* Apple icon */}
              <svg className="h-4 w-4 fill-slate-900" viewBox="0 0 24 24">
                <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.34,0-1.77-.82-3.3-.82s-2,.8-3.3.82c-1.34,0-2.31-1.3-3.14-2.5C4.25,17,2.94,12.45,4.7,9.39c.87-1.52,2.43-2.48,4.12-2.51,1.28,0,2.5,1,3.29,1s1.78-.9,3.29-1a4.28,4.28,0,0,1,3.37,1.8A4.18,4.18,0,0,0,16.27,13a4.2,4.2,0,0,0,2.73,3.9A11.75,11.75,0,0,1,18.71,19.5M15.9,5.8a4.13,4.13,0,0,0,1-3A4.27,4.27,0,0,0,14,3.8,4.12,4.12,0,0,0,13,6.8a3.83,3.83,0,0,0,2.9-1" />
              </svg>
              {/* Google Play icon */}
              <svg className="h-4 w-4 fill-slate-900" viewBox="0 0 24 24">
                <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.5,12.15L17.87,12.97L16.55,12L17.87,11.33M3,3.5C3,3.17,3.15,3,3.45,3.15L21.45,11.35C21.75,11.5,21.75,11.85,21.45,12L3.45,20.2C3.15,20.35,3,20.17,3,19.85V3.5Z" />
              </svg>
              {/* Download Circle */}
              <span className="bg-slate-950 text-white rounded-full p-1.5">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
            </div>
          </div>
        </div>

      </section>


      {/* 3. Explore Options (Let's Grow Up) Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-50 px-3 py-1.5 rounded-full">Let's Grow Up</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mt-4 max-w-xl mx-auto leading-tight">
            Explore Options, About Websual, Your Health, Our Priority
          </h2>
        </div>

        {/* Three Columns Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: About Information */}
          <div className="md:col-span-4 bg-white border border-slate-100/80 rounded-3xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-300">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">About Us</span>
              <h3 className="text-xl font-bold text-slate-950 mt-4 mb-6 leading-snug">
                Websual is a trusted platform connecting patients with top hospitals across the country.
              </h3>
            </div>
            <button 
              onClick={handleBooking}
              className="bg-slate-950 hover:bg-slate-900 text-white rounded-full py-3 px-6 text-sm font-semibold flex items-center justify-between group transition active:scale-98 w-full mt-8"
            >
              <span>Learn More</span>
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Middle Column: Building Card (Overlay Design) */}
          <div className="md:col-span-4 rounded-3xl overflow-hidden relative min-h-[320px] shadow-sm group hover:shadow-md transition duration-300">
            <Image 
              src="/hospital_facade_1.png" 
              alt="Medical Center" 
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Dark bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent" />
            
            {/* Top Pin Badge */}
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1 text-[11px] font-semibold text-slate-800 shadow-sm">
              <MapPin className="h-3 w-3 text-red-500" />
              <span>NYC, United States</span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[11px] font-bold text-sky-400 uppercase tracking-widest">Featured Area</span>
              <p className="text-white font-semibold mt-1.5 leading-snug">
                A versatile facility offering a wide range of medical services.
              </p>
            </div>

            {/* Float Bottom Right Search Icon */}
            <div className="absolute bottom-4 right-4 h-9 w-9 rounded-full bg-white flex items-center justify-center text-slate-800 shadow-md">
              <Search className="h-4 w-4" />
            </div>
          </div>

          {/* Right Column: Building Card (Text below layout) */}
          <div className="md:col-span-4 bg-white border border-slate-100/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-300">
            <div className="rounded-2xl overflow-hidden relative aspect-[1.4/1] mb-6">
              <Image 
                src="/hospital_facade_2.png" 
                alt="Clinic Facility" 
                fill
                className="object-cover"
              />
              <div className="absolute top-3 left-3 bg-white/85 backdrop-blur-md rounded-full px-2.5 py-1 flex items-center gap-1 text-[10px] font-semibold text-slate-800 shadow-sm">
                <MapPin className="h-3 w-3 text-red-500" />
                <span>NYC, United States</span>
              </div>
            </div>

            <div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Explore the best place for healing, care, and recovery where compassionate medical excellence meets healthcare.
              </p>
              
              {/* Pagination Arrows */}
              <div className="flex items-center gap-2">
                <button className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition active:scale-95">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button className="h-8 w-8 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-900 transition active:scale-95">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 4. Discover Excellence Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 md:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Cards Layout */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Tabs Filter Badges */}
          <div className="md:col-span-12 flex flex-wrap gap-2">
            <div className="p-2 bg-sky-100 rounded-full text-sky-600">
              <Sun className="h-4 w-4" />
            </div>
            {["Clinic", "Pharmacy", "Hospital"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs font-semibold shadow-sm transition ${
                  activeTab === tab 
                    ? "bg-slate-950 text-white" 
                    : "bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Left Main Card (Comfortable Rooms) */}
          <div className="md:col-span-7 bg-sky-100/60 border border-sky-200/40 rounded-3xl p-6 flex flex-col justify-between min-h-[380px] shadow-sm">
            <div className="rounded-2xl overflow-hidden relative aspect-[1.6/1] mb-6 shadow-sm">
              <Image 
                src="/hospital_facade_1.png" 
                alt="Clinic Facility" 
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-950 mb-2">Comfortable rooms with excellent care</h4>
              <p className="text-slate-600 text-xs leading-normal mb-6">
                Multi-disciplinary medical clinics with space delivery system and a group of doctors with experience.
              </p>
              
              <div className="flex items-center justify-between">
                <button 
                  onClick={handleBooking}
                  className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-xs font-semibold rounded-full px-5 py-2.5 flex items-center gap-1 shadow-sm active:scale-95 transition"
                >
                  <span>See Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {/* Arrow pair */}
                <div className="flex items-center gap-1.5">
                  <button className="h-7 w-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-white transition">
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button className="h-7 w-7 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-900 transition">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Smaller Card (Comprehensive Services) */}
          <div className="md:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 flex flex-col justify-between min-h-[380px] shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-sky-50 rounded-2xl text-sky-500">
                <Sun className="h-5 w-5" />
              </div>
              <button className="h-9 w-9 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-900 transition">
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
            
            <div>
              <p className="text-slate-700 text-xs leading-relaxed font-semibold mb-6">
                Our top-tier medical facilities offer a comprehensive range of services, including advanced diagnostics, specialized treatment centers, and 24/7 emergency care.
              </p>
              
              <div className="rounded-2xl overflow-hidden relative aspect-[1.3/1] shadow-sm">
                <Image 
                  src="/hospital_facade_2.png" 
                  alt="Specialized Facility" 
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Headline */}
        <div className="lg:col-span-4 lg:pl-6">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-50 px-3 py-1.5 rounded-full">Excellence</span>
          <h3 className="text-4xl font-bold tracking-tight text-slate-950 mt-4 leading-[1.15]">
            Discover Excellence Featured Hospitals You Can Trust.
          </h3>
        </div>

      </section>


      {/* 5. Explore Our Facilities Section */}
      <section id="facilities" className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="bg-slate-100/70 border border-slate-200/30 rounded-[3rem] p-6 md:p-12 shadow-sm">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-white px-3 py-1.5 rounded-full shadow-sm">Facilities</span>
              <h2 className="text-3xl font-bold text-slate-950 mt-4">Explore Our Facilities</h2>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2 border border-slate-200 shadow-sm flex-1 md:flex-none">
                <Search className="h-4 w-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search here..." 
                  className="bg-transparent border-none outline-none text-xs text-slate-700 w-full md:w-48 placeholder:text-slate-400"
                />
              </div>
              <button className="bg-slate-950 hover:bg-slate-900 text-white rounded-full text-xs font-semibold px-5 py-2.5 flex items-center gap-1.5 shadow-sm active:scale-95 transition">
                <span>View All</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Emergency Care */}
            <div className="rounded-3xl overflow-hidden relative aspect-[0.75/1] shadow-sm group">
              <Image 
                src="/emergency_care.png" 
                alt="Emergency Care" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
              <div className="absolute top-4 left-4 bg-sky-500 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full shadow-sm">
                Emergency Care
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-white font-semibold text-sm leading-snug">
                  Emergency Care: 24/7 ambulance
                </h4>
              </div>
            </div>

            {/* Card 2: Specialized Care */}
            <div className="rounded-3xl overflow-hidden relative aspect-[0.75/1] shadow-sm group">
              <Image 
                src="/medical_testing.png" 
                alt="Specialized Care" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
              <div className="absolute top-4 left-4 bg-sky-500 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full shadow-sm">
                Outpatient Care
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-white font-semibold text-sm leading-snug">
                  Comfortable rooms with excellent care
                </h4>
              </div>
            </div>

            {/* Card 3: Inpatient Services */}
            <div className="rounded-3xl overflow-hidden relative aspect-[0.75/1] shadow-sm group">
              <Image 
                src="/inpatient_room.png" 
                alt="Inpatient Services" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
              <div className="absolute top-4 left-4 bg-slate-700/80 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full shadow-sm">
                Inpatient Services
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-bold text-sky-400 flex items-center gap-1 mb-1">
                  <Play className="h-3 w-3 fill-sky-400" /> View Tour
                </span>
                <h4 className="text-white font-semibold text-sm leading-snug">
                  Advanced medical testing and imaging
                </h4>
              </div>
              
              {/* Expand/Play icon float top right */}
              <div className="absolute bottom-6 right-6 h-8 w-8 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-md">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Card 4: Pharmacy */}
            <div className="rounded-3xl overflow-hidden relative aspect-[0.75/1] shadow-sm group">
              <Image 
                src="/pharmacy_facade.png" 
                alt="Pharmacy Store" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
              <div className="absolute top-4 left-4 bg-slate-700/80 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full shadow-sm">
                Pharmacy & Care
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-white font-semibold text-sm leading-snug">
                  On-site pharmacy with prescription options
                </h4>
              </div>
            </div>

          </div>

          {/* Footer of Facilities card */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12 border-t border-slate-200/50 pt-8">
            <div className="flex items-center gap-2">
              <button className="h-9 w-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 shadow-sm active:scale-95 transition">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button className="h-9 w-9 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-900 shadow-sm active:scale-95 transition">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            
            <p className="text-slate-500 text-xs text-center md:text-right max-w-md leading-relaxed">
              Book an appointment for personalized consultations, specialized treatments, or routine checkups, and take a step towards better health.
            </p>
          </div>

        </div>
      </section>


      {/* 6. Nearby Hospitals Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-50 px-3 py-1.5 rounded-full">Explore Hospital</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mt-4 mb-4">
            Nearby Hospitals here, Trusted Care Made Easy, Explore!
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Find top-tier hospitals around you with ease and access key healthcare services tailored to your needs.
          </p>
          <button 
            onClick={handleBooking}
            className="bg-slate-950 text-white rounded-full px-6 py-3 font-semibold text-xs flex items-center gap-1.5 hover:bg-slate-900 transition mx-auto group active:scale-95 shadow-sm"
          >
            <span>Get started</span>
            <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">Search is updated in real time.</p>
        </div>

        {/* Grayscale partner logos */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-45 grayscale mb-20">
          <div className="text-sm font-bold tracking-wider">Dropbox</div>
          <div className="text-sm font-bold tracking-wider">Oculus</div>
          <div className="text-sm font-bold tracking-wider">airbnb</div>
          <div className="text-sm font-bold tracking-wider">amazon</div>
          <div className="text-sm font-bold tracking-wider">Google</div>
          <div className="text-sm font-bold tracking-wider">Figma</div>
        </div>

        {/* Collage/Grid of Hospital Photos with Affiliate CTA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          
          {/* Hospital Image 1 */}
          <div className="rounded-2xl overflow-hidden relative aspect-square shadow-sm">
            <Image src="/hospital_facade_1.png" alt="" fill className="object-cover" />
          </div>

          {/* Hospital Image 2 */}
          <div className="rounded-2xl overflow-hidden relative aspect-square shadow-sm lg:-translate-y-6 hidden sm:block">
            <Image src="/hospital_facade_2.png" alt="" fill className="object-cover" />
          </div>

          {/* Center Black CTA Card */}
          <div className="bg-slate-950 text-white rounded-2xl p-6 aspect-square flex flex-col justify-between shadow-md lg:-translate-y-2">
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Community</span>
            <div>
              <h4 className="font-bold text-lg leading-tight mb-2">Join our community of affiliates.</h4>
              <p className="text-slate-400 text-xs select-all hover:underline">support@websual.com</p>
            </div>
            <button 
              onClick={() => alert("Redirecting to Affiliate Form...")}
              className="bg-white text-slate-950 h-8 w-8 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Hospital Image 4 */}
          <div className="rounded-2xl overflow-hidden relative aspect-square shadow-sm lg:-translate-y-6 hidden lg:block">
            <Image src="/hospital_facade_1.png" alt="" fill className="object-cover" />
          </div>

          {/* Hospital Image 5 */}
          <div className="rounded-2xl overflow-hidden relative aspect-square shadow-sm hidden lg:block">
            <Image src="/hospital_facade_2.png" alt="" fill className="object-cover" />
          </div>

        </div>
      </section>


      {/* 7. Testimonial Section */}
      <section id="doctors" className="max-w-7xl mx-auto px-4 md:px-6 py-20 relative overflow-hidden flex flex-col items-center">
        
        {/* Subtle background circles for testimonials */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-dashed border-slate-200/80 rounded-full -z-10 flex items-center justify-center">
          <div className="w-[450px] h-[450px] border border-dashed border-slate-200/50 rounded-full flex items-center justify-center">
            <div className="w-[300px] h-[300px] border border-dashed border-slate-200/30 rounded-full" />
          </div>
        </div>

        {/* Small floating hospital thumbnails around the circles */}
        <div className="absolute top-12 left-12 md:left-24 h-16 w-16 rounded-2xl overflow-hidden border border-white shadow-md hidden sm:block">
          <Image src="/hospital_facade_1.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute bottom-12 right-12 md:right-24 h-20 w-20 rounded-2xl overflow-hidden border border-white shadow-md hidden sm:block">
          <Image src="/hospital_facade_2.png" alt="" fill className="object-cover" />
        </div>

        <div className="text-center max-w-3xl z-10">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-50 px-3 py-1.5 rounded-full">Testimonials</span>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              <span className="text-4xl text-sky-400 block font-serif">“</span>
              <p className="text-slate-800 text-lg sm:text-2xl font-semibold tracking-normal leading-relaxed mb-8 px-4">
                {testimonials[testimonialIndex].quote}
              </p>
              
              <div className="flex items-center justify-center gap-3">
                <div className="h-10 w-10 rounded-full overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                  <Image 
                    src={testimonials[testimonialIndex].image} 
                    alt={testimonials[testimonialIndex].author} 
                    width={40} 
                    height={40}
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-900">{testimonials[testimonialIndex].author}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{testimonials[testimonialIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Sliders Dots Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setTestimonialIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  testimonialIndex === idx ? "w-6 bg-slate-900" : "w-1.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </section>


      {/* 8. Footer */}
      <footer className="bg-white border-t border-slate-100/60 pt-16 pb-8 relative overflow-hidden">
        
        {/* Giant Outlined Typography Background */}
        <div className="absolute bottom-16 left-0 right-0 text-center pointer-events-none select-none overflow-hidden h-36 flex items-center justify-center">
          <span 
            className="font-black text-[9vw] uppercase tracking-widest text-slate-100/70"
            style={{
              WebkitTextStroke: "1px #e2e8f0",
              color: "transparent",
            }}
          >
            Websual - Contact
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            
            {/* Logo in Footer */}
            <div className="flex items-center gap-2 font-bold text-lg text-slate-950 mb-6">
              <div className="p-1 bg-sky-500 rounded-full text-white">
                <Sun className="h-4 w-4 fill-white" />
              </div>
              <span>Websual</span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-8 text-xs font-semibold text-slate-600 mb-6">
              <a href="#about" className="hover:text-sky-600 transition">About Us</a>
              <a href="#faq" className="hover:text-sky-600 transition">FAQ</a>
              <a href="#contact" className="hover:text-sky-600 transition">Contact us</a>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-xs max-w-xl mb-12 leading-relaxed">
              Our top-tier medical facilities offer a comprehensive range of services, including advanced diagnostics, specialized treatment centers, and 24/7 emergency care.
            </p>

            {/* Contacts & Copyright */}
            <div className="w-full border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
              
              <div className="flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-700">Phone: +1 234 567 890</span>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-slate-800 transition">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#" className="hover:text-slate-800 transition">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </a>
                <a href="#" className="hover:text-slate-800 transition">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>

              <p>© 2026 Websual Health. All Rights Reserved.</p>
            </div>

          </div>
        </div>
      </footer>
    </div>
  </div>
  );
}
