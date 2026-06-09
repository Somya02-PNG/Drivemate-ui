import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp, Star, CheckCircle, XCircle, Clock, Navigation,
  AlertTriangle, Shield, Camera, Zap, User, Phone, MapPin
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line } from "recharts";

const weeklyEarnings = [
  { day: "Mon", amount: 1840 },
  { day: "Tue", amount: 2240 },
  { day: "Wed", amount: 1620 },
  { day: "Thu", amount: 2880 },
  { day: "Fri", amount: 3200 },
  { day: "Sat", amount: 2960 },
  { day: "Sun", amount: 1480 },
];

const activeRidePassenger = {
  name: "Priya Sharma",
  phone: "+91 98765 43210",
  pickup: "Koramangala 5th Block",
  drop: "Kempegowda Int'l Airport",
  eta: "42 min",
  fare: "₹648",
  avatar: "PS",
};

const riskScoreData = [
  { metric: "Braking", score: 87, color: "#10B981" },
  { metric: "Acceleration", score: 92, color: "#3B82F6" },
  { metric: "Speed", score: 78, color: "#F59E0B" },
  { metric: "Lane", score: 95, color: "#8B5CF6" },
  { metric: "Night Drive", score: 83, color: "#EC4899" },
];

const performanceData = [
  { week: "W1", acceptance: 88, completion: 94 },
  { week: "W2", acceptance: 92, completion: 97 },
  { week: "W3", acceptance: 85, completion: 91 },
  { week: "W4", acceptance: 94, completion: 98 },
];

