import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Car, Navigation, AlertTriangle, Crosshair, Layers, ZoomIn, ZoomOut } from "lucide-react";

const DRIVERS = [
  { id: 1, x: 35, y: 40, name: "Ramesh K.", rating: 4.96, eta: "3 min", type: "driver" },
  { id: 2, x: 60, y: 55, name: "Suresh P.", rating: 4.91, eta: "7 min", type: "driver" },
  { id: 3, x: 25, y: 65, name: "Kiran M.", rating: 4.88, eta: "5 min", type: "driver" },
  { id: 4, x: 70, y: 30, name: "Anil S.", rating: 4.93, eta: "9 min", type: "driver" },
  { id: 5, x: 50, y: 20, name: "Pradeep V.", rating: 4.85, eta: "12 min", type: "vehicle" },
];

const ROADS = [
  { x1: 0, y1: 50, x2: 100, y2: 50 },
  { x1: 50, y1: 0, x2: 50, y2: 100 },
  { x1: 20, y1: 0, x2: 80, y2: 100 },
  { x1: 0, y1: 20, x2: 100, y2: 80 },
];

export function LiveMap() {
  const [hoveredDriver, setHoveredDriver] = useState<number | null>(null);
  const [driverPositions, setDriverPositions] = useState(DRIVERS);
  const [showSOS, setShowSOS] = useState(false);
  const [layer, setLayer] = useState<"standard" | "traffic" | "satellite">("standard");

  // Animate drivers slowly
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverPositions(prev => prev.map(d => ({
        ...d,
        x: Math.min(95, Math.max(5, d.x + (Math.random() - 0.5) * 2)),
        y: Math.min(95, Math.max(5, d.y + (Math.random() - 0.5) * 2)),
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Map Controls Header */}
      <div className="flex items-center justify-between px-6 py-4 flex-shrink-0 z-10"
        style={{ background: "rgba(11,25,44,0.95)", borderBottom: "1px solid rgba(59,130,246,0.12)" }}>
        <div>
          <h2 className="text-base font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Map</h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400">{driverPositions.length} drivers nearby</span>
          </div>
        </div>
        <div className="flex gap-2">
          {(["standard", "traffic", "satellite"] as const).map(l => (
            <button key={l} onClick={() => setLayer(l)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize"
              style={{
                background: layer === l ? "rgba(59,130,246,0.2)" : "rgba(17,28,46,0.8)",
                border: `1px solid ${layer === l ? "rgba(59,130,246,0.4)" : "rgba(59,130,246,0.15)"}`,
                color: layer === l ? "#60A5FA" : "rgba(147,197,253,0.4)"
              }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative overflow-hidden" style={{ minHeight: 400 }}>
        {/* Map background */}
        <div className="absolute inset-0"
          style={{
            background: layer === "satellite"
              ? "linear-gradient(135deg, #0a1628 0%, #0d2040 50%, #0a1628 100%)"
              : layer === "traffic"
              ? "linear-gradient(135deg, #0b1929 0%, #0d1f38 100%)"
              : "linear-gradient(135deg, #0D1F38 0%, #0b192c 100%)"
          }}>

          {/* Grid pattern */}
          <div className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)`,
              backgroundSize: "40px 40px"
            }} />

          {/* Roads */}
          <svg className="absolute inset-0 w-full h-full">
            {ROADS.map((road, i) => (
              <line
                key={i}
                x1={`${road.x1}%`} y1={`${road.y1}%`}
                x2={`${road.x2}%`} y2={`${road.y2}%`}
                stroke={layer === "traffic" && i === 0 ? "rgba(245,158,11,0.5)" : "rgba(59,130,246,0.12)"}
                strokeWidth={i === 0 || i === 1 ? 3 : 1.5}
              />
            ))}

            {/* Traffic route */}
            {layer === "traffic" && (
              <>
                <line x1="0%" y1="50%" x2="45%" y2="50%" stroke="rgba(16,185,129,0.6)" strokeWidth={4} />
                <line x1="55%" y1="50%" x2="100%" y2="50%" stroke="rgba(245,158,11,0.5)" strokeWidth={4} />
              </>
            )}
          </svg>

          {/* City blocks */}
          {[
            { x: 10, y: 10, w: 15, h: 20 },
            { x: 55, y: 10, w: 20, h: 15 },
            { x: 10, y: 60, w: 18, h: 22 },
            { x: 65, y: 60, w: 22, h: 18 },
            { x: 30, y: 30, w: 12, h: 12 },
          ].map((block, i) => (
            <div key={i} className="absolute rounded-sm"
              style={{
                left: `${block.x}%`, top: `${block.y}%`,
                width: `${block.w}%`, height: `${block.h}%`,
                background: "rgba(59,130,246,0.04)",
                border: "1px solid rgba(59,130,246,0.06)"
              }} />
          ))}

          {/* User position */}
          <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
            <div className="relative">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{ border: "1px solid rgba(59,130,246,0.4)" }}
                  animate={{ scale: [1, 2 + i], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                />
              ))}
              <div className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: "#3B82F6", boxShadow: "0 0 16px rgba(59,130,246,0.8)" }}>
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>
          </div>

          {/* Driver markers */}
          {driverPositions.map(driver => (
            <motion.div
              key={driver.id}
              className="absolute"
              style={{ left: `${driver.x}%`, top: `${driver.y}%`, transform: "translate(-50%, -50%)" }}
              animate={{ left: `${driver.x}%`, top: `${driver.y}%` }}
              transition={{ duration: 3, ease: "easeInOut" }}
            >
              <div
                className="relative cursor-pointer"
                onMouseEnter={() => setHoveredDriver(driver.id)}
                onMouseLeave={() => setHoveredDriver(null)}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: driver.type === "vehicle" ? "rgba(139,92,246,0.9)" : "rgba(16,185,129,0.9)",
                    border: "2px solid white",
                    boxShadow: `0 4px 12px ${driver.type === "vehicle" ? "rgba(139,92,246,0.6)" : "rgba(16,185,129,0.6)"}`
                  }}>
                  {driver.type === "driver" ? <Navigation className="w-3.5 h-3.5 text-white" /> : <Car className="w-3.5 h-3.5 text-white" />}
                </div>

                <AnimatePresence>
                  {hoveredDriver === driver.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-36 rounded-xl p-3 z-30"
                      style={{
                        background: "#111C2E",
                        border: "1px solid rgba(59,130,246,0.25)",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.5)"
                      }}>
                      <div className="text-xs font-bold text-white mb-1">{driver.name}</div>
                      <div className="text-xs text-amber-400">★ {driver.rating}</div>
                      <div className="text-xs text-emerald-400 mt-0.5">ETA: {driver.eta}</div>
                      <button className="w-full mt-2 py-1.5 rounded-lg text-xs font-semibold text-white"
                        style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)" }}>
                        Book
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}

          {/* Location labels */}
          {[
            { label: "Koramangala", x: 15, y: 65 },
            { label: "MG Road", x: 45, y: 48 },
            { label: "Whitefield", x: 68, y: 62 },
            { label: "Airport", x: 68, y: 12 },
          ].map(loc => (
            <div key={loc.label} className="absolute text-xs font-medium pointer-events-none"
              style={{ left: `${loc.x}%`, top: `${loc.y}%`, color: "rgba(147,197,253,0.35)" }}>
              {loc.label}
            </div>
          ))}
        </div>

        {/* Map UI overlays */}

        {/* Zoom controls */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-2">
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:scale-105 transition-all"
            style={{ background: "rgba(17,28,46,0.9)", border: "1px solid rgba(59,130,246,0.2)", color: "#60A5FA" }}>
            <ZoomIn className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:scale-105 transition-all"
            style={{ background: "rgba(17,28,46,0.9)", border: "1px solid rgba(59,130,246,0.2)", color: "#60A5FA" }}>
            <ZoomOut className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:scale-105 transition-all"
            style={{ background: "rgba(17,28,46,0.9)", border: "1px solid rgba(59,130,246,0.2)", color: "#60A5FA" }}>
            <Crosshair className="w-4 h-4" />
          </button>
        </div>

        {/* Floating SOS button */}
        <div className="absolute right-4 bottom-4">
          <motion.button
            onClick={() => setShowSOS(!showSOS)}
            className="relative w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-white font-bold"
            style={{
              background: "linear-gradient(135deg, #EF4444, #DC2626)",
              boxShadow: "0 0 30px rgba(239,68,68,0.6), 0 0 60px rgba(239,68,68,0.2)"
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{ border: "2px solid rgba(239,68,68,0.6)" }}
              animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <AlertTriangle className="w-6 h-6 mb-0.5" />
            <span className="text-xs font-black" style={{ fontSize: "10px" }}>SOS</span>
          </motion.button>
        </div>

        {/* Search bar floating */}
        <div className="absolute top-4 left-4 right-20">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{
              background: "rgba(17,28,46,0.95)",
              border: "1px solid rgba(59,130,246,0.2)",
              backdropFilter: "blur(12px)"
            }}>
            <MapPin className="w-4 h-4 text-blue-400/60 flex-shrink-0" />
            <input placeholder="Search destination..."
              className="bg-transparent border-none outline-none text-sm text-white placeholder:text-blue-400/30 flex-1" />
          </div>
        </div>

        {/* Driver count chip */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{
              background: "rgba(17,28,46,0.95)",
              border: "1px solid rgba(16,185,129,0.25)",
              backdropFilter: "blur(12px)"
            }}>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-400">5 nearby</span>
          </div>
        </div>
      </div>

      {/* Bottom panel */}
      <div className="flex-shrink-0 px-6 py-4 overflow-x-auto"
        style={{ background: "rgba(11,25,44,0.95)", borderTop: "1px solid rgba(59,130,246,0.12)" }}>
        <div className="flex gap-3">
          {driverPositions.map(driver => (
            <div key={driver.id}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl flex-shrink-0 cursor-pointer hover:bg-white/3 transition-colors"
              style={{
                background: "rgba(17,28,46,0.8)",
                border: "1px solid rgba(59,130,246,0.15)",
                minWidth: 180
              }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: driver.type === "vehicle" ? "rgba(139,92,246,0.15)" : "rgba(16,185,129,0.15)"
                }}>
                {driver.type === "driver"
                  ? <Navigation className="w-5 h-5 text-emerald-400" />
                  : <Car className="w-5 h-5 text-violet-400" />}
              </div>
              <div>
                <div className="text-sm font-semibold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{driver.name}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-amber-400">★ {driver.rating}</span>
                  <span className="text-xs text-blue-400/40">·</span>
                  <span className="text-xs text-emerald-400">{driver.eta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SOS Modal */}
      <AnimatePresence>
        {showSOS && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowSOS(false)}>
            <motion.div className="w-80 rounded-3xl p-8 text-center"
              style={{ background: "#111C2E", border: "1px solid rgba(239,68,68,0.3)" }}
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)" }}>
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Emergency SOS</h3>
              <p className="text-sm text-blue-300/50 mb-6">Your location will be shared with emergency contacts and DriveMate Safety team.</p>
              <button className="w-full py-4 rounded-2xl font-bold text-lg text-white"
                style={{ background: "linear-gradient(135deg, #EF4444, #DC2626)", boxShadow: "0 4px 20px rgba(239,68,68,0.4)" }}
                onClick={() => setShowSOS(false)}>
                Send SOS Alert
              </button>
              <button onClick={() => setShowSOS(false)} className="w-full mt-3 py-3 rounded-2xl text-sm text-blue-400/60 hover:text-blue-400 transition-colors">
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
