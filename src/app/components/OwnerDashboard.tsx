import { useState } from "react";
import { motion } from "motion/react";
import {
  Car, TrendingUp, Calendar, AlertTriangle, Plus, Edit,
  FileText, Shield, Camera, ChevronRight, BarChart3, Truck
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from "recharts";

const fleetVehicles = [
  { id: "KA01AB1234", model: "Toyota Innova Crysta", type: "SUV", status: "active", earnings: "₹8,200", bookings: 12, occupancy: 82, plate: "KA01 AB 1234", color: "#3B82F6" },
  { id: "KA02CD5678", model: "Maruti Swift Dzire", type: "Sedan", status: "active", earnings: "₹4,800", bookings: 18, occupancy: 74, plate: "KA02 CD 5678", color: "#10B981" },
  { id: "KA03EF9012", model: "Honda Amaze", type: "Sedan", status: "maintenance", earnings: "₹0", bookings: 0, occupancy: 0, plate: "KA03 EF 9012", color: "#F59E0B" },
  { id: "KA04GH3456", model: "Hyundai Creta", type: "SUV", status: "active", earnings: "₹6,400", bookings: 9, occupancy: 68, plate: "KA04 GH 3456", color: "#8B5CF6" },
];

const revenueData = [
  { month: "Jan", revenue: 42000, bookings: 96 },
  { month: "Feb", revenue: 58000, bookings: 128 },
  { month: "Mar", revenue: 52000, bookings: 115 },
  { month: "Apr", revenue: 71000, bookings: 154 },
  { month: "May", revenue: 68000, bookings: 148 },
  { month: "Jun", revenue: 84200, bookings: 184 },
];

const utilizationData = [
  { name: "Active", value: 75, color: "#10B981" },
  { name: "Maintenance", value: 10, color: "#F59E0B" },
  { name: "Idle", value: 15, color: "rgba(59,130,246,0.3)" },
];

const maintenanceAlerts = [
  { vehicle: "KA03 EF 9012", issue: "Oil change due", severity: "high", date: "Today" },
  { vehicle: "KA01 AB 1234", issue: "Tyre rotation", severity: "medium", date: "In 3 days" },
  { vehicle: "KA04 GH 3456", issue: "Insurance renewal", severity: "low", date: "In 8 days" },
];

export function OwnerDashboard() {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [showAddVehicle, setShowAddVehicle] = useState(false);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Fleet Size", value: "4", sub: "3 active, 1 maintenance", icon: Truck, color: "#3B82F6" },
          { label: "Monthly Revenue", value: "₹84,200", sub: "+22% vs last month", icon: TrendingUp, color: "#10B981" },
          { label: "Total Bookings", value: "184", sub: "This month", icon: Calendar, color: "#F59E0B" },
          { label: "Avg Occupancy", value: "74.8%", sub: "All vehicles", icon: BarChart3, color: "#8B5CF6" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-5"
            style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${stat.color}22` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ background: `${stat.color}15` }}>
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stat.value}</div>
            <div className="text-xs text-blue-300/50 mt-0.5">{stat.label}</div>
            <div className="text-xs mt-1 font-medium" style={{ color: stat.color }}>{stat.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Revenue Chart + Utilization */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h3 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Revenue Trends</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "rgba(147,197,253,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "#111C2E", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 12, fontSize: 12 }}
                formatter={(v: number) => [`₹${v.toLocaleString()}`, "Revenue"]}
                labelStyle={{ color: "rgba(147,197,253,0.7)" }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <h3 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Fleet Utilization</h3>
          <div className="flex justify-center mb-4">
            <PieChart width={140} height={140}>
              <Pie data={utilizationData} cx={70} cy={70} innerRadius={45} outerRadius={65}
                dataKey="value" strokeWidth={0}>
                {utilizationData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
            </PieChart>
          </div>
          <div className="space-y-2">
            {utilizationData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs text-blue-300/60">{item.name}</span>
                </div>
                <span className="text-xs font-semibold text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fleet Management */}
      <div className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
          <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>My Fleet</h3>
          <button onClick={() => setShowAddVehicle(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
            style={{ background: "rgba(59,130,246,0.15)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.25)" }}>
            <Plus className="w-3.5 h-3.5" /> Add Vehicle
          </button>
        </div>
        <div className="divide-y" style={{ borderColor: "rgba(59,130,246,0.06)" }}>
          {fleetVehicles.map((v) => (
            <div key={v.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/2 transition-colors cursor-pointer"
              onClick={() => setSelectedVehicle(v.id === selectedVehicle ? null : v.id)}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${v.color}15`, border: `1px solid ${v.color}25` }}>
                <Car className="w-5 h-5" style={{ color: v.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">{v.model}</div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs font-mono text-blue-400/50">{v.plate}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: v.status === "active" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                      color: v.status === "active" ? "#10B981" : "#F59E0B"
                    }}>
                    {v.status}
                  </span>
                </div>
              </div>
              <div className="text-center px-4">
                <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{v.earnings}</div>
                <div className="text-xs text-blue-400/40">today</div>
              </div>
              <div className="text-center px-4">
                <div className="text-sm font-bold text-white">{v.bookings}</div>
                <div className="text-xs text-blue-400/40">bookings</div>
              </div>
              <div className="w-24">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-blue-400/40">Occupancy</span>
                  <span className="text-xs font-semibold" style={{ color: v.color }}>{v.occupancy}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                  <div className="h-full rounded-full" style={{ width: `${v.occupancy}%`, background: v.color }} />
                </div>
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors">
                  <Edit className="w-3.5 h-3.5 text-blue-400/50" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Maintenance Alerts + Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(245,158,11,0.2)" }}>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Maintenance Alerts</h3>
          </div>
          <div className="space-y-3">
            {maintenanceAlerts.map((alert) => (
              <div key={alert.vehicle + alert.issue} className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: alert.severity === "high" ? "rgba(239,68,68,0.08)" : alert.severity === "medium" ? "rgba(245,158,11,0.08)" : "rgba(59,130,246,0.08)",
                  border: `1px solid ${alert.severity === "high" ? "rgba(239,68,68,0.2)" : alert.severity === "medium" ? "rgba(245,158,11,0.2)" : "rgba(59,130,246,0.15)"}`
                }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: alert.severity === "high" ? "#EF4444" : alert.severity === "medium" ? "#F59E0B" : "#3B82F6" }} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{alert.issue}</div>
                  <div className="text-xs text-blue-400/40 mt-0.5">{alert.vehicle}</div>
                </div>
                <div className="text-xs font-medium" style={{
                  color: alert.severity === "high" ? "#EF4444" : alert.severity === "medium" ? "#F59E0B" : "#60A5FA"
                }}>{alert.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-5"
          style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Digital Custody</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { doc: "RC Certificate", status: "verified", icon: FileText },
              { doc: "Insurance", status: "verified", icon: Shield },
              { doc: "PUC", status: "expiring", icon: AlertTriangle },
              { doc: "Inspection Photos", status: "pending", icon: Camera },
            ].map(doc => (
              <div key={doc.doc} className="p-3 rounded-xl cursor-pointer hover:bg-white/3 transition-colors"
                style={{ border: "1px solid rgba(59,130,246,0.1)" }}>
                <doc.icon className="w-4 h-4 mb-2"
                  style={{ color: doc.status === "verified" ? "#10B981" : doc.status === "expiring" ? "#F59E0B" : "#6B8DB8" }} />
                <div className="text-xs font-medium text-white">{doc.doc}</div>
                <div className="text-xs mt-0.5 capitalize"
                  style={{ color: doc.status === "verified" ? "#10B981" : doc.status === "expiring" ? "#F59E0B" : "#6B8DB8" }}>
                  {doc.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