export function DriverDashboard() {
  const [isOnline, setIsOnline] = useState(false);
  const [radarPulse, setRadarPulse] = useState(0);
  const [activeTab, setActiveTab] = useState<"today" | "week" | "month">("week");
  const [showFaceVerify, setShowFaceVerify] = useState(false);
  const [verifyStep, setVerifyStep] = useState(0);

  useEffect(() => {
    if (!isOnline) return;
    const interval = setInterval(() => {
      setRadarPulse(p => p + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [isOnline]);

  const totals = { today: "₹3,200", week: "₹16,220", month: "₹64,800" };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Earnings overview */}
      <div className="grid grid-cols-3 gap-4">
        {(["today", "week", "month"] as const).map(period => (
          <motion.div
            key={period}
            className="rounded-2xl p-5 cursor-pointer"
            onClick={() => setActiveTab(period)}
            style={{
              background: activeTab === period
                ? "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.08))"
                : "rgba(17,28,46,0.8)",
              border: `1px solid ${activeTab === period ? "rgba(16,185,129,0.35)" : "rgba(59,130,246,0.15)"}`,
            }}
          >
            <div className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: activeTab === period ? "#10B981" : "rgba(147,197,253,0.4)", fontFamily: "'JetBrains Mono', monospace" }}>
              {period}
            </div>
            <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {totals[period]}
            </div>
            <div className="text-xs text-blue-300/40 mt-1">
              {period === "today" ? "12 trips" : period === "week" ? "78 trips" : "312 trips"}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Online Toggle */}
        <div className="rounded-3xl p-6 flex flex-col items-center justify-center relative overflow-hidden"
          style={{
            background: "rgba(17,28,46,0.8)",
            border: `1px solid ${isOnline ? "rgba(16,185,129,0.3)" : "rgba(59,130,246,0.15)"}`,
            minHeight: 220
          }}>
          {/* Radar pulse rings */}
          <AnimatePresence>
            {isOnline && (
              <>
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={`${radarPulse}-${i}`}
                    className="absolute rounded-full pointer-events-none"
                    style={{ border: "1px solid rgba(16,185,129,0.4)" }}
                    initial={{ width: 80, height: 80, opacity: 0.8 }}
                    animate={{ width: 200 + i * 40, height: 200 + i * 40, opacity: 0 }}
                    transition={{ duration: 2, delay: i * 0.5, ease: "easeOut" }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          <div className="text-sm font-semibold mb-4 relative z-10"
            style={{ color: isOnline ? "#10B981" : "rgba(147,197,253,0.5)" }}>
            {isOnline ? "● ONLINE — Finding riders..." : "○ OFFLINE"}
          </div>

          {/* Giant toggle */}
          <motion.button
            onClick={() => setIsOnline(!isOnline)}
            className="relative w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-sm z-10 transition-all"
            style={{
              background: isOnline
                ? "linear-gradient(135deg, #10B981, #059669)"
                : "linear-gradient(135deg, #1E3A8A, #0D1F38)",
              boxShadow: isOnline
                ? "0 0 40px rgba(16,185,129,0.5), 0 0 80px rgba(16,185,129,0.2)"
                : "0 8px 24px rgba(0,0,0,0.5)",
              border: isOnline ? "2px solid rgba(16,185,129,0.4)" : "2px solid rgba(59,130,246,0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800 }}>{isOnline ? "GO" : "GO"}</div>
              <div className="text-xs opacity-60">{isOnline ? "Online" : "Offline"}</div>
            </div>
          </motion.button>

          <p className="text-xs text-blue-400/40 mt-4 text-center relative z-10">
            {isOnline ? "Accepting ride requests in your area" : "Toggle to start accepting rides"}
          </p>
        </div>

        {/* Active Trip Card */}
        <div className="lg:col-span-2 rounded-2xl p-5 relative overflow-hidden"
          style={{
            background: "rgba(17,28,46,0.8)",
            border: "1px solid rgba(59,130,246,0.2)",
          }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Active Trip</h3>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.25)" }}>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400 font-semibold">IN PROGRESS</span>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-base font-bold flex-shrink-0"
              style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {activeRidePassenger.avatar}
            </div>
            <div className="flex-1">
              <div className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {activeRidePassenger.name}
              </div>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1.5 text-xs text-blue-400/60">
                  <Phone className="w-3 h-3" /> {activeRidePassenger.phone}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(59,130,246,0.1)" }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-xs text-blue-400/50">Pickup</span>
                  </div>
                  <span className="text-sm font-medium text-white">{activeRidePassenger.pickup}</span>
                </div>
                <div className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(59,130,246,0.1)" }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-2 h-2 rounded-full bg-red-400" />
                    <span className="text-xs text-blue-400/50">Drop</span>
                  </div>
                  <span className="text-sm font-medium text-white">{activeRidePassenger.drop}</span>
                </div>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-2xl font-bold text-emerald-400" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {activeRidePassenger.fare}
              </div>
              <div className="flex items-center gap-1.5 mt-1 justify-end">
                <Clock className="w-3 h-3 text-blue-400/50" />
                <span className="text-xs text-blue-400/50">{activeRidePassenger.eta}</span>
              </div>
              <button className="mt-3 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)" }}>
                <Navigation className="w-3.5 h-3.5" /> Navigate
              </button>
            </div>
          </div>

          {/* SOS */}
          <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(59,130,246,0.1)" }}>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
              style={{ background: "rgba(239,68,68,0.15)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.25)" }}>
              <AlertTriangle className="w-4 h-4" /> Emergency SOS
            </button>
          </div>
        </div>
      </div>

      {/* Earnings Chart + Risk Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h3 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Weekly Earnings
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyEarnings} barSize={28}>
              <XAxis dataKey="day" tick={{ fill: "rgba(147,197,253,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "#111C2E", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 12, fontSize: 12 }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, "Earnings"]}
                labelStyle={{ color: "rgba(147,197,253,0.7)" }}
              />
              <Bar dataKey="amount" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Score */}
        <div className="rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Risk Score</h3>
          </div>
          {/* Gauge-like display */}
          <div className="flex items-center justify-center mb-5">
            <div className="relative w-24 h-24">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(59,130,246,0.1)" strokeWidth="8" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#10B981" strokeWidth="8"
                  strokeDasharray={`${(87 / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 6px #10B981)" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>87</span>
                <span className="text-xs text-emerald-400">Safe</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {riskScoreData.map(item => (
              <div key={item.metric} className="flex items-center gap-2">
                <span className="text-xs text-blue-300/50 w-20">{item.metric}</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/5">
                  <div className="h-full rounded-full" style={{ width: `${item.score}%`, background: item.color }} />
                </div>
                <span className="text-xs font-mono" style={{ color: item.color }}>{item.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Acceptance Rate", value: "94%", good: true, icon: CheckCircle },
          { label: "Completion Rate", value: "98%", good: true, icon: CheckCircle },
          { label: "Avg Rating", value: "4.96★", good: true, icon: Star },
          { label: "Trips Completed", value: "1,840", good: true, icon: Navigation },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl p-4"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
            <stat.icon className="w-5 h-5 text-emerald-400 mb-3" />
            <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stat.value}</div>
            <div className="text-xs text-blue-300/40 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Face Verification */}
      <div className="rounded-2xl p-5 relative overflow-hidden"
        style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(59,130,246,0.15)" }}>
              <Camera className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Daily Face Verification</div>
              <div className="text-xs text-blue-400/50 mt-0.5">Required before going online — keeps platform safe</div>
            </div>
          </div>
          <button
            onClick={() => setShowFaceVerify(true)}
            className="px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)" }}>
            Verify Now
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showFaceVerify && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFaceVerify(false)}
          >
            <motion.div
              className="w-80 rounded-3xl p-8 text-center"
              style={{ background: "#111C2E", border: "1px solid rgba(59,130,246,0.2)" }}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-40 h-40 rounded-3xl mx-auto mb-6 flex items-center justify-center relative"
                style={{ background: "rgba(59,130,246,0.1)", border: "2px solid rgba(59,130,246,0.3)" }}>
                <User className="w-16 h-16 text-blue-400/40" />
                {/* Scanning line */}
                <motion.div
                  className="absolute left-0 right-0 h-0.5"
                  style={{ background: "linear-gradient(90deg, transparent, #3B82F6, transparent)" }}
                  animate={{ top: ["10%", "90%", "10%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-2 rounded-2xl" style={{ border: "1px dashed rgba(59,130,246,0.3)" }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Biometric Scan</h3>
              <p className="text-sm text-blue-300/50 mb-6">Position your face in the frame for verification</p>
              <motion.div
                className="h-1.5 rounded-full mb-4"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #3B82F6, #10B981)" }}
                  animate={{ width: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
              <p className="text-xs text-blue-400/40">Scanning... Hold still</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
