import { useState } from "react";
import { motion } from "motion/react";
import {
  Car, UserCheck, Navigation, Wallet, TrendingUp, Star,
  MapPin, Clock, ChevronRight, Zap, Shield, Award, ArrowUpRight
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import type { ActiveView } from "./Sidebar";

interface Props {
  setActiveView: (v: ActiveView) => void;
}

const statCards = [
  { label: "Total Trips", value: "247", change: "+12 this month", icon: Car, color: "#3B82F6", bg: "rgba(59,130,246,0.12)" },
  { label: "Wallet Balance", value: "₹2,840", change: "+₹500 referral", icon: Wallet, color: "#10B981", bg: "rgba(16,185,129,0.12)" },
  { label: "Active Bookings", value: "2", change: "1 upcoming today", icon: Clock, color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
  { label: "Reward Points", value: "4,820", change: "Level: Gold", icon: Award, color: "#8B5CF6", bg: "rgba(139,92,246,0.12)" },
];

const spendData = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 1800 },
  { month: "Mar", amount: 1400 },
  { month: "Apr", amount: 2200 },
  { month: "May", amount: 1900 },
  { month: "Jun", amount: 2840 },
];

const recentTrips = [
  { id: "TRP001", from: "Koramangala", to: "Airport T2", driver: "Ramesh Kumar", amount: "₹648", status: "completed", date: "Today, 06:30 AM", rating: 5 },
  { id: "TRP002", from: "Indiranagar", to: "Electronic City", driver: "Suresh Pillai", amount: "₹280", status: "completed", date: "Yesterday", rating: 4 },
  { id: "TRP003", from: "MG Road", to: "Whitefield", driver: "Kiran Patil", amount: "₹412", status: "upcoming", date: "Tomorrow, 09:00 AM", rating: null },
];

const recommendedDrivers = [
  { name: "Ramesh Kumar", rating: 4.96, trips: 1840, vehicle: "Swift Dzire", badge: "Top Rated", avatar: "RK", color: "#3B82F6" },
  { name: "Pradeep Nair", rating: 4.93, trips: 1220, vehicle: "Innova Crysta", badge: "Outstation Pro", avatar: "PN", color: "#10B981" },
  { name: "Sunil Menon", rating: 4.91, trips: 980, vehicle: "Maruti Ertiga", badge: "Family Safe", avatar: "SM", color: "#F59E0B" },
];

const services = [
  { id: "hire-driver" as ActiveView, title: "Hire Driver", subtitle: "Local / Outstation", icon: UserCheck, gradient: "from-blue-600 to-blue-400", glow: "#3B82F6" },
  { id: "rent-vehicle" as ActiveView, title: "Rent Vehicle", subtitle: "Hourly / Daily", icon: Car, gradient: "from-violet-600 to-violet-400", glow: "#8B5CF6" },
  { id: "book-cab" as ActiveView, title: "Book Cab", subtitle: "Instant / Scheduled", icon: Navigation, gradient: "from-emerald-600 to-emerald-400", glow: "#10B981" },
];

