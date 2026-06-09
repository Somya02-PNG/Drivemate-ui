import { useState } from "react";
import { motion } from "motion/react";
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, Gift, Users, TrendingUp, CreditCard, Copy } from "lucide-react";

const transactions = [
  { id: "TXN001", type: "credit", desc: "Ride refund — TRP004", amount: "+₹120", date: "Today, 2:30 PM", icon: ArrowDownLeft, color: "#10B981" },
  { id: "TXN002", type: "debit", desc: "Airport Cab — Ramesh Kumar", amount: "-₹648", date: "Today, 7:15 AM", icon: ArrowUpRight, color: "#EF4444" },
  { id: "TXN003", type: "credit", desc: "Referral bonus — Priya Sharma joined", amount: "+₹500", date: "Yesterday", icon: Users, color: "#10B981" },
  { id: "TXN004", type: "debit", desc: "Sumo vehicle rental — 2 days", amount: "-₹2,600", date: "Jun 5", icon: ArrowUpRight, color: "#EF4444" },
  { id: "TXN005", type: "credit", desc: "Wallet top-up via UPI", amount: "+₹2,000", date: "Jun 4", icon: Plus, color: "#3B82F6" },
  { id: "TXN006", type: "credit", desc: "Cashback — DriveMate Pro offer", amount: "+₹300", date: "Jun 2", icon: Gift, color: "#8B5CF6" },
];

const coupons = [
  { code: "DRIVE50", desc: "50% off on first outstation ride", savings: "Upto ₹500", valid: "Jun 30", color: "#3B82F6" },
  { code: "WEEKEND20", desc: "20% off on weekend vehicle rentals", savings: "Upto ₹400", valid: "Jun 15", color: "#8B5CF6" },
  { code: "REFER200", desc: "₹200 on each friend who joins", savings: "Unlimited", valid: "Ongoing", color: "#10B981" },
];

export function WalletModule() {
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);
  const referralCode = "ARJUN2024";

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Balance Card */}
      <div className="rounded-3xl p-8 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1E3A8A 0%, #0B192C 60%, #1a2847 100%)",
          border: "1px solid rgba(59,130,246,0.3)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
        }}>
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #60A5FA, transparent)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #8B5CF6, transparent)", transform: "translate(-30%, 30%)" }} />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <Wallet className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-semibold text-blue-300/60">DriveMate Wallet</span>
          </div>

          <div className="mb-6">
            <p className="text-sm text-blue-300/40 mb-1">Available Balance</p>
            <div className="text-5xl font-black text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.02em" }}>
              ₹2,840
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="text-center">
              <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>4,820</div>
              <div className="text-xs text-blue-300/40">Reward Points</div>
            </div>
            <div className="w-px h-8 bg-blue-400/20" />
            <div className="text-center">
              <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>₹650</div>
              <div className="text-xs text-blue-300/40">Referral Earnings</div>
            </div>
            <div className="w-px h-8 bg-blue-400/20" />
            <div className="text-center">
              <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Gold</div>
              <div className="text-xs text-blue-300/40">Loyalty Level</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Add Money", icon: Plus, color: "#3B82F6" },
          { label: "Withdraw", icon: ArrowUpRight, color: "#10B981" },
          { label: "Coupons", icon: Gift, color: "#8B5CF6" },
          { label: "Rewards", icon: TrendingUp, color: "#F59E0B" },
        ].map(action => (
          <button key={action.label} className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all hover:scale-105"
            style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${action.color}20` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: `${action.color}15` }}>
              <action.icon className="w-5 h-5" style={{ color: action.color }} />
            </div>
            <span className="text-xs font-medium text-blue-300/60">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Add Money */}
      <div className="rounded-2xl p-5"
        style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <h3 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Add Money</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {["₹200", "₹500", "₹1,000", "₹2,000"].map(amt => (
            <button key={amt} onClick={() => setAmount(amt.replace("₹", "").replace(",", ""))}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: amount === amt.replace("₹", "").replace(",", "") ? "rgba(59,130,246,0.25)" : "rgba(255,255,255,0.05)",
                border: `1px solid ${amount === amt.replace("₹", "").replace(",", "") ? "rgba(59,130,246,0.5)" : "rgba(255,255,255,0.08)"}`,
                color: amount === amt.replace("₹", "").replace(",", "") ? "#60A5FA" : "rgba(147,197,253,0.5)"
              }}>
              {amt}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{ background: "rgba(11,25,44,0.8)", border: "1px solid rgba(59,130,246,0.2)" }}>
            <span className="text-blue-400/50">₹</span>
            <input
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="bg-transparent border-none outline-none text-sm text-white placeholder:text-blue-400/30 flex-1"
            />
          </div>
          <button className="px-6 py-3 rounded-xl font-bold text-sm text-white"
            style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)" }}>
            Add via UPI
          </button>
        </div>
        <div className="flex gap-2 mt-3">
          <CreditCard className="w-4 h-4 text-blue-400/30" />
          <span className="text-xs text-blue-400/30">Also accepts: Cards, Net Banking, Wallets</span>
        </div>
      </div>

      {/* Referral */}
      <div className="rounded-2xl p-5"
        style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(139,92,246,0.2)" }}>
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Refer & Earn</h3>
        </div>
        <p className="text-xs text-blue-300/50 mb-4">Share your code and earn ₹200 for every friend who completes their first trip.</p>
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center justify-center py-3 rounded-xl font-mono font-bold text-lg text-white"
            style={{ background: "rgba(139,92,246,0.12)", border: "1px dashed rgba(139,92,246,0.3)", letterSpacing: "0.1em" }}>
            {referralCode}
          </div>
          <button onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold"
            style={{ background: copied ? "rgba(16,185,129,0.15)" : "rgba(139,92,246,0.15)", color: copied ? "#10B981" : "#C4B5FD", border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(139,92,246,0.3)"}` }}>
            <Copy className="w-4 h-4" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Coupons */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Active Coupons</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {coupons.map(c => (
            <div key={c.code} className="rounded-2xl p-4"
              style={{ background: "rgba(17,28,46,0.8)", border: `1px solid ${c.color}20` }}>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono font-bold text-sm" style={{ color: c.color }}>{c.code}</span>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: `${c.color}15`, color: c.color }}>Valid till {c.valid}</span>
              </div>
              <p className="text-xs text-blue-300/60 mb-2">{c.desc}</p>
              <div className="text-sm font-bold text-white">{c.savings} savings</div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(17,28,46,0.8)", border: "1px solid rgba(59,130,246,0.15)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
          <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Transaction History</h3>
        </div>
        {transactions.map((txn, i) => (
          <div key={txn.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/2 transition-colors"
            style={{ borderBottom: i < transactions.length - 1 ? "1px solid rgba(59,130,246,0.06)" : "none" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${txn.color}15` }}>
              <txn.icon className="w-4 h-4" style={{ color: txn.color }} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">{txn.desc}</div>
              <div className="text-xs text-blue-400/40 mt-0.5">{txn.date} · {txn.id}</div>
            </div>
            <div className="text-sm font-bold" style={{ color: txn.color }}>{txn.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
