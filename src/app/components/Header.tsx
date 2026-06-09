import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Bell, Wallet, ChevronDown, Zap, User } from "lucide-react";
import type { UserRole } from "./Sidebar";

interface HeaderProps {
  role: UserRole;
  setRole: (r: UserRole) => void;
}

const roleConfig = {
  customer: { label: "Customer", color: "#3B82F6", balance: "₹2,840" },
  driver: { label: "Driver Partner", color: "#10B981", balance: "₹12,450" },
  owner: { label: "Fleet Owner", color: "#F59E0B", balance: "₹84,200" },
  admin: { label: "Admin", color: "#EF4444", balance: "Admin" },
  delivery: { label: "Delivery Agent", color: "#8B5CF6", balance: "₹3,620" },
};

const notifications = [
  { id: 1, text: "Your ride with Ramesh Kumar is confirmed", time: "2m ago", dot: "#10B981" },
  { id: 2, text: "Wallet credited ₹500 via referral bonus", time: "15m ago", dot: "#3B82F6" },
  { id: 3, text: "New DriveMate Pro features available", time: "1h ago", dot: "#F59E0B" },
];

export function Header({ role, setRole }: HeaderProps) {
  const [showRolePicker, setShowRolePicker] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const config = roleConfig[role];

  return (
    <header className="flex items-center gap-4 px-6 py-3 flex-shrink-0 relative z-10"
      style={{
        background: "rgba(11, 25, 44, 0.95)",
        borderBottom: "1px solid rgba(59,130,246,0.12)",
        backdropFilter: "blur(16px)"
      }}>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <Search className="w-4 h-4 text-blue-400/50" />
          <input
            placeholder="Search destinations, drivers, vehicles..."
            className="bg-transparent border-none outline-none text-sm flex-1 text-blue-100 placeholder:text-blue-400/30"
          />
          <div className="px-2 py-0.5 rounded text-xs font-mono"
            style={{ background: "rgba(59,130,246,0.1)", color: "rgba(96,165,250,0.6)", border: "1px solid rgba(59,130,246,0.15)" }}>
            ⌘K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* AI Assistant */}
        <div className="relative">
          <motion.button
            onClick={() => setShowAI(!showAI)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.15))",
              border: "1px solid rgba(139,92,246,0.3)",
              color: "#C4B5FD"
            }}
            whileHover={{ scale: 1.03 }}
          >
            <Zap className="w-4 h-4" />
            <span className="hidden sm:block">AI Assistant</span>
          </motion.button>
          <AnimatePresence>
            {showAI && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-80 rounded-2xl p-4 z-50"
                style={{
                  background: "#111C2E",
                  border: "1px solid rgba(139,92,246,0.25)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.6)"
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-violet-400" />
                  <span className="text-sm font-semibold text-white">DriveMate AI</span>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-auto" />
                </div>
                <p className="text-xs text-blue-300/60 mb-3">Ask me anything about your trips, pricing, or routes.</p>
                {["Best route to airport now?", "Cheapest vehicle for weekend?", "How to improve driver rating?"].map(q => (
                  <button key={q} onClick={() => setShowAI(false)}
                    className="w-full text-left text-xs px-3 py-2.5 rounded-xl mb-1.5 transition-colors hover:bg-white/5"
                    style={{ border: "1px solid rgba(139,92,246,0.2)", color: "rgba(196,181,253,0.8)" }}>
                    {q}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          {showAI && <div className="fixed inset-0 z-40" onClick={() => setShowAI(false)} />}
        </div>

        {/* Wallet balance */}
        {role !== "admin" && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
            style={{
              background: "rgba(17,28,46,0.8)",
              border: `1px solid ${config.color}30`
            }}>
            <Wallet className="w-4 h-4" style={{ color: config.color }} />
            <span className="text-sm font-bold text-white">{config.balance}</span>
          </div>
        )}

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:bg-white/5"
            style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
            <Bell className="w-4 h-4 text-blue-300/70" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
          </button>
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-80 rounded-2xl overflow-hidden z-50"
                style={{
                  background: "#111C2E",
                  border: "1px solid rgba(59,130,246,0.2)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.6)"
                }}
              >
                <div className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA" }}>
                    3 new
                  </span>
                </div>
                {notifications.map(n => (
                  <div key={n.id} className="px-4 py-3 flex items-start gap-3 hover:bg-white/3 transition-colors cursor-pointer"
                    style={{ borderBottom: "1px solid rgba(59,130,246,0.06)" }}>
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: n.dot }} />
                    <div className="flex-1">
                      <p className="text-xs text-blue-100">{n.text}</p>
                      <p className="text-xs text-blue-400/40 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          {showNotifications && <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />}
        </div>

        {/* Role + Avatar */}
        <div className="relative">
          <button onClick={() => setShowRolePicker(!showRolePicker)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all hover:bg-white/5"
            style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{ background: `${config.color}20`, color: config.color, border: `1px solid ${config.color}30` }}>
              <User className="w-3.5 h-3.5" />
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold text-white leading-none mb-0.5">Arjun Nair</div>
              <div className="text-xs leading-none" style={{ color: config.color }}>{config.label}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-blue-400/50" />
          </button>

          <AnimatePresence>
            {showRolePicker && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-56 rounded-2xl overflow-hidden z-50"
                style={{
                  background: "#111C2E",
                  border: "1px solid rgba(59,130,246,0.2)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.6)"
                }}
              >
                <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
                  <p className="text-xs text-blue-400/50">Switch role view</p>
                </div>
                {(Object.keys(roleConfig) as UserRole[]).map(r => (
                  <button
                    key={r}
                    onClick={() => { setRole(r); setShowRolePicker(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/4"
                    style={{ borderBottom: "1px solid rgba(59,130,246,0.06)" }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: roleConfig[r].color }} />
                    <span className="text-sm" style={{ color: r === role ? "white" : "rgba(147,197,253,0.6)" }}>
                      {roleConfig[r].label}
                    </span>
                    {r === role && <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: roleConfig[r].color }} />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          {showRolePicker && <div className="fixed inset-0 z-40" onClick={() => setShowRolePicker(false)} />}
        </div>
      </div>
    </header>
  );
}
