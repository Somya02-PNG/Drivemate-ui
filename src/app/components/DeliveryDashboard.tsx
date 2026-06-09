import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Package, MapPin, Clock, CheckCircle, Navigation, AlertTriangle,
  Camera, FileSignature, Truck, ChevronRight, ChevronDown, User,
  Phone, RotateCcw, Upload, X, Plus, Zap
} from "lucide-react";

const dispatchQueue = [
  {
    id: "DEL-8841", priority: "urgent", customer: "Sneha Reddy", phone: "+91 99887 76655",
    pickup: "Jayanagar 4th Block, Bangalore", drop: "Indiranagar 100ft Road",
    items: "Electronics — Laptop + Accessories", weight: "4.2 kg",
    pickupTime: "09:00 AM", eta: "09:45 AM", status: "pickup", distance: "8.4 km", color: "#EF4444"
  },
  {
    id: "DEL-8842", priority: "high", customer: "Ravi Shankar", phone: "+91 98765 11223",
    pickup: "MG Road, Bangalore", drop: "Whitefield Main Road",
    items: "Pharma — Temperature Sensitive", weight: "1.1 kg",
    pickupTime: "10:30 AM", eta: "11:20 AM", status: "assigned", distance: "22.3 km", color: "#F59E0B"
  },
  {
    id: "DEL-8843", priority: "normal", customer: "Priya Menon", phone: "+91 87654 33211",
    pickup: "Koramangala 5th Block", drop: "Hebbal Outer Ring Road",
    items: "Documents — Legal Papers", weight: "0.3 kg",
    pickupTime: "12:00 PM", eta: "12:50 PM", status: "pending", distance: "16.1 km", color: "#3B82F6"
  },
  {
    id: "DEL-8844", priority: "normal", customer: "Amit Verma", phone: "+91 76543 22100",
    pickup: "Electronic City Phase 2", drop: "BTM Layout 2nd Stage",
    items: "Clothing — Fashion Apparel", weight: "2.8 kg",
    pickupTime: "02:15 PM", eta: "03:10 PM", status: "pending", distance: "14.8 km", color: "#10B981"
  },
];

const vehicleParts = [
  { id: "front", label: "Front", icon: "↑", description: "Front bumper, bonnet, headlights" },
  { id: "back", label: "Rear", icon: "↓", description: "Boot, tail lights, rear bumper" },
  { id: "left", label: "Left", icon: "←", description: "Left doors, mirrors, windows" },
  { id: "right", label: "Right", icon: "→", description: "Right doors, mirrors, windows" },
];

const todayStats = [
  { label: "Deliveries Done", value: "8", max: 12, color: "#10B981" },
  { label: "Km Covered", value: "84.2", max: 150, color: "#3B82F6" },
  { label: "Earnings Today", value: "₹1,240", max: null, color: "#F59E0B" },
  { label: "On-Time Rate", value: "96%", max: null, color: "#8B5CF6" },
];

type TabType = "queue" | "handover" | "active";

