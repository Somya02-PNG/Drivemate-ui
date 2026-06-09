import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  UserCheck, Car, Navigation, MapPin, Calendar, Clock, User,
  Star, ChevronRight, Filter, Search, Zap, ArrowRight
} from "lucide-react";
import type { ActiveView } from "./Sidebar";

interface Props {
  mode: "hire-driver" | "rent-vehicle" | "book-cab";
  setActiveView: (v: ActiveView) => void;
}

const drivers = [
  { id: 1, name: "Ramesh Kumar", rating: 4.96, trips: 1840, vehicle: "Swift Dzire", badge: "Top Rated", avatar: "RK", color: "#3B82F6", available: true, price: "₹349/hr", exp: "8 yrs" },
  { id: 2, name: "Pradeep Nair", rating: 4.93, trips: 1220, vehicle: "Innova Crysta", badge: "Outstation Pro", avatar: "PN", color: "#10B981", available: true, price: "₹399/hr", exp: "6 yrs" },
  { id: 3, name: "Sunil Menon", rating: 4.91, trips: 980, vehicle: "Maruti Ertiga", badge: "Family Safe", avatar: "SM", color: "#F59E0B", available: false, price: "₹299/hr", exp: "5 yrs" },
  { id: 4, name: "Vijay Krishnan", rating: 4.88, trips: 740, vehicle: "Honda City", badge: "New Driver", avatar: "VK", color: "#8B5CF6", available: true, price: "₹279/hr", exp: "2 yrs" },
];

const vehicles = [
  { id: 1, model: "Maruti Swift Dzire", type: "Sedan", seats: 4, fuel: "CNG+Petrol", owner: "Rajesh Pillai", rating: 4.8, price: "₹799/day", available: true, color: "#3B82F6", km: "45,000 km" },
  { id: 2, model: "Hyundai Creta", type: "SUV", seats: 5, fuel: "Petrol", owner: "Sunita Verma", rating: 4.9, price: "₹1,299/day", available: true, color: "#10B981", km: "28,000 km" },
  { id: 3, model: "Toyota Innova Crysta", type: "MPV", seats: 7, fuel: "Diesel", owner: "Mohan Kumar", rating: 4.95, price: "₹1,899/day", available: true, color: "#F59E0B", km: "62,000 km" },
  { id: 4, model: "Royal Enfield Classic 350", type: "Bike", seats: 2, fuel: "Petrol", owner: "Arun Sharma", rating: 4.7, price: "₹499/day", available: false, color: "#8B5CF6", km: "18,000 km" },
];

const rideOptions = [
  { id: "mini", name: "DriveMate Mini", capacity: "4 seats", eta: "3 min", price: "₹69", description: "Hatchback · Economical" },
  { id: "prime", name: "DriveMate Prime", capacity: "4 seats", eta: "5 min", price: "₹129", description: "Sedan · Premium comfort" },
  { id: "suv", name: "DriveMate XL", capacity: "6 seats", eta: "8 min", price: "₹189", description: "SUV · Extra space" },
  { id: "pool", name: "DriveMate Pool", capacity: "2 seats", eta: "6 min", price: "₹49", description: "Share ride · Cheapest" },
];

