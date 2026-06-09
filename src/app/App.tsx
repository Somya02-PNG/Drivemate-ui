import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LandingPage } from "./components/LandingPage";
import { Sidebar, type ActiveView, type UserRole } from "./components/Sidebar";
import { Header } from "./components/Header";
import { CustomerDashboard } from "./components/CustomerDashboard";
import { DriverDashboard } from "./components/DriverDashboard";
import { OwnerDashboard } from "./components/OwnerDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { ServiceHub } from "./components/ServiceHub";
import { WalletModule } from "./components/WalletModule";
import { LiveMap } from "./components/LiveMap";
import { ChatModule } from "./components/ChatModule";
import { HistoryModule } from "./components/HistoryModule";
import { DeliveryDashboard } from "./components/DeliveryDashboard";

function NotFoundView({ view }: { view: string }) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center">
        <div className="text-6xl mb-4 opacity-20" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>→</div>
        <div className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {view.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
        </div>
        <p className="text-sm text-blue-400/40">This section is ready — feature implementation in progress.</p>
      </div>
    </div>
  );
}

function AppContent({
  role, setRole, activeView, setActiveView, onLanding
}: {
  role: UserRole;
  setRole: (r: UserRole) => void;
  activeView: ActiveView;
  setActiveView: (v: ActiveView) => void;
  onLanding: () => void;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  function renderView() {
    // Role-specific dashboard defaults
    if (activeView === "dashboard") {
      if (role === "driver") return <DriverDashboard />;
      if (role === "owner") return <OwnerDashboard />;
      if (role === "admin") return <AdminDashboard />;
      return <CustomerDashboard setActiveView={setActiveView} />;
    }
    if (role === "delivery") return <DeliveryDashboard defaultTab={activeView === "delivery-queue" ? "queue" : activeView === "delivery-handover" ? "handover" : "dashboard"} />;
    if (activeView === "driver-dashboard") return <DriverDashboard />;
    if (activeView === "driver-earnings" || activeView === "driver-trips" || activeView === "driver-performance") return <DriverDashboard />;
    if (activeView === "owner-fleet" || activeView === "owner-analytics" || activeView === "owner-documents") return <OwnerDashboard />;
    if (activeView === "admin-overview" || activeView === "admin-users" || activeView === "admin-kyc" || activeView === "admin-disputes" || activeView === "admin-safety") {
      return <AdminDashboard />;
    }
    if (activeView === "hire-driver") return <ServiceHub mode="hire-driver" setActiveView={setActiveView} />;
    if (activeView === "rent-vehicle") return <ServiceHub mode="rent-vehicle" setActiveView={setActiveView} />;
    if (activeView === "book-cab") return <ServiceHub mode="book-cab" setActiveView={setActiveView} />;
    if (activeView === "live-map") return <LiveMap />;
    if (activeView === "wallet") return <WalletModule />;
    if (activeView === "chat") return <ChatModule />;
    if (activeView === "history") return <HistoryModule />;
    if (activeView === "notifications") {
      return (
        <div className="p-6 space-y-4 overflow-y-auto h-full">
          <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Notifications</h2>
          {[
            { title: "Ride confirmed — TRP003", sub: "Kiran Patil will pick you up at 09:00 AM tomorrow", time: "2m ago", color: "#10B981" },
            { title: "Wallet topped up", sub: "₹2,000 added to your DriveMate Wallet via UPI", time: "15m ago", color: "#3B82F6" },
            { title: "Special offer!", sub: "Use DRIVE50 for 50% off on your next outstation trip", time: "1h ago", color: "#F59E0B" },
            { title: "Security alert", sub: "New login from Mumbai, Maharashtra. Tap to review.", time: "3h ago", color: "#EF4444" },
            { title: "Priya joined using your referral", sub: "You've earned ₹200 referral bonus!", time: "Yesterday", color: "#8B5CF6" },
            { title: "Trip completed", sub: "Your trip TRP001 was completed. Rate Ramesh Kumar?", time: "Yesterday", color: "#10B981" },
          ].map((n, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-2xl cursor-pointer hover:bg-white/3 transition-colors"
              style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${n.color}15` }}>
              <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: n.color }} />
              <div className="flex-1">
                <div className="text-sm font-semibold text-white">{n.title}</div>
                <div className="text-xs text-blue-300/50 mt-0.5">{n.sub}</div>
              </div>
              <div className="text-xs text-blue-400/30 flex-shrink-0">{n.time}</div>
            </div>
          ))}
        </div>
      );
    }
    if (activeView === "profile" || activeView === "settings") {
      return (
        <div className="p-6 space-y-6 overflow-y-auto h-full">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-2xl font-bold"
              style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              AN
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Arjun Nair</h2>
              <p className="text-sm text-blue-400/50">arjun.nair@example.com · +91 98765 43210</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.25)" }}>
                  Gold Member
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(16,185,129,0.15)", color: "#10B981", border: "1px solid rgba(16,185,129,0.25)" }}>
                  KYC Verified
                </span>
              </div>
            </div>
          </div>

          {activeView === "settings" && (
            <div className="space-y-4">
              {[
                { section: "Account", items: ["Personal Info", "Phone & Email", "Change Password", "Linked Accounts"] },
                { section: "Preferences", items: ["Language", "Notifications", "Privacy Settings", "Accessibility"] },
                { section: "Payments", items: ["Payment Methods", "UPI Settings", "Auto-pay", "GST Details"] },
                { section: "Safety", items: ["Emergency Contacts", "Women Safety Mode", "Share Live Location", "Face ID"] },
              ].map(group => (
                <div key={group.section} className="rounded-2xl overflow-hidden"
                  style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
                  <div className="px-5 py-3"
                    style={{ borderBottom: "1px solid rgba(59,130,246,0.08)" }}>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-400/40"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>{group.section}</span>
                  </div>
                  {group.items.map((item, i) => (
                    <button key={item} className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-white/3 transition-colors text-left"
                      style={{ borderBottom: i < group.items.length - 1 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
                      <span className="text-sm text-blue-100/80">{item}</span>
                      <span className="text-blue-400/30">›</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    return <NotFoundView view={activeView} />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: "#0B192C" }}>
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        role={role}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        onLanding={onLanding}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header role={role} setRole={(r) => { setRole(r); setActiveView("dashboard"); }} />
        <main className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              className="h-full"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [role, setRole] = useState<UserRole>("customer");
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");

  if (showLanding) {
    return (
      <LandingPage onGetStarted={(r) => {
        if (r === "driver") { setRole("driver"); setActiveView("driver-dashboard"); }
        else if (r === "owner") { setRole("owner"); setActiveView("dashboard"); }
        else if (r === "delivery") { setRole("delivery"); setActiveView("delivery-dashboard"); }
        else { setRole("customer"); setActiveView("dashboard"); }
        setShowLanding(false);
      }} />
    );
  }

  return (
    <AppContent
      role={role}
      setRole={setRole}
      activeView={activeView}
      setActiveView={setActiveView}
      onLanding={() => setShowLanding(true)}
    />
  );
}