export function DeliveryDashboard({ defaultTab }: { defaultTab?: TabType }) {
  const [activeTab, setActiveTab] = useState<TabType>(defaultTab ?? "queue");
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null);
  const [uploadedPhotos, setUploadedPhotos] = useState<Record<string, boolean>>({});
  const [signatureDone, setSignatureDone] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [handoverStep, setHandoverStep] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lastPos, setLastPos] = useState<{ x: number; y: number } | null>(null);

  const handlePhotoUpload = (partId: string) => {
    setUploadedPhotos(prev => ({ ...prev, [partId]: true }));
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const rect = canvasRef.current!.getBoundingClientRect();
    setLastPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !lastPos || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.strokeStyle = "#60A5FA";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastPos.x, lastPos.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    setLastPos({ x, y });
    setSignatureDone(true);
  };

  const handleCanvasMouseUp = () => setIsDrawing(false);

  const clearSignature = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setSignatureDone(false);
  };

  const allPhotosUploaded = vehicleParts.every(p => uploadedPhotos[p.id]);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Header */}
      <div className="rounded-3xl p-5 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(5,150,105,0.08))",
          border: "1px solid rgba(16,185,129,0.25)"
        }}>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute right-0 top-0" style={{ fontSize: 120 }}>📦</div>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Delivery Agent Dashboard
              </span>
            </div>
            <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Arjun Nair — Agent #DA-2291
            </h2>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-semibold text-emerald-400">On Duty</span>
          </div>
        </div>

        {/* Today Stats */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          {todayStats.map(stat => (
            <div key={stat.label} className="rounded-xl p-3"
              style={{ background: "rgba(11,25,44,0.6)", border: `1px solid ${stat.color}20` }}>
              <div className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-xs text-blue-300/40 mt-0.5">{stat.label}</div>
              {stat.max && (
                <div className="mt-2 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                  <div className="h-full rounded-full" style={{
                    width: `${Math.min(100, (parseFloat(stat.value) / stat.max) * 100)}%`,
                    background: stat.color
                  }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tab Nav */}
      <div className="flex gap-2">
        {([
          { key: "queue", label: "Dispatch Queue", count: dispatchQueue.length },
          { key: "active", label: "Active Delivery", count: 1 },
          { key: "handover", label: "Smart Handover", count: null },
        ] as { key: TabType; label: string; count: number | null }[]).map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: activeTab === tab.key ? "rgba(16,185,129,0.2)" : "rgba(17,28,46,0.8)",
              border: `1px solid ${activeTab === tab.key ? "rgba(16,185,129,0.4)" : "rgba(59,130,246,0.15)"}`,
              color: activeTab === tab.key ? "#10B981" : "rgba(147,197,253,0.5)"
            }}>
            {tab.label}
            {tab.count !== null && (
              <span className="px-2 py-0.5 rounded-full text-xs"
                style={{ background: activeTab === tab.key ? "rgba(16,185,129,0.2)" : "rgba(59,130,246,0.1)", color: activeTab === tab.key ? "#10B981" : "#60A5FA" }}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Dispatch Queue */}
      {activeTab === "queue" && (
        <div className="space-y-3">
          {dispatchQueue.map((delivery, i) => (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: "rgba(17,28,46,0.8)",
                border: selectedDelivery === delivery.id ? `1px solid ${delivery.color}50` : "1px solid rgba(59,130,246,0.15)"
              }}
              onClick={() => setSelectedDelivery(selectedDelivery === delivery.id ? null : delivery.id)}
            >
              <div className="flex items-center gap-4 px-5 py-4">
                {/* Priority indicator */}
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full" style={{ background: delivery.color,
                    boxShadow: `0 0 6px ${delivery.color}` }} />
                  <div className="text-xs font-mono text-blue-400/40">{delivery.id.split("-")[1]}</div>
                </div>

                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${delivery.color}15`, border: `1px solid ${delivery.color}25` }}>
                  <Package className="w-5 h-5" style={{ color: delivery.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {delivery.customer}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold capitalize"
                      style={{
                        background: `${delivery.color}15`,
                        color: delivery.color,
                        border: `1px solid ${delivery.color}25`
                      }}>
                      {delivery.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-blue-400/50">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{delivery.pickup}</span>
                    <span className="text-blue-400/30">→</span>
                    <span className="truncate">{delivery.drop}</span>
                  </div>
                  <div className="text-xs text-blue-400/40 mt-0.5">{delivery.items} · {delivery.weight}</div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-bold text-white">{delivery.distance}</div>
                  <div className="flex items-center gap-1 mt-0.5 justify-end">
                    <Clock className="w-3 h-3 text-blue-400/40" />
                    <span className="text-xs text-blue-400/40">{delivery.pickupTime}</span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
                    style={{
                      background: delivery.status === "pickup" ? "rgba(239,68,68,0.1)" : delivery.status === "assigned" ? "rgba(245,158,11,0.1)" : "rgba(59,130,246,0.1)",
                      color: delivery.status === "pickup" ? "#EF4444" : delivery.status === "assigned" ? "#F59E0B" : "#60A5FA"
                    }}>
                    {delivery.status}
                  </span>
                </div>
              </div>

              {/* Expanded */}
              <AnimatePresence>
                {selectedDelivery === delivery.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                    style={{ borderTop: "1px solid rgba(59,130,246,0.08)" }}
                  >
                    <div className="px-5 py-4 grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-blue-400/40 mb-2">Pickup Location</div>
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1 flex-shrink-0" />
                          <span className="text-sm text-blue-100">{delivery.pickup}</span>
                        </div>
                        <div className="flex items-start gap-2 mt-2">
                          <div className="w-2 h-2 rounded-full bg-red-400 mt-1 flex-shrink-0" />
                          <span className="text-sm text-blue-100">{delivery.drop}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-3 text-xs text-blue-400/50">
                          <Phone className="w-3 h-3" />
                          <span>{delivery.phone}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white transition-all hover:scale-105"
                          onClick={() => setActiveTab("active")}
                          style={{ background: `linear-gradient(135deg, ${delivery.color}, ${delivery.color}99)` }}>
                          <Navigation className="w-4 h-4" /> Navigate to Pickup
                        </button>
                        <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold"
                          style={{ background: "rgba(59,130,246,0.12)", color: "#60A5FA", border: "1px solid rgba(59,130,246,0.2)" }}>
                          <Phone className="w-4 h-4" /> Call Customer
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}

      {/* Active Delivery */}
      {activeTab === "active" && (
        <div className="space-y-4">
          <div className="rounded-3xl p-6 relative overflow-hidden"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(239,68,68,0.25)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                  <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">DEL-8841 · URGENT</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Sneha Reddy — Electronics
                </h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>42 min</div>
                <div className="text-xs text-blue-400/40">ETA remaining</div>
              </div>
            </div>

            {/* Route visualization */}
            <div className="relative py-4">
              <div className="absolute left-5 top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, #10B981, #EF4444)" }} />
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                  style={{ background: "rgba(16,185,129,0.15)", border: "2px solid #10B981" }}>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-emerald-400 font-semibold mb-0.5">PICKED UP · 09:12 AM</div>
                  <div className="text-sm font-medium text-white">Jayanagar 4th Block, Bangalore</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                  style={{ background: "rgba(239,68,68,0.15)", border: "2px solid rgba(239,68,68,0.5)" }}>
                  <MapPin className="w-5 h-5 text-red-400" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-blue-400/50 font-semibold mb-0.5">DROP · 09:45 AM</div>
                  <div className="text-sm font-medium text-white">Indiranagar 100ft Road</div>
                </div>
              </div>
            </div>

            {/* Package details */}
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { label: "Weight", value: "4.2 kg", icon: Package },
                { label: "Distance", value: "8.4 km", icon: MapPin },
                { label: "Earn", value: "₹180", icon: Zap },
              ].map(item => (
                <div key={item.label} className="p-3 rounded-xl text-center"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(59,130,246,0.1)" }}>
                  <item.icon className="w-4 h-4 mx-auto mb-1 text-blue-400/50" />
                  <div className="text-sm font-bold text-white">{item.value}</div>
                  <div className="text-xs text-blue-400/40">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-4">
              <button className="flex-1 py-3 rounded-xl font-bold text-sm text-white"
                style={{ background: "linear-gradient(135deg, #10B981, #059669)", boxShadow: "0 4px 20px rgba(16,185,129,0.3)" }}>
                <Navigation className="inline w-4 h-4 mr-1.5" /> Navigate
              </button>
              <button onClick={() => setActiveTab("handover")}
                className="flex-1 py-3 rounded-xl font-bold text-sm text-white"
                style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)" }}>
                <FileSignature className="inline w-4 h-4 mr-1.5" /> Smart Handover
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smart Handover */}
      {activeTab === "handover" && (
        <div className="space-y-5">
          <div>
            <h3 className="text-base font-bold text-white mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Smart Handover Protocol
            </h3>
            <p className="text-xs text-blue-400/50">Document vehicle condition before and after delivery. All photos are encrypted and timestamped.</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2">
            {["Photos", "Signature", "Complete"].map((step, i) => (
              <div key={step} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all`}
                  style={{
                    background: i < handoverStep ? "#10B981" : i === handoverStep ? "rgba(59,130,246,0.3)" : "rgba(255,255,255,0.05)",
                    border: i <= handoverStep ? "none" : "1px solid rgba(59,130,246,0.2)",
                    color: i <= handoverStep ? "white" : "rgba(147,197,253,0.4)"
                  }}>
                  {i < handoverStep ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                <span className="text-xs" style={{ color: i <= handoverStep ? "white" : "rgba(147,197,253,0.4)" }}>{step}</span>
                {i < 2 && <div className="flex-1 h-px mx-2" style={{ background: i < handoverStep ? "#10B981" : "rgba(59,130,246,0.15)" }} />}
              </div>
            ))}
          </div>

          {/* 3D Vehicle Diagram */}
          <div className="rounded-3xl p-6 relative"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
            <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Vehicle Inspection Photos
            </h4>

            {/* Vehicle diagram */}
            <div className="relative w-48 h-32 mx-auto mb-6">
              {/* Vehicle body (simplified top-down view) */}
              <div className="absolute inset-4 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(59,130,246,0.1)", border: "2px solid rgba(59,130,246,0.3)" }}>
                <Truck className="w-12 h-12 text-blue-400/40" />
              </div>
              {/* Photo indicators around car */}
              {[
                { id: "front", pos: "top-0 left-1/2 -translate-x-1/2", label: "↑" },
                { id: "back", pos: "bottom-0 left-1/2 -translate-x-1/2", label: "↓" },
                { id: "left", pos: "left-0 top-1/2 -translate-y-1/2", label: "←" },
                { id: "right", pos: "right-0 top-1/2 -translate-y-1/2", label: "→" },
              ].map(part => (
                <button
                  key={part.id}
                  onClick={() => handlePhotoUpload(part.id)}
                  className={`absolute ${part.pos} w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:scale-110`}
                  style={{
                    background: uploadedPhotos[part.id] ? "rgba(16,185,129,0.8)" : "rgba(59,130,246,0.2)",
                    border: uploadedPhotos[part.id] ? "2px solid #10B981" : "2px solid rgba(59,130,246,0.4)",
                    color: "white",
                    boxShadow: uploadedPhotos[part.id] ? "0 0 12px rgba(16,185,129,0.5)" : "none"
                  }}>
                  {uploadedPhotos[part.id] ? <CheckCircle className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                </button>
              ))}
            </div>

            {/* Photo upload grid */}
            <div className="grid grid-cols-4 gap-3">
              {vehicleParts.map(part => (
                <div key={part.id} className="text-center">
                  <motion.button
                    onClick={() => handlePhotoUpload(part.id)}
                    className="w-full aspect-square rounded-2xl flex flex-col items-center justify-center gap-1.5 mb-2 transition-all"
                    style={{
                      background: uploadedPhotos[part.id] ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.03)",
                      border: `2px dashed ${uploadedPhotos[part.id] ? "rgba(16,185,129,0.4)" : "rgba(59,130,246,0.2)"}`,
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {uploadedPhotos[part.id] ? (
                      <>
                        <CheckCircle className="w-6 h-6 text-emerald-400" />
                        <span className="text-xs text-emerald-400 font-semibold">Saved</span>
                      </>
                    ) : (
                      <>
                        <Camera className="w-6 h-6 text-blue-400/40" />
                        <span className="text-xs text-blue-400/40">Tap</span>
                      </>
                    )}
                  </motion.button>
                  <div className="text-xs font-semibold" style={{ color: uploadedPhotos[part.id] ? "#10B981" : "rgba(147,197,253,0.5)" }}>
                    {part.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-4 pt-4"
              style={{ borderTop: "1px solid rgba(59,130,246,0.1)" }}>
              <span className="text-xs text-blue-400/40">
                {Object.keys(uploadedPhotos).length}/4 photos uploaded
              </span>
              {allPhotosUploaded && (
                <button onClick={() => setHandoverStep(1)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #10B981, #059669)" }}>
                  Continue <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Digital Signature */}
          <div className="rounded-3xl p-6"
            style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Customer Signature
                </h4>
                <p className="text-xs text-blue-400/40 mt-0.5">Sneha Reddy confirms receipt of parcel</p>
              </div>
              <button onClick={clearSignature}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{ color: "rgba(147,197,253,0.5)", border: "1px solid rgba(59,130,246,0.15)" }}>
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden relative"
              style={{
                border: `2px dashed ${signatureDone ? "rgba(59,130,246,0.5)" : "rgba(59,130,246,0.2)"}`,
                background: "rgba(11,25,44,0.6)"
              }}>
              <canvas
                ref={canvasRef}
                width={500}
                height={140}
                className="w-full cursor-crosshair"
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseUp}
              />
              {!signatureDone && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="flex items-center gap-2 text-blue-400/25">
                    <FileSignature className="w-5 h-5" />
                    <span className="text-sm">Draw signature here</span>
                  </div>
                </div>
              )}
            </div>

            {signatureDone && (
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setHandoverStep(2)}
                className="w-full mt-4 py-4 rounded-2xl font-bold text-base text-white"
                style={{
                  background: "linear-gradient(135deg, #10B981, #059669)",
                  boxShadow: "0 4px 24px rgba(16,185,129,0.4)"
                }}>
                <CheckCircle className="inline w-5 h-5 mr-2" />
                Complete Handover
              </motion.button>
            )}
          </div>

          {handoverStep === 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl p-8 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.08))",
                border: "1px solid rgba(16,185,129,0.3)"
              }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(16,185,129,0.2)", border: "2px solid rgba(16,185,129,0.4)" }}>
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Delivery Completed!
              </h3>
              <p className="text-sm text-blue-300/60 mb-4">Handover proof submitted. ₹180 credited to your wallet.</p>
              <div className="text-3xl font-black text-emerald-400" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>+₹180</div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
