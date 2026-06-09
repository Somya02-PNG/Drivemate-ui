import { useState } from "react";
import { Navigation, Star, ChevronRight, Download } from "lucide-react";

const trips = [
  { id: "TRP001", date: "Today, 06:30 AM", from: "Koramangala 5th Block", to: "Kempegowda Int'l Airport", driver: "Ramesh Kumar", vehicle: "KA05 MN 1234 · Swift Dzire", amount: "₹648", status: "completed", rating: 5, duration: "48 min", distance: "32.4 km" },
  { id: "TRP002", date: "Yesterday, 2:15 PM", from: "Indiranagar", to: "Electronic City Phase 2", driver: "Suresh Pillai", vehicle: "KA09 AB 4567 · Honda Amaze", amount: "₹280", status: "completed", rating: 4, duration: "34 min", distance: "18.2 km" },
  { id: "TRP003", date: "Jun 6, 09:00 AM", from: "MG Road", to: "Whitefield", driver: "Kiran Patil", vehicle: "KA01 CD 8910 · Innova Crysta", amount: "₹412", status: "upcoming", rating: null, duration: "55 min", distance: "26.8 km" },
  { id: "TRP004", date: "Jun 5, 11:00 AM", from: "Marathahalli", to: "Hebbal", driver: "Anil Sharma", vehicle: "KA03 EF 2345 · Dzire", amount: "₹195", status: "cancelled", rating: null, duration: "—", distance: "14.6 km" },
  { id: "TRP005", date: "Jun 4, 08:00 AM", from: "Bellandur", to: "Manyata Tech Park", driver: "Pradeep Nair", vehicle: "KA06 GH 6789 · Honda City", amount: "₹240", status: "completed", rating: 5, duration: "28 min", distance: "12.1 km" },
];

const filterOptions = ["all", "completed", "upcoming", "cancelled"];

export function HistoryModule() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = trips.filter(t => filter === "all" || t.status === filter);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Trip History</h2>
          <p className="text-sm text-blue-400/40 mt-0.5">{trips.filter(t => t.status === "completed").length} completed trips</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
          style={{ background: "rgba(59,130,246,0.12)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.2)" }}>
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {filterOptions.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all"
            style={{
              background: filter === f ? "rgba(59,130,246,0.2)" : "rgba(17,28,46,0.8)",
              border: `1px solid ${filter === f ? "rgba(59,130,246,0.4)" : "rgba(59,130,246,0.15)"}`,
              color: filter === f ? "#60A5FA" : "rgba(147,197,253,0.4)"
            }}>
            {f}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-px" style={{ background: "rgba(59,130,246,0.12)" }} />
        <div className="space-y-4">
          {filtered.map(trip => (
            <div key={trip.id} className="relative pl-16">
              {/* Timeline dot */}
              <div className="absolute left-7 top-6 w-2.5 h-2.5 rounded-full -translate-x-1/2 z-10"
                style={{
                  background: trip.status === "completed" ? "#10B981" : trip.status === "upcoming" ? "#F59E0B" : "#EF4444",
                  boxShadow: `0 0 8px ${trip.status === "completed" ? "#10B981" : trip.status === "upcoming" ? "#F59E0B" : "#EF4444"}60`
                }} />

              <div
                className="rounded-2xl overflow-hidden cursor-pointer"
                style={{
                  background: "rgba(17,28,46,0.8)",
                  border: expanded === trip.id ? "1px solid rgba(59,130,246,0.3)" : "1px solid rgba(59,130,246,0.12)"
                }}
                onClick={() => setExpanded(expanded === trip.id ? null : trip.id)}
              >
                <div className="flex items-center gap-4 px-5 py-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: trip.status === "completed" ? "rgba(16,185,129,0.1)" : trip.status === "upcoming" ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)"
                    }}>
                    <Navigation className="w-5 h-5"
                      style={{ color: trip.status === "completed" ? "#10B981" : trip.status === "upcoming" ? "#F59E0B" : "#EF4444" }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{trip.from}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-blue-400/40 flex-shrink-0" />
                          <span className="text-sm text-blue-200/70">{trip.to}</span>
                        </div>
                        <div className="text-xs text-blue-400/40 mt-0.5">
                          {trip.driver} · {trip.date}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <div className="text-sm font-bold text-white">{trip.amount}</div>
                        <span className="text-xs px-2 py-0.5 rounded-full mt-0.5 inline-block"
                          style={{
                            background: trip.status === "completed" ? "rgba(16,185,129,0.1)" : trip.status === "upcoming" ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)",
                            color: trip.status === "completed" ? "#10B981" : trip.status === "upcoming" ? "#F59E0B" : "#EF4444"
                          }}>
                          {trip.status}
                        </span>
                      </div>
                    </div>
                    {trip.rating && (
                      <div className="flex items-center gap-1 mt-1.5">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className={`w-3 h-3 ${j < trip.rating! ? "fill-amber-400 text-amber-400" : "text-blue-400/20"}`} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Expanded details */}
                {expanded === trip.id && (
                  <div className="px-5 pb-4 pt-0" style={{ borderTop: "1px solid rgba(59,130,246,0.08)" }}>
                    <div className="grid grid-cols-3 gap-4 mt-3">
                      <div className="text-center p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                        <div className="text-sm font-bold text-white">{trip.duration}</div>
                        <div className="text-xs text-blue-400/40 mt-0.5">Duration</div>
                      </div>
                      <div className="text-center p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                        <div className="text-sm font-bold text-white">{trip.distance}</div>
                        <div className="text-xs text-blue-400/40 mt-0.5">Distance</div>
                      </div>
                      <div className="text-center p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                        <div className="text-xs font-mono text-blue-400/60 leading-relaxed">{trip.vehicle}</div>
                        <div className="text-xs text-blue-400/40 mt-0.5">Vehicle</div>
                      </div>
                    </div>
                    {trip.status === "completed" && (
                      <div className="flex gap-3 mt-3">
                        <button className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
                          style={{ background: "rgba(59,130,246,0.12)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.2)" }}>
                          Download Receipt
                        </button>
                        <button className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
                          style={{ background: "rgba(139,92,246,0.12)", color: "#C4B5FD", border: "1px solid rgba(139,92,246,0.2)" }}>
                          Book Again
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