export function CustomerDashboard({ setActiveView }: Props) {
  const [hoveredSvc, setHoveredSvc] = useState<string | null>(null);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Welcome banner */}
      <div className="rounded-3xl p-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(30,58,138,0.6) 0%, rgba(59,130,246,0.2) 100%)",
          border: "1px solid rgba(59,130,246,0.25)",
        }}>
        <div className="absolute right-0 top-0 bottom-0 w-64 opacity-10">
          <Car className="w-full h-full text-blue-400" />
        </div>
        <div className="relative z-10">
          <p className="text-blue-300/60 text-sm mb-1">Good morning,</p>
          <h1 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Arjun Nair 👋
          </h1>
          <p className="text-blue-200/50 text-sm">You have <span className="text-blue-400 font-semibold">2 active bookings</span> and <span className="text-emerald-400 font-semibold">4,820 reward points</span> to redeem.</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-5"
            style={{
              background: "rgba(17,28,46,0.8)",
              border: `1px solid ${card.color}22`,
              boxShadow: `0 4px 24px rgba(0,0,0,0.3)`
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: card.bg }}>
                <card.icon className="w-5 h-5" style={{ color: card.color }} />
              </div>
              <ArrowUpRight className="w-4 h-4" style={{ color: card.color }} />
            </div>
            <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {card.value}
            </div>
            <div className="text-xs text-blue-300/50">{card.label}</div>
            <div className="text-xs mt-1 font-medium" style={{ color: card.color }}>{card.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Service Hub */}
      <div>
        <h2 className="text-base font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Quick Book
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {services.map((svc) => (
            <motion.button
              key={svc.id}
              onClick={() => setActiveView(svc.id)}
              onMouseEnter={() => setHoveredSvc(svc.id)}
              onMouseLeave={() => setHoveredSvc(null)}
              className={`relative p-5 rounded-2xl text-left overflow-hidden transition-all`}
              style={{
                background: "rgba(17,28,46,0.8)",
                border: `1px solid ${hoveredSvc === svc.id ? svc.glow + "50" : svc.glow + "20"}`,
                boxShadow: hoveredSvc === svc.id ? `0 8px 32px ${svc.glow}25` : "none",
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${svc.gradient}`}
                style={{ boxShadow: `0 4px 16px ${svc.glow}40` }}>
                <svc.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{svc.title}</div>
              <div className="text-xs mt-0.5" style={{ color: svc.glow }}>{svc.subtitle}</div>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30 group-hover:opacity-100 transition-opacity"
                style={{ color: svc.glow }} />
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spend Chart */}
        <div className="lg:col-span-2 rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Spending Overview</h3>
              <p className="text-xs text-blue-400/50 mt-0.5">Last 6 months</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
              style={{ background: "rgba(16,185,129,0.1)", color: "#10B981", border: "1px solid rgba(16,185,129,0.2)" }}>
              <TrendingUp className="w-3 h-3" /> +18% vs last period
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={spendData}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "rgba(147,197,253,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "#111C2E", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 12, fontSize: 12 }}
                formatter={(v: number) => [`₹${v}`, "Spend"]}
                labelStyle={{ color: "rgba(147,197,253,0.7)" }}
              />
              <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={2} fill="url(#spendGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Recommendations */}
        <div className="rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(139,92,246,0.2)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>AI Picks</h3>
          </div>
          <div className="space-y-3">
            {recommendedDrivers.map(driver => (
              <div key={driver.name} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors hover:bg-white/3"
                style={{ border: "1px solid rgba(59,130,246,0.1)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: `${driver.color}20`, color: driver.color, border: `1px solid ${driver.color}30` }}>
                  {driver.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{driver.name}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-blue-300/50">{driver.rating}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full"
                      style={{ background: `${driver.color}15`, color: driver.color, fontSize: "10px" }}>
                      {driver.badge}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
          <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Trips</h3>
          <button onClick={() => setActiveView("history")} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
            View All <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div>
          {recentTrips.map((trip, i) => (
            <div key={trip.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/3 transition-colors cursor-pointer"
              style={{ borderBottom: i < recentTrips.length - 1 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: trip.status === "upcoming" ? "rgba(245,158,11,0.15)" : "rgba(16,185,129,0.15)" }}>
                <Navigation className="w-4 h-4" style={{ color: trip.status === "upcoming" ? "#F59E0B" : "#10B981" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white truncate">{trip.from}</span>
                  <ChevronRight className="w-3 h-3 text-blue-400/40 flex-shrink-0" />
                  <span className="text-sm text-blue-200/70 truncate">{trip.to}</span>
                </div>
                <div className="text-xs text-blue-400/40 mt-0.5">{trip.driver} · {trip.date}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-white">{trip.amount}</div>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: trip.status === "upcoming" ? "rgba(245,158,11,0.1)" : "rgba(16,185,129,0.1)",
                    color: trip.status === "upcoming" ? "#F59E0B" : "#10B981"
                  }}>
                  {trip.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Shield, label: "Women Safety Mode", color: "#EF4444", desc: "Share live location with trusted contacts" },
          { icon: MapPin, label: "Live Tracking", color: "#3B82F6", desc: "Real-time GPS tracking for every ride" },
          { icon: Zap, label: "SOS Emergency", color: "#F59E0B", desc: "One tap emergency alert to police & contacts" },
        ].map(item => (
          <div key={item.label} className="rounded-2xl p-4"
            style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${item.color}20` }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
              style={{ background: `${item.color}15` }}>
              <item.icon className="w-5 h-5" style={{ color: item.color }} />
            </div>
            <div className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.label}</div>
            <div className="text-xs text-blue-300/50">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
