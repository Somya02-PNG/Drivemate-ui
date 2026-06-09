import { useState } from "react";
import { motion } from "motion/react";
import {
  Users, Car, UserCheck, Shield, AlertTriangle,
  CheckCircle, XCircle, Eye, MapPin,
  DollarSign, Activity, Filter
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const platformMetrics = [
  { label: "Platform Revenue", value: "₹2.4Cr", change: "+18%", icon: DollarSign, color: "#10B981" },
  { label: "Total Bookings", value: "48,240", change: "+12%", icon: Activity, color: "#3B82F6" },
  { label: "Active Drivers", value: "12,880", change: "+340 today", icon: UserCheck, color: "#F59E0B" },
  { label: "Registered Owners", value: "3,420", change: "+28 today", icon: Car, color: "#8B5CF6" },
  { label: "Total Vehicles", value: "18,640", change: "+84 today", icon: Car, color: "#EC4899" },
  { label: "Total Users", value: "2,48,000", change: "+1,240 today", icon: Users, color: "#14B8A6" },
];

const demandData = [
  { hour: "6am", demand: 2400, supply: 3000 },
  { hour: "8am", demand: 4800, supply: 3800 },
  { hour: "10am", demand: 3600, supply: 4200 },
  { hour: "12pm", demand: 4200, supply: 4100 },
  { hour: "2pm", demand: 3800, supply: 4400 },
  { hour: "4pm", demand: 4600, supply: 3900 },
  { hour: "6pm", demand: 6200, supply: 4200 },
  { hour: "8pm", demand: 5400, supply: 4800 },
  { hour: "10pm", demand: 3200, supply: 4200 },
];

const kycQueue = [
  { id: "DRV-8841", name: "Karan Mehta", type: "Driver", docs: ["Aadhaar", "DL", "Police Clearance"], submitted: "2h ago", status: "pending" },
  { id: "OWN-2291", name: "Sunita Pillai", type: "Owner", docs: ["Aadhaar", "RC", "Insurance"], submitted: "4h ago", status: "pending" },
  { id: "DRV-8840", name: "Bhaskar Rao", type: "Driver", docs: ["Aadhaar", "DL"], submitted: "5h ago", status: "review" },
  { id: "OWN-2290", name: "Vikram Chadha", type: "Owner", docs: ["Aadhaar", "RC", "PUC"], submitted: "6h ago", status: "pending" },
];

const disputes = [
  { id: "DSP-001", user: "Priya M.", driver: "Ramesh K.", type: "Overcharge", amount: "₹120", status: "open", priority: "high" },
  { id: "DSP-002", user: "Anil S.", driver: "Suresh P.", type: "Trip Cancelled", amount: "₹0", status: "resolved", priority: "medium" },
  { id: "DSP-003", user: "Meena R.", driver: "Kiran V.", type: "Wrong Route", amount: "₹80", status: "escrow", priority: "high" },
];

const safetyAlerts = [
  { type: "Women Safety SOS", location: "MG Road, Bangalore", time: "3 min ago", severity: "critical" },
  { type: "Geo-Fence Violation", location: "Vehicle KA04GH3456", time: "12 min ago", severity: "high" },
  { type: "Speed Violation", location: "NH-48 near Tumkur", time: "28 min ago", severity: "medium" },
];

const revenueChartData = [
  { month: "Jan", revenue: 180 },
  { month: "Feb", revenue: 240 },
  { month: "Mar", revenue: 210 },
  { month: "Apr", revenue: 290 },
  { month: "May", revenue: 280 },
  { month: "Jun", revenue: 340 },
];

type TabKey = "overview" | "users" | "kyc" | "disputes" | "safety";

export function AdminDashboard() {
  const [tab, setTab] = useState<TabKey>("overview");

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Top banner */}
      <div className="rounded-3xl p-5 flex items-center justify-between"
        style={{
          background: "linear-gradient(135deg, rgba(239,68,68,0.15) 0%, rgba(30,58,138,0.3) 100%)",
          border: "1px solid rgba(239,68,68,0.2)"
        }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-red-400" />
            <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">Admin Control Center</span>
          </div>
          <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Enterprise Dashboard
          </h2>
          <p className="text-sm text-blue-300/50 mt-0.5">Real-time platform overview · Last updated: just now</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-semibold">All Systems Operational</span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(["overview", "users", "kyc", "disputes", "safety"] as TabKey[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap capitalize transition-all flex-shrink-0"
            style={{
              background: tab === t ? "rgba(59,130,246,0.2)" : "rgba(17,28,46,0.8)",
              border: `1px solid ${tab === t ? "rgba(59,130,246,0.4)" : "rgba(59,130,246,0.15)"}`,
              color: tab === t ? "#60A5FA" : "rgba(147,197,253,0.5)"
            }}>
            {t === "kyc" ? "KYC Center" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {platformMetrics.map((m, i) => (
              <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="rounded-2xl p-4"
                style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${m.color}20` }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${m.color}15` }}>
                    <m.icon className="w-5 h-5" style={{ color: m.color }} />
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>{m.change}</span>
                </div>
                <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{m.value}</div>
                <div className="text-xs text-blue-300/40 mt-0.5">{m.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Demand/Supply Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-2xl p-5"
              style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Demand vs Supply — Today
                </h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-xs text-blue-400/60">Demand</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-xs text-blue-400/60">Supply</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={demandData}>
                  <defs>
                    <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="supplyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="hour" tick={{ fill: "rgba(147,197,253,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: "#111C2E", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="demand" stroke="#3B82F6" strokeWidth={2} fill="url(#demandGrad)" />
                  <Area type="monotone" dataKey="supply" stroke="#10B981" strokeWidth={2} fill="url(#supplyGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="rounded-2xl p-5"
              style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
              <h3 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Monthly Revenue (₹L)
              </h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={revenueChartData} barSize={24}>
                  <XAxis dataKey="month" tick={{ fill: "rgba(147,197,253,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: "#111C2E", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 12, fontSize: 12 }}
                    formatter={(v: number) => [`₹${v}L`, ""]} />
                  <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {tab === "kyc" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>KYC Verification Queue</h3>
              <p className="text-xs text-blue-400/50 mt-0.5">{kycQueue.filter(k => k.status === "pending").length} pending review</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
              style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)" }}>
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>
          <div className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
            {kycQueue.map((kyc, i) => (
              <div key={kyc.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/2 transition-colors"
                style={{ borderBottom: i < kycQueue.length - 1 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA" }}>
                  {kyc.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{kyc.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: kyc.type === "Driver" ? "rgba(59,130,246,0.15)" : "rgba(245,158,11,0.15)", color: kyc.type === "Driver" ? "#60A5FA" : "#F59E0B" }}>
                      {kyc.type}
                    </span>
                    <span className="text-xs font-mono text-blue-400/40">{kyc.id}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    {kyc.docs.map(d => (
                      <span key={d} className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(59,130,246,0.08)", color: "rgba(147,197,253,0.5)", border: "1px solid rgba(59,130,246,0.12)" }}>
                        {d}
                      </span>
                    ))}
                    <span className="text-xs text-blue-400/30">{kyc.submitted}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                    style={{ background: "rgba(16,185,129,0.15)", color: "#10B981", border: "1px solid rgba(16,185,129,0.25)" }}>
                    <CheckCircle className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                    style={{ background: "rgba(239,68,68,0.15)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.25)" }}>
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                    style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)" }}>
                    <Eye className="w-3.5 h-3.5" /> Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "disputes" && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Dispute Center</h3>
          <div className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
            {disputes.map((d, i) => (
              <div key={d.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/2 transition-colors"
                style={{ borderBottom: i < disputes.length - 1 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: d.priority === "high" ? "#EF4444" : "#F59E0B" }} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-blue-400/40">{d.id}</span>
                    <span className="text-sm font-semibold text-white">{d.type}</span>
                  </div>
                  <div className="text-xs text-blue-400/50 mt-0.5">{d.user} → {d.driver}</div>
                </div>
                <div className="text-sm font-bold text-white">{d.amount}</div>
                <span className="text-xs px-2 py-1 rounded-full font-medium"
                  style={{
                    background: d.status === "resolved" ? "rgba(16,185,129,0.1)" : d.status === "escrow" ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)",
                    color: d.status === "resolved" ? "#10B981" : d.status === "escrow" ? "#F59E0B" : "#EF4444"
                  }}>
                  {d.status}
                </span>
                <button className="px-3 py-1.5 rounded-xl text-xs font-semibold"
                  style={{ background: "rgba(59,130,246,0.12)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.2)" }}>
                  Resolve
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "safety" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            <h3 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>AI Safety Hub</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Women Safety Mode", active: true, count: "2,840 users", icon: Shield, color: "#EC4899" },
              { title: "Family Driver Mode", active: true, count: "1,220 bookings", icon: Users, color: "#3B82F6" },
              { title: "Real-time Monitoring", active: true, count: "12,880 drivers", icon: Activity, color: "#10B981" },
            ].map(feature => (
              <div key={feature.title} className="rounded-2xl p-5"
                style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${feature.color}25` }}>
                <div className="flex items-center justify-between mb-3">
                  <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: feature.color }} />
                    <span className="text-xs font-semibold" style={{ color: feature.color }}>Active</span>
                  </div>
                </div>
                <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{feature.title}</div>
                <div className="text-xs text-blue-300/40 mt-1">{feature.count}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(239,68,68,0.15)" }}>
            <div className="px-5 py-3" style={{ borderBottom: "1px solid rgba(239,68,68,0.1)" }}>
              <h4 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Safety Alerts</h4>
            </div>
            {safetyAlerts.map((alert, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-white/2 transition-colors"
                style={{ borderBottom: i < safetyAlerts.length - 1 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: alert.severity === "critical" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)" }}>
                  <AlertTriangle className="w-4 h-4" style={{ color: alert.severity === "critical" ? "#EF4444" : "#F59E0B" }} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{alert.type}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-blue-400/30" />
                    <span className="text-xs text-blue-400/50">{alert.location}</span>
                  </div>
                </div>
                <div className="text-xs text-blue-400/40">{alert.time}</div>
                <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{
                    background: alert.severity === "critical" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)",
                    color: alert.severity === "critical" ? "#EF4444" : "#F59E0B"
                  }}>
                  {alert.severity}
                </span>
                <button className="px-3 py-1.5 rounded-xl text-xs font-semibold"
                  style={{ background: "rgba(59,130,246,0.12)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.2)" }}>
                  Respond
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "users" && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>User Management</h3>
          <div className="grid grid-cols-4 gap-4 mb-4">
            {[
              { label: "Customers", count: "2,31,240", color: "#3B82F6" },
              { label: "Drivers", count: "12,880", color: "#10B981" },
              { label: "Fleet Owners", count: "3,420", color: "#F59E0B" },
              { label: "Delivery Agents", count: "8,460", color: "#8B5CF6" },
            ].map(u => (
              <div key={u.label} className="rounded-2xl p-4"
                style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${u.color}20` }}>
                <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{u.count}</div>
                <div className="text-xs mt-1" style={{ color: u.color }}>{u.label}</div>
              </div>
            ))}
          </div>
          {/* User table */}
          <div className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
            <div className="grid grid-cols-5 gap-4 px-5 py-3 text-xs font-semibold uppercase tracking-wider"
              style={{ borderBottom: "1px solid rgba(59,130,246,0.1)", color: "rgba(147,197,253,0.4)", fontFamily: "'JetBrains Mono', monospace" }}>
              <span>User</span><span>Type</span><span>City</span><span>Status</span><span>Action</span>
            </div>
            {[
              { name: "Priya Sharma", type: "Customer", city: "Bangalore", status: "active" },
              { name: "Ramesh Kumar", type: "Driver", city: "Delhi", status: "active" },
              { name: "Sunita Agarwal", type: "Owner", city: "Mumbai", status: "suspended" },
              { name: "Kiran Mehta", type: "Driver", city: "Chennai", status: "pending_kyc" },
              { name: "Anita Nair", type: "Customer", city: "Hyderabad", status: "active" },
            ].map((user, i) => (
              <div key={i} className="grid grid-cols-5 gap-4 px-5 py-3.5 items-center hover:bg-white/2 transition-colors"
                style={{ borderBottom: i < 4 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA" }}>
                    {user.name[0]}
                  </div>
                  <span className="text-sm font-medium text-white">{user.name}</span>
                </div>
                <span className="text-xs text-blue-300/60">{user.type}</span>
                <span className="text-xs text-blue-300/60">{user.city}</span>
                <span className="text-xs px-2 py-0.5 rounded-full w-fit"
                  style={{
                    background: user.status === "active" ? "rgba(16,185,129,0.1)" : user.status === "suspended" ? "rgba(239,68,68,0.1)" : "rgba(245,158,11,0.1)",
                    color: user.status === "active" ? "#10B981" : user.status === "suspended" ? "#EF4444" : "#F59E0B"
                  }}>
                  {user.status.replace("_", " ")}
                </span>
                <div className="flex gap-2">
                  <button className="px-2.5 py-1 rounded-lg text-xs"
                    style={{ background: "rgba(59,130,246,0.1)", color: "#60A5FA" }}>View</button>
                  <button className="px-2.5 py-1 rounded-lg text-xs"
                    style={{ background: "rgba(245,158,11,0.1)", color: "#F59E0B" }}>Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
