import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import {
  Car, UserCheck, MapPin, Zap, Star, Shield, ChevronRight, ChevronDown,
  TrendingUp, Users, Clock, Award, ArrowRight, Play, Briefcase,
  Smartphone, CreditCard, Navigation, CheckCircle, IndianRupee,
  BarChart3, Truck, Menu, X
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: (role?: string) => void;
}

const stats = [
  { label: "Active Drivers", value: "48,200+", icon: UserCheck, color: "#3B82F6" },
  { label: "Cities Covered", value: "120+", icon: MapPin, color: "#10B981" },
  { label: "Rides Completed", value: "2.4M+", icon: Car, color: "#F59E0B" },
  { label: "Avg Rating", value: "4.92★", icon: Star, color: "#8B5CF6" },
];

const services = [
  {
    id: "driver",
    title: "Hire a Driver",
    subtitle: "Professional chauffeurs, 24/7",
    description: "Trained, verified, and background-checked drivers available for local trips, outstation travel, or long-term assignments.",
    icon: UserCheck,
    gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
    bgGlow: "#3B82F6",
    features: ["Background Verified", "GST Invoice", "Cancel Anytime", "Manual & Automatic"],
    price: "From ₹299/hr",
    view: "hire-driver",
  },
  {
    id: "rent",
    title: "Rent a Vehicle",
    subtitle: "Premium fleet, zero deposit",
    description: "Hatchbacks to luxury SUVs, bikes to scooters — hourly, daily, weekly or monthly. Self-drive or with driver.",
    icon: Car,
    gradient: "linear-gradient(135deg, #4C1D95, #7C3AED)",
    bgGlow: "#8B5CF6",
    features: ["Zero Deposit", "Insured Fleet", "24/7 Roadside", "All Fuel Types"],
    price: "From ₹799/day",
    view: "rent-vehicle",
  },
  {
    id: "cab",
    title: "Book a Cab",
    subtitle: "AI-optimised, instant ride",
    description: "Real-time ride hailing with AI-optimised routing, dynamic pricing, and route pooling for the best fare.",
    icon: Navigation,
    gradient: "linear-gradient(135deg, #065F46, #10B981)",
    bgGlow: "#10B981",
    features: ["Instant Booking", "AI Pricing", "Route Pooling", "Live Tracking"],
    price: "From ₹49/ride",
    view: "book-cab",
  },
];

const steps = [
  { step: "01", title: "Sign Up", desc: "Create your account in under 60 seconds using your mobile number or Google.", icon: Smartphone, color: "#3B82F6" },
  { step: "02", title: "Verify KYC", desc: "Upload your Aadhaar & PAN. AI-powered verification completes in minutes.", icon: Shield, color: "#8B5CF6" },
  { step: "03", title: "Book Service", desc: "Choose a driver, vehicle, or cab. Set pickup, drop, and schedule.", icon: Car, color: "#F59E0B" },
  { step: "04", title: "Ride & Pay", desc: "Track in real time. Pay via UPI, card, or DriveMate Wallet.", icon: CreditCard, color: "#10B981" },
];

const testimonials = [
  { name: "Priya Menon", role: "Startup Founder, Bangalore", text: "I use DriveMate to hire my monthly driver. The KYC verification gives me confidence and the app is beautiful — reminds me of Tesla's interface.", rating: 5, avatar: "PM", color: "#3B82F6" },
  { name: "Rahul Sharma", role: "Fleet Owner, Delhi", text: "Listed 12 vehicles in 20 minutes. Revenue went up 43% in the first month. The analytics dashboard is exceptional.", rating: 5, avatar: "RS", color: "#10B981" },
  { name: "Ananya Krishnan", role: "Professional Driver, Chennai", text: "DriveMate gives me 3x more bookings. The Driver Dashboard and risk score help me improve every single day.", rating: 5, avatar: "AK", color: "#F59E0B" },
];

const driverBenefits = [
  { icon: IndianRupee, label: "Earn ₹40,000–₹80,000/month", color: "#10B981" },
  { icon: Shield, label: "Insurance & accident cover", color: "#3B82F6" },
  { icon: BarChart3, label: "AI-optimised trip matching", color: "#8B5CF6" },
  { icon: Award, label: "Monthly performance bonuses", color: "#F59E0B" },
  { icon: Clock, label: "Flexible working hours", color: "#EC4899" },
  { icon: Users, label: "Driver partner community", color: "#14B8A6" },
];

