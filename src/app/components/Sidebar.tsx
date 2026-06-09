import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard, UserCheck, Car, Navigation, Wallet, Bell,
  MessageSquare, Clock, User, Settings, ChevronLeft, ChevronRight,
  Shield, BarChart3, Truck, MapPin, Zap, Users, LogOut, Package
} from "lucide-react";

export type ActiveView =
  | "dashboard" | "hire-driver" | "rent-vehicle" | "book-cab"
  | "live-map" | "wallet" | "notifications" | "chat" | "history" | "profile" | "settings"
  | "driver-dashboard" | "driver-earnings" | "driver-trips" | "driver-performance"
  | "owner-fleet" | "owner-analytics" | "owner-documents"
  | "admin-overview" | "admin-users" | "admin-kyc" | "admin-disputes" | "admin-safety"
  | "delivery-dashboard" | "delivery-queue" | "delivery-handover";

export type UserRole = "customer" | "driver" | "owner" | "admin" | "delivery";

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (v: ActiveView) => void;
  role: UserRole;
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
  onLanding: () => void;
}

const customerNav = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "hire-driver", label: "Hire Driver", icon: UserCheck },
  { id: "rent-vehicle", label: "Rent Vehicle", icon: Car },
  { id: "book-cab", label: "Book Cab", icon: Navigation },
  { id: "live-map", label: "Live Map", icon: MapPin },
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "history", label: "History", icon: Clock },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

const driverNav = [
  { id: "driver-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "driver-earnings", label: "Earnings", icon: Wallet },
  { id: "driver-trips", label: "My Trips", icon: Navigation },
  { id: "driver-performance", label: "Performance", icon: BarChart3 },
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

const ownerNav = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "owner-fleet", label: "Fleet", icon: Truck },
  { id: "owner-analytics", label: "Analytics", icon: BarChart3 },
  { id: "owner-documents", label: "Documents", icon: Shield },
  { id: "wallet", label: "Earnings", icon: Wallet },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

const deliveryNav = [
  { id: "delivery-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "delivery-queue", label: "Dispatch Queue", icon: Package },
  { id: "delivery-handover", label: "Smart Handover", icon: Shield },
  { id: "driver-earnings", label: "Earnings", icon: Wallet },
  { id: "live-map", label: "Live Map", icon: MapPin },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

const adminNav = [
  { id: "admin-overview", label: "Overview", icon: LayoutDashboard },
  { id: "admin-users", label: "Users", icon: Users },
  { id: "admin-kyc", label: "KYC Center", icon: Shield },
  { id: "admin-disputes", label: "Disputes", icon: MessageSquare },
  { id: "admin-safety", label: "Safety Hub", icon: Zap },
  { id: "owner-analytics", label: "Analytics", icon: BarChart3 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

const navMap: Record<UserRole, typeof customerNav> = {
  customer: customerNav,
  driver: driverNav,
  owner: ownerNav,
  admin: adminNav,
  delivery: deliveryNav,
};

const roleColors: Record<UserRole, string> = {
  customer: "#3B82F6",
  driver: "#10B981",
  owner: "#F59E0B",
  admin: "#EF4444",
  delivery: "#8B5CF6",
};

const roleLabels: Record<UserRole, string> = {
  customer: "Customer",
  driver: "Driver Partner",
  owner: "Fleet Owner",
  admin: "Admin",
  delivery: "Delivery Agent",
};

export function Sidebar({ activeView, setActiveView, role, collapsed, setCollapsed, onLanding }: SidebarProps) {
  const nav = navMap[role];
  const color = roleColors[role];

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex flex-col h-full relative z-20 flex-shrink-0"
      style={{
        background: "linear-gradient(180deg, #0D1F38 0%, #0B192C 100%)",
        borderRight: "1px solid rgba(59,130,246,0.12)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 flex-shrink-0" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
        <button onClick={onLanding}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform"
          style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 4px 16px rgba(59,130,246,0.4)" }}>
          <Car className="w-5 h-5 text-white" />
        </button>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-bold text-lg whitespace-nowrap overflow-hidden"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "white" }}
            >
              Drive<span style={{ color: "#60A5FA" }}>Mate</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Role badge */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-3 mt-3 px-3 py-2 rounded-xl flex items-center gap-2"
            style={{ background: `${color}15`, border: `1px solid ${color}25` }}
          >
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
            <span className="text-xs font-semibold" style={{ color, fontFamily: "'JetBrains Mono', monospace" }}>
              {roleLabels[role]}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {nav.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ActiveView)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all group relative"
              style={{
                background: isActive ? `${color}18` : "transparent",
                border: isActive ? `1px solid ${color}35` : "1px solid transparent",
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: `${color}12` }}
                />
              )}
              <item.icon
                className="w-5 h-5 flex-shrink-0 relative z-10 transition-colors"
                style={{ color: isActive ? color : "rgba(147,197,253,0.5)" }}
              />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap relative z-10"
                    style={{ color: isActive ? "white" : "rgba(147,197,253,0.6)", fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Active indicator */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-full" style={{ background: color }} />
              )}

              {/* Tooltip for collapsed state */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50"
                  style={{ background: "#1a2847", border: "1px solid rgba(59,130,246,0.2)", color: "white" }}>
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom: Logout */}
      <div className="p-3 flex-shrink-0" style={{ borderTop: "1px solid rgba(59,130,246,0.1)" }}>
        <button onClick={onLanding}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all hover:bg-red-500/10 group">
          <LogOut className="w-5 h-5 flex-shrink-0 text-red-400/50 group-hover:text-red-400 transition-colors" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-red-400/50 group-hover:text-red-400 transition-colors"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3.5 top-20 w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110 z-30"
        style={{
          background: "#1a2847",
          border: "1px solid rgba(59,130,246,0.3)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          color: "rgba(147,197,253,0.7)"
        }}
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>
    </motion.aside>
  );
}