export function ServiceHub({ mode }: Props) {
  const [tripType, setTripType] = useState("local");
  const [rentalDuration, setRentalDuration] = useState("daily");
  const [vehicleFilter, setVehicleFilter] = useState("all");
  const [selectedRide, setSelectedRide] = useState("prime");
  const [pooling, setPooling] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<number | null>(null);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {mode === "hire-driver" && (
        <>
          <div className="rounded-3xl p-6 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(30,58,138,0.5), rgba(59,130,246,0.15))",
              border: "1px solid rgba(59,130,246,0.25)"
            }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}>
                <UserCheck className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Hire a Professional Driver</h2>
                <p className="text-sm text-blue-300/50">Background-verified · Trained · Insured</p>
              </div>
            </div>

            {/* Trip type selector */}
            <div className="grid grid-cols-4 gap-2 mb-5">
              {["local", "outstation", "one-way", "round-trip"].map(t => (
                <button
                  key={t}
                  onClick={() => setTripType(t)}
                  className="py-2.5 rounded-xl text-xs font-semibold capitalize transition-all"
                  style={{
                    background: tripType === t ? "rgba(59,130,246,0.25)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${tripType === t ? "rgba(59,130,246,0.5)" : "rgba(255,255,255,0.08)"}`,
                    color: tripType === t ? "#60A5FA" : "rgba(147,197,253,0.5)"
                  }}>
                  {t.replace("-", " ")}
                </button>
              ))}
            </div>

            {/* Form fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { icon: MapPin, placeholder: "Pickup location", label: "Pickup" },
                { icon: MapPin, placeholder: "Drop location (optional)", label: "Drop" },
                { icon: Calendar, placeholder: "Start date & time", label: "When" },
              ].map(field => (
                <div key={field.label} className="relative">
                  <label className="block text-xs text-blue-400/50 mb-1.5">{field.label}</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(11,25,44,0.8)", border: "1px solid rgba(59,130,246,0.2)" }}>
                    <field.icon className="w-4 h-4 text-blue-400/50 flex-shrink-0" />
                    <input placeholder={field.placeholder}
                      className="bg-transparent border-none outline-none text-sm text-white placeholder:text-blue-400/30 flex-1" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-4">
              <div className="flex gap-2">
                {["manual", "automatic"].map(t => (
                  <button key={t} className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize"
                    style={{ background: "rgba(59,130,246,0.1)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.2)" }}>
                    {t}
                  </button>
                ))}
              </div>
              <button className="ml-auto flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 4px 20px rgba(59,130,246,0.4)" }}>
                <Search className="w-4 h-4" /> Search Drivers
              </button>
            </div>
          </div>

          {/* Driver List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Available Drivers Near You
              </h3>
              <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
                style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                3 drivers available
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {drivers.map(driver => (
                <motion.div
                  key={driver.id}
                  className="rounded-2xl p-5 cursor-pointer"
                  style={{
                    background: "rgba(17,28,46,0.8)",
                    border: `1px solid ${selectedDriver === driver.id ? driver.color + "50" : "rgba(59,130,246,0.15)"}`,
                    opacity: driver.available ? 1 : 0.5
                  }}
                  onClick={() => driver.available && setSelectedDriver(driver.id)}
                  whileHover={{ y: driver.available ? -4 : 0 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg flex-shrink-0"
                      style={{ background: `${driver.color}20`, color: driver.color, border: `1px solid ${driver.color}30`, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {driver.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{driver.name}</h4>
                        <span className="text-lg font-bold" style={{ color: driver.color, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{driver.price}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="text-sm font-semibold text-white">{driver.rating}</span>
                        </div>
                        <span className="text-xs text-blue-400/40">·</span>
                        <span className="text-xs text-blue-400/50">{driver.trips.toLocaleString()} trips</span>
                        <span className="text-xs text-blue-400/40">·</span>
                        <span className="text-xs text-blue-400/50">{driver.exp}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs px-2 py-0.5 rounded-full"
                          style={{ background: `${driver.color}15`, color: driver.color, border: `1px solid ${driver.color}25` }}>
                          {driver.badge}
                        </span>
                        <span className="text-xs text-blue-400/40">{driver.vehicle}</span>
                        {!driver.available && (
                          <span className="text-xs px-2 py-0.5 rounded-full"
                            style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444" }}>
                            Busy
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {selectedDriver === driver.id && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 pt-4"
                      style={{ borderTop: `1px solid ${driver.color}20` }}>
                      <button className="w-full py-3 rounded-xl font-bold text-sm"
                        style={{ background: `linear-gradient(135deg, ${driver.color}, ${driver.color}99)`, color: "white" }}>
                        Book {driver.name} <ArrowRight className="inline w-4 h-4 ml-1" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}

      {mode === "rent-vehicle" && (
        <>
          <div className="rounded-3xl p-6"
            style={{
              background: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(99,102,241,0.1))",
              border: "1px solid rgba(139,92,246,0.25)"
            }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.3)" }}>
                <Car className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Rent a Vehicle</h2>
                <p className="text-sm text-violet-300/50">Zero deposit · Fully insured · 24/7 roadside</p>
              </div>
            </div>

            {/* Duration selector */}
            <div className="flex gap-2 mb-5">
              {["hourly", "daily", "weekly", "monthly"].map(d => (
                <button key={d} onClick={() => setRentalDuration(d)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold capitalize flex-1 transition-all"
                  style={{
                    background: rentalDuration === d ? "rgba(139,92,246,0.25)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${rentalDuration === d ? "rgba(139,92,246,0.5)" : "rgba(255,255,255,0.08)"}`,
                    color: rentalDuration === d ? "#C4B5FD" : "rgba(147,197,253,0.5)"
                  }}>
                  {d}
                </button>
              ))}
            </div>

            {/* Vehicle type filter */}
            <div className="flex gap-2 flex-wrap">
              {["all", "hatchback", "sedan", "suv", "luxury", "bike", "scooter"].map(f => (
                <button key={f} onClick={() => setVehicleFilter(f)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize"
                  style={{
                    background: vehicleFilter === f ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${vehicleFilter === f ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.07)"}`,
                    color: vehicleFilter === f ? "#C4B5FD" : "rgba(147,197,253,0.4)"
                  }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vehicles.map(v => (
              <motion.div key={v.id}
                className="rounded-2xl p-5 cursor-pointer"
                style={{
                  background: "rgba(17,28,46,0.8)",
                  border: `1px solid ${v.color}20`,
                  opacity: v.available ? 1 : 0.6
                }}
                whileHover={{ y: v.available ? -4 : 0 }}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{v.model}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: `${v.color}15`, color: v.color }}>{v.type}</span>
                      <span className="text-xs text-blue-400/40">{v.seats} seats · {v.fuel}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold" style={{ color: v.color, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{v.price}</div>
                    {!v.available && <div className="text-xs text-red-400 mt-0.5">Unavailable</div>}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3"
                  style={{ borderTop: "1px solid rgba(59,130,246,0.08)" }}>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-semibold text-white">{v.rating}</span>
                    </div>
                    <span className="text-xs text-blue-400/40">{v.km}</span>
                    <span className="text-xs text-blue-400/40">by {v.owner}</span>
                  </div>
                  {v.available && (
                    <button className="px-4 py-2 rounded-xl text-xs font-bold"
                      style={{ background: `${v.color}20`, color: v.color, border: `1px solid ${v.color}30` }}>
                      Book
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {mode === "book-cab" && (
        <>
          <div className="rounded-3xl p-6"
            style={{
              background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.08))",
              border: "1px solid rgba(16,185,129,0.25)"
            }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>
                <Navigation className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Book a Cab</h2>
                <p className="text-sm text-emerald-300/50">AI-optimised routes · Dynamic pricing · Instant or Scheduled</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              {[
                { icon: MapPin, placeholder: "Pickup location", label: "From" },
                { icon: MapPin, placeholder: "Destination", label: "To" },
                { icon: Clock, placeholder: "Now or schedule", label: "When" },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-xs text-emerald-400/50 mb-1.5">{f.label}</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(11,25,44,0.8)", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <f.icon className="w-4 h-4 text-emerald-400/50 flex-shrink-0" />
                    <input placeholder={f.placeholder}
                      className="bg-transparent border-none outline-none text-sm text-white placeholder:text-blue-400/30 flex-1" />
                  </div>
                </div>
              ))}
            </div>

            {/* Route pooling toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer"
                  style={{ background: pooling ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)", border: `1px solid ${pooling ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.08)"}` }}
                  onClick={() => setPooling(!pooling)}>
                  <div className={`w-9 h-5 rounded-full relative transition-all ${pooling ? "bg-emerald-500" : "bg-white/10"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${pooling ? "left-4.5" : "left-0.5"}`} />
                  </div>
                  <span className="text-xs font-medium" style={{ color: pooling ? "#10B981" : "rgba(147,197,253,0.4)" }}>
                    Route Pooling {pooling ? "ON" : "OFF"}
                  </span>
                </div>
                {pooling && (
                  <span className="text-xs text-emerald-400/60">Save up to 40% with pooling</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-emerald-400/60">AI Pricing Active</span>
              </div>
            </div>
          </div>

          {/* Ride options */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Choose Ride Type</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {rideOptions.map(ride => (
                <motion.div key={ride.id}
                  className="rounded-2xl p-4 cursor-pointer text-center"
                  style={{
                    background: "rgba(17,28,46,0.8)",
                    border: `1px solid ${selectedRide === ride.id ? "rgba(16,185,129,0.4)" : "rgba(59,130,246,0.15)"}`,
                  }}
                  onClick={() => setSelectedRide(ride.id)}
                  whileHover={{ y: -4 }}>
                  <Navigation className="w-8 h-8 mx-auto mb-3"
                    style={{ color: selectedRide === ride.id ? "#10B981" : "rgba(147,197,253,0.4)" }} />
                  <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{ride.name}</div>
                  <div className="text-xs text-blue-400/40 mt-0.5">{ride.description}</div>
                  <div className="text-lg font-bold mt-2"
                    style={{ color: selectedRide === ride.id ? "#10B981" : "#60A5FA", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {ride.price}
                  </div>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-blue-400/40" />
                    <span className="text-xs text-blue-400/40">ETA {ride.eta}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-6 py-4 rounded-2xl font-bold text-lg text-white"
              style={{
                background: "linear-gradient(135deg, #10B981, #059669)",
                boxShadow: "0 4px 24px rgba(16,185,129,0.4)"
              }}>
              Book Ride · {rideOptions.find(r => r.id === selectedRide)?.price}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