const ownerBenefits = [
  { icon: TrendingUp, label: "Up to 43% revenue increase", color: "#10B981" },
  { icon: BarChart3, label: "Real-time fleet analytics", color: "#3B82F6" },
  { icon: Shield, label: "Full insurance & KYC on drivers", color: "#8B5CF6" },
  { icon: CreditCard, label: "Weekly automated payouts", color: "#F59E0B" },
  { icon: Car, label: "Manage unlimited vehicles", color: "#EC4899" },
  { icon: Zap, label: "AI pricing maximises earnings", color: "#14B8A6" },
];

const vehicleTypes = ["Hatchback", "Sedan", "SUV", "Luxury", "Bike", "Scooter"];

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<"customer" | "driver" | "owner">("customer");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredTestimonial, setHoveredTestimonial] = useState<number | null>(null);
  const [vehicleIdx, setVehicleIdx] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => setVehicleIdx(i => (i + 1) % vehicleTypes.length), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B192C] text-white overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50"
        style={{ background: "rgba(11, 25, 44, 0.9)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(59,130,246,0.12)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 4px 12px rgba(59,130,246,0.4)" }}>
              <Car className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.03em" }}>
              Drive<span style={{ color: "#60A5FA" }}>Mate</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Services", "For Drivers", "For Owners", "Pricing", "About"].map(item => (
              <button key={item} className="text-sm font-medium transition-colors"
                style={{ color: "rgba(147,197,253,0.6)" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "white"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "rgba(147,197,253,0.6)"}>
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden md:block text-sm px-4 py-2 rounded-xl font-medium"
              style={{ color: "rgba(147,197,253,0.6)" }}>
              Login
            </button>
            <motion.button onClick={() => onGetStarted()}
              className="text-sm px-5 py-2.5 rounded-xl font-bold text-white"
              style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 0 20px rgba(59,130,246,0.3)" }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59,130,246,0.5)" }}>
              Get Started
            </motion.button>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)`,
              backgroundSize: "56px 56px"
            }} />

          {/* Gradient orbs */}
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ top: "15%", left: "10%", width: 500, height: 500, background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ bottom: "10%", right: "5%", width: 400, height: 400, background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, delay: 3 }}
          />

          {/* Road lines */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px opacity-20"
              style={{
                top: `${20 + i * 15}%`,
                left: 0,
                right: 0,
                background: `linear-gradient(90deg, transparent 0%, rgba(59,130,246,${0.4 + i * 0.05}) 30%, rgba(59,130,246,${0.4 + i * 0.05}) 70%, transparent 100%)`,
              }}
              animate={{ x: ["-10%", "10%", "-10%"] }}
              transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          {/* Moving vehicle dots */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`v-${i}`}
              className="absolute rounded-full pointer-events-none"
              style={{
                top: `${18 + i * 9}%`,
                width: i % 3 === 0 ? 6 : 4,
                height: i % 3 === 0 ? 6 : 4,
                background: ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899"][i % 5],
                boxShadow: `0 0 ${i % 3 === 0 ? 10 : 6}px ${["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899"][i % 5]}`,
              }}
              animate={{ x: i % 2 === 0 ? ["-5vw", "105vw"] : ["105vw", "-5vw"] }}
              transition={{ duration: 10 + i * 2.5, repeat: Infinity, ease: "linear", delay: i * 1.2 }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-semibold text-blue-300">India's #1 Unified Mobility OS</span>
              <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                style={{ background: "rgba(16,185,129,0.15)", color: "#10B981" }}>NEW</span>
            </motion.div>

            <h1 className="mb-6 leading-none" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(44px, 6.5vw, 84px)", letterSpacing: "-0.04em" }}>
              One App.
              <br />
              <motion.span
                style={{
                  background: "linear-gradient(135deg, #93C5FD 0%, #60A5FA 30%, #3B82F6 60%, #818CF8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block"
                }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                Every Ride.
              </motion.span>
            </h1>

            <p className="mb-4 text-lg leading-relaxed" style={{ color: "rgba(147,197,253,0.65)", maxWidth: 480 }}>
              Rent Vehicles, Hire Drivers, Book Cabs — All From One Platform.
              India's most advanced mobility OS, powered by AI.
            </p>

            {/* Rotating vehicle type pill */}
            <div className="flex items-center gap-2 mb-8">
              <span className="text-sm" style={{ color: "rgba(147,197,253,0.4)" }}>Available in:</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={vehicleIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-sm px-3 py-1 rounded-full font-semibold"
                  style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)" }}>
                  {vehicleTypes[vehicleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap gap-4 mb-10">
              <motion.button onClick={() => onGetStarted()}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-bold text-base"
                style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 0 40px rgba(59,130,246,0.4)" }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(59,130,246,0.5)" }}>
                Get Started Free <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button onClick={() => onGetStarted("driver")}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-base"
                style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#10B981" }}
                whileHover={{ scale: 1.05, background: "rgba(16,185,129,0.15)" }}>
                <UserCheck className="w-5 h-5" /> Become Driver
              </motion.button>
              <motion.button onClick={() => onGetStarted("owner")}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-base"
                style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#F59E0B" }}
                whileHover={{ scale: 1.05, background: "rgba(245,158,11,0.15)" }}>
                <Car className="w-5 h-5" /> Become Owner
              </motion.button>
            </div>

            <div className="flex items-center gap-6">
              {["200K+ Users", "4.9★ Rating", "ISO Certified", "120 Cities"].map(badge => (
                <div key={badge} className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-xs font-medium" style={{ color: "rgba(147,197,253,0.5)" }}>{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — floating stats + 3D car visual */}
          <motion.div
            className="hidden lg:block relative h-[540px]"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            {/* Central orb */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-72 h-72">
                {/* Outer rings */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid rgba(59,130,246,${0.15 - i * 0.04})`, margin: `-${i * 20}px` }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
                  />
                ))}

                {/* Central card */}
                <div className="absolute inset-8 rounded-3xl flex items-center justify-center flex-col"
                  style={{
                    background: "radial-gradient(circle at 40% 35%, rgba(59,130,246,0.25), rgba(11,25,44,0.9))",
                    border: "1px solid rgba(59,130,246,0.25)",
                    boxShadow: "0 0 80px rgba(59,130,246,0.15), inset 0 0 60px rgba(59,130,246,0.05)"
                  }}>
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                    <Car className="w-20 h-20 text-blue-400" style={{ filter: "drop-shadow(0 0 24px #3B82F6)" }} />
                  </motion.div>
                  <div className="text-xs font-semibold mt-2 text-blue-300/40" style={{ letterSpacing: "0.15em", fontFamily: "'JetBrains Mono', monospace" }}>
                    DRIVEMATE OS
                  </div>
                </div>

                {/* Orbiting dots */}
                {[0, 90, 180, 270].map((angle, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      background: ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"][i],
                      boxShadow: `0 0 8px ${["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"][i]}`,
                      top: "50%",
                      left: "50%",
                      marginTop: -6,
                      marginLeft: -6,
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    style2={{
                      transform: `rotate(${angle}deg) translateX(140px)`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Floating stat cards */}
            {[
              { ...stats[0], pos: { top: "2%", left: "-8%" } },
              { ...stats[1], pos: { top: "2%", right: "-8%" } },
              { ...stats[2], pos: { bottom: "12%", left: "-10%" } },
              { ...stats[3], pos: { bottom: "12%", right: "-10%" } },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="absolute px-4 py-3 rounded-2xl"
                style={{
                  ...stat.pos,
                  background: "rgba(17,28,46,0.95)",
                  border: `1px solid ${stat.color}25`,
                  backdropFilter: "blur(12px)",
                  boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px ${stat.color}15`,
                  minWidth: 160,
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${stat.color}18` }}>
                    <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                  </div>
                  <div>
                    <div className="text-lg font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stat.value}</div>
                    <div className="text-xs" style={{ color: "rgba(147,197,253,0.45)" }}>{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Live pulse rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                animate={{ scale: [1, 1.6 + i * 0.2], opacity: [0.25, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: i * 1.1, ease: "easeOut" }}
              >
                <div className="w-40 h-40 rounded-full" style={{ border: "1px solid rgba(59,130,246,0.5)" }} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs" style={{ color: "rgba(147,197,253,0.3)" }}>Scroll to explore</span>
              <div className="w-6 h-10 rounded-full flex justify-center pt-2"
                style={{ border: "1px solid rgba(59,130,246,0.2)" }}>
                <div className="w-1 h-3 rounded-full" style={{ background: "rgba(96,165,250,0.5)" }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Role tabs */}
      <section className="py-8 px-6 sticky top-[72px] z-30" style={{ background: "rgba(11,25,44,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          {[
            { key: "customer", label: "I'm a Customer", icon: Users },
            { key: "driver", label: "I'm a Driver", icon: UserCheck },
            { key: "owner", label: "I'm a Fleet Owner", icon: Car },
          ].map(({ key, label, icon: Icon }) => (
            <motion.button
              key={key}
              onClick={() => setActiveSection(key as typeof activeSection)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all"
              style={{
                background: activeSection === key
                  ? key === "customer" ? "rgba(59,130,246,0.2)" : key === "driver" ? "rgba(16,185,129,0.2)" : "rgba(245,158,11,0.2)"
                  : "rgba(17,28,46,0.8)",
                border: `1px solid ${activeSection === key
                  ? key === "customer" ? "rgba(59,130,246,0.45)" : key === "driver" ? "rgba(16,185,129,0.4)" : "rgba(245,158,11,0.35)"
                  : "rgba(59,130,246,0.12)"}`,
                color: activeSection === key
                  ? key === "customer" ? "#60A5FA" : key === "driver" ? "#10B981" : "#F59E0B"
                  : "rgba(147,197,253,0.45)"
              }}
              whileHover={{ scale: 1.03 }}
            >
              <Icon className="w-4 h-4" /> {label}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-blue-300">Three Services. Infinite Possibilities.</span>
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Everything Mobility,
              <br /><span style={{ color: "#60A5FA" }}>One Platform</span>
            </h2>
            <p className="text-base max-w-lg mx-auto" style={{ color: "rgba(147,197,253,0.5)" }}>
              Book instantly or schedule in advance. Transparent pricing. Zero hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                className="relative rounded-3xl p-8 cursor-pointer overflow-hidden group"
                style={{
                  background: "rgba(17,28,46,0.8)",
                  border: `1px solid ${hoveredService === i ? service.bgGlow + "45" : "rgba(59,130,246,0.12)"}`,
                  boxShadow: hoveredService === i ? `0 24px 64px ${service.bgGlow}20` : "none",
                }}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* BG gradient */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-8 transition-opacity duration-700 rounded-3xl"
                  style={{ background: service.gradient }} />

                {/* Glow dot top right */}
                <div className="absolute top-6 right-6 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: service.bgGlow, boxShadow: `0 0 12px ${service.bgGlow}` }} />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-7"
                    style={{ background: service.gradient, boxShadow: `0 8px 24px ${service.bgGlow}40` }}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: service.bgGlow }}>
                    {service.subtitle}
                  </div>
                  <h3 className="text-2xl font-black mb-3 text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.02em" }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(147,197,253,0.55)" }}>{service.description}</p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {service.features.map(f => (
                      <span key={f} className="text-xs px-3 py-1.5 rounded-full font-semibold"
                        style={{ background: `${service.bgGlow}12`, color: service.bgGlow, border: `1px solid ${service.bgGlow}28` }}>
                        ✓ {f}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-5"
                    style={{ borderTop: `1px solid ${service.bgGlow}15` }}>
                    <span className="text-xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: service.bgGlow }}>
                      {service.price}
                    </span>
                    <motion.button onClick={() => onGetStarted()}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold"
                      style={{ background: `${service.bgGlow}18`, color: service.bgGlow, border: `1px solid ${service.bgGlow}30` }}
                      whileHover={{ scale: 1.05 }}>
                      Book Now <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Drivers / Owners */}
      <AnimatePresence mode="wait">
        {activeSection !== "customer" && (
          <motion.section
            key={activeSection}
            className="py-24 px-6"
            style={{ background: "rgba(17,28,46,0.5)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                    style={{
                      background: activeSection === "driver" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                      border: activeSection === "driver" ? "1px solid rgba(16,185,129,0.25)" : "1px solid rgba(245,158,11,0.25)"
                    }}>
                    {activeSection === "driver" ? <UserCheck className="w-4 h-4 text-emerald-400" /> : <Car className="w-4 h-4 text-amber-400" />}
                    <span className="text-sm font-semibold"
                      style={{ color: activeSection === "driver" ? "#10B981" : "#F59E0B" }}>
                      {activeSection === "driver" ? "For Driver Partners" : "For Fleet Owners"}
                    </span>
                  </div>
                  <h2 className="mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px, 4vw, 46px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
                    {activeSection === "driver"
                      ? <>Earn up to <span style={{ color: "#10B981" }}>₹80,000/month</span><br />as a DriveMate Driver</>
                      : <>Maximise your fleet's <span style={{ color: "#F59E0B" }}>revenue by 43%</span><br />with DriveMate</>}
                  </h2>
                  <p className="text-base mb-8 leading-relaxed" style={{ color: "rgba(147,197,253,0.55)" }}>
                    {activeSection === "driver"
                      ? "Join 48,000+ verified driver partners across India. Flexible hours, AI-matched trips, and guaranteed weekly payouts."
                      : "List your vehicles in minutes and access 200K+ customers across 120 cities. Real-time analytics, automated payouts, and full insurance coverage."}
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {(activeSection === "driver" ? driverBenefits : ownerBenefits).map(b => (
                      <div key={b.label} className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${b.color}15` }}>
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: `${b.color}15` }}>
                          <b.icon className="w-4 h-4" style={{ color: b.color }} />
                        </div>
                        <span className="text-xs font-semibold text-blue-100">{b.label}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    onClick={() => onGetStarted(activeSection)}
                    className="flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base"
                    style={{
                      background: activeSection === "driver"
                        ? "linear-gradient(135deg, #10B981, #059669)"
                        : "linear-gradient(135deg, #F59E0B, #D97706)",
                      boxShadow: `0 0 40px ${activeSection === "driver" ? "rgba(16,185,129,0.4)" : "rgba(245,158,11,0.4)"}`
                    }}
                    whileHover={{ scale: 1.05 }}>
                    {activeSection === "driver" ? "Start Earning Today" : "List Your Fleet"} <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Visual */}
                <div className="relative">
                  <div className="rounded-3xl p-8"
                    style={{
                      background: "rgba(17,28,46,0.9)",
                      border: `1px solid ${activeSection === "driver" ? "rgba(16,185,129,0.2)" : "rgba(245,158,11,0.2)"}`,
                      boxShadow: `0 24px 80px rgba(0,0,0,0.5)`
                    }}>
                    {activeSection === "driver" ? (
                      <>
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <div className="text-xs text-emerald-400 font-semibold mb-0.5">THIS WEEK</div>
                            <div className="text-3xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>₹14,280</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-blue-400/40 mb-0.5">Trips</div>
                            <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>68</div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          {[
                            { day: "Mon", earn: "₹1,920", trips: 9, pct: 70 },
                            { day: "Tue", earn: "₹2,380", trips: 11, pct: 88 },
                            { day: "Wed", earn: "₹1,640", trips: 8, pct: 60 },
                            { day: "Thu", earn: "₹2,880", trips: 13, pct: 100 },
                            { day: "Fri", earn: "₹3,200", trips: 15, pct: 100 },
                          ].map(d => (
                            <div key={d.day} className="flex items-center gap-3">
                              <span className="text-xs font-mono w-8 text-blue-400/40">{d.day}</span>
                              <div className="flex-1 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                                <motion.div className="h-full rounded-full" style={{ background: "linear-gradient(90deg, #10B981, #059669)" }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${d.pct}%` }}
                                  transition={{ duration: 1, delay: 0.2 }} />
                              </div>
                              <span className="text-xs font-semibold text-white w-16 text-right">{d.earn}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <div className="text-xs text-amber-400 font-semibold mb-0.5">FLEET REVENUE</div>
                            <div className="text-3xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>₹84,200</div>
                            <div className="text-xs text-emerald-400 mt-0.5">+43% vs last month</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-blue-400/40 mb-0.5">Vehicles</div>
                            <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>12</div>
                            <div className="text-xs text-emerald-400">10 active</div>
                          </div>
                        </div>
                        {["Innova Crysta", "Swift Dzire", "Hyundai Creta", "Maruti Ertiga"].map((v, vi) => (
                          <div key={v} className="flex items-center gap-3 mb-3">
                            <Car className="w-4 h-4 text-amber-400/60 flex-shrink-0" />
                            <span className="text-sm text-blue-100 flex-1">{v}</span>
                            <div className="w-20 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                              <div className="h-full rounded-full" style={{ width: `${[82, 74, 68, 91][vi]}%`, background: "#F59E0B" }} />
                            </div>
                            <span className="text-xs font-semibold text-amber-400 w-10 text-right">{[82, 74, 68, 91][vi]}%</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* How It Works */}
      <section className="py-24 px-6" style={{ background: "rgba(17,28,46,0.4)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Up and running in <span style={{ color: "#60A5FA" }}>4 steps</span>
            </h2>
            <p className="text-base" style={{ color: "rgba(147,197,253,0.5)" }}>From download to first ride in under 5 minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), rgba(59,130,246,0.3), transparent)" }} />

            {steps.map((step, i) => (
              <motion.div key={step.step} className="text-center relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                viewport={{ once: true }}>
                <div className="relative inline-flex w-28 h-28 rounded-3xl items-center justify-center mb-6 mx-auto"
                  style={{
                    background: `${step.color}10`,
                    border: `1px solid ${step.color}30`,
                    boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px ${step.color}10`
                  }}>
                  <step.icon className="w-11 h-11" style={{ color: step.color }} />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black"
                    style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`, color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {step.step.slice(-1)}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(147,197,253,0.5)" }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Pricing Engine */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)" }}>
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="text-sm font-semibold text-violet-300">AI-Powered Pricing Engine</span>
            </div>
            <h2 className="mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Dynamic pricing that's <br /><span style={{ color: "#C4B5FD" }}>always fair</span>
            </h2>
            <p className="text-base mb-8 leading-relaxed" style={{ color: "rgba(147,197,253,0.55)" }}>
              Our proprietary AI analyses 40+ real-time signals — traffic, demand, weather, events, fuel costs — to generate pricing fair to both riders and drivers.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Data Points Analysed", value: "40+", icon: TrendingUp, color: "#8B5CF6" },
                { label: "Price Updates/min", value: "1,200", icon: Zap, color: "#3B82F6" },
                { label: "Savings vs Surge", value: "23%", icon: Award, color: "#10B981" },
                { label: "Driver Satisfaction", value: "94%", icon: Users, color: "#F59E0B" },
              ].map(m => (
                <div key={m.label} className="p-4 rounded-2xl"
                  style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${m.color}20` }}>
                  <m.icon className="w-5 h-5 mb-2" style={{ color: m.color }} />
                  <div className="text-2xl font-black text-white mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{m.value}</div>
                  <div className="text-xs" style={{ color: "rgba(147,197,253,0.4)" }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-8 relative overflow-hidden"
            style={{
              background: "rgba(17,28,46,0.9)",
              border: "1px solid rgba(139,92,246,0.2)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)"
            }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs text-violet-400 font-semibold tracking-wider uppercase mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>LIVE AI PRICING</div>
                <div className="text-4xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  ₹249<span className="text-xl text-blue-300/50 font-medium">/ride</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)" }}>
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-bold">LIVE</span>
              </div>
            </div>

            {/* Animated bars */}
            <div className="flex items-end gap-1.5 h-32 mb-5">
              {[65, 72, 58, 85, 93, 70, 62, 88, 75, 80, 67, 91, 78, 84, 69].map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    background: i >= 9 && i <= 11 ? "linear-gradient(180deg, #8B5CF6, #3B82F6)" : "rgba(59,130,246,0.15)",
                    height: `${h}%`,
                  }}
                  animate={{ height: [`${h}%`, `${h + (Math.random() * 12 - 6)}%`, `${h}%`] }}
                  transition={{ duration: 2 + i * 0.15, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Traffic", val: "Low", color: "#10B981" },
                { label: "Demand", val: "High", color: "#F59E0B" },
                { label: "Weather", val: "Clear", color: "#3B82F6" },
              ].map(tag => (
                <div key={tag.label} className="text-center py-2.5 rounded-xl"
                  style={{ background: `${tag.color}10`, border: `1px solid ${tag.color}20` }}>
                  <div className="text-xs font-bold" style={{ color: tag.color }}>{tag.val}</div>
                  <div className="text-xs" style={{ color: "rgba(147,197,253,0.4)" }}>{tag.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6" style={{ background: "rgba(17,28,46,0.4)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Loved by <span style={{ color: "#60A5FA" }}>200,000+ users</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name}
                className="p-7 rounded-3xl cursor-pointer relative overflow-hidden"
                style={{
                  background: "rgba(17,28,46,0.8)",
                  border: hoveredTestimonial === i ? `1px solid ${t.color}40` : "1px solid rgba(59,130,246,0.12)",
                  boxShadow: hoveredTestimonial === i ? `0 20px 60px ${t.color}15` : "none",
                }}
                onMouseEnter={() => setHoveredTestimonial(i)}
                onMouseLeave={() => setHoveredTestimonial(null)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}>
                <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-5"
                  style={{ background: t.color }} />
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(147,197,253,0.75)" }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-sm font-bold"
                    style={{ background: `${t.color}20`, border: `1px solid ${t.color}35`, color: t.color, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: "rgba(147,197,253,0.4)" }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="rounded-3xl p-16 relative overflow-hidden text-center"
            style={{
              background: "linear-gradient(135deg, rgba(30,58,138,0.7), rgba(59,130,246,0.25))",
              border: "1px solid rgba(59,130,246,0.3)",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10"
                style={{ background: "radial-gradient(circle, #3B82F6, transparent)" }} />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10"
                style={{ background: "radial-gradient(circle, #8B5CF6, transparent)" }} />
            </div>
            <div className="relative z-10">
              <h2 className="mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
                Ready to move smarter?
              </h2>
              <p className="text-base mb-10" style={{ color: "rgba(147,197,253,0.6)" }}>
                Join 200,000+ users across 120 Indian cities.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <motion.button onClick={() => onGetStarted()}
                  className="flex items-center gap-2.5 px-10 py-4 rounded-2xl text-white font-bold text-base"
                  style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 0 50px rgba(59,130,246,0.5)" }}
                  whileHover={{ scale: 1.05 }}>
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button onClick={() => onGetStarted("driver")}
                  className="flex items-center gap-2.5 px-10 py-4 rounded-2xl font-bold text-base"
                  style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)", color: "#10B981" }}
                  whileHover={{ scale: 1.05 }}>
                  <UserCheck className="w-5 h-5" /> Become a Driver Partner
                </motion.button>
                <motion.button onClick={() => onGetStarted("owner")}
                  className="flex items-center gap-2.5 px-10 py-4 rounded-2xl font-bold text-base"
                  style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#F59E0B" }}
                  whileHover={{ scale: 1.05 }}>
                  <Truck className="w-5 h-5" /> List Your Fleet
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14 px-6" style={{ borderTop: "1px solid rgba(59,130,246,0.1)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)" }}>
                  <Car className="w-5 h-5 text-white" />
                </div>
                <span className="font-black text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Drive<span style={{ color: "#60A5FA" }}>Mate</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(147,197,253,0.4)" }}>
                India's Unified Mobility Operating System. Rent. Hire. Ride.
              </p>
              <div className="text-xs" style={{ color: "rgba(147,197,253,0.25)" }}>
                ISO 27001 Certified · RBI Compliant · DPDP Compliant
              </div>
            </div>
            {[
              { title: "Services", links: ["Hire a Driver", "Rent a Vehicle", "Book a Cab", "Delivery"] },
              { title: "Partners", links: ["Become a Driver", "List Your Fleet", "Partner API", "Enterprise"] },
              { title: "Company", links: ["About Us", "Careers", "Blog", "Press Kit"] },
            ].map(col => (
              <div key={col.title}>
                <div className="text-xs font-bold uppercase tracking-wider mb-4"
                  style={{ color: "rgba(147,197,253,0.3)", fontFamily: "'JetBrains Mono', monospace" }}>
                  {col.title}
                </div>
                <div className="space-y-2.5">
                  {col.links.map(link => (
                    <button key={link} className="block text-sm transition-colors"
                      style={{ color: "rgba(147,197,253,0.5)" }}
                      onMouseEnter={e => (e.target as HTMLElement).style.color = "white"}
                      onMouseLeave={e => (e.target as HTMLElement).style.color = "rgba(147,197,253,0.5)"}>
                      {link}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
            style={{ borderTop: "1px solid rgba(59,130,246,0.08)" }}>
            <p className="text-xs" style={{ color: "rgba(147,197,253,0.3)" }}>
              © 2025 DriveMate Technologies Pvt. Ltd. · Made with ❤️ in India 🇮🇳
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
                <button key={l} className="text-xs transition-colors"
                  style={{ color: "rgba(147,197,253,0.3)" }}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
