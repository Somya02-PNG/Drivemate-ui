import { useState, useRef, useEffect } from "react";
import { Send, Phone, Mic, Image, ChevronLeft, MoreVertical } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const conversations = [
  {
    id: 1,
    name: "Ramesh Kumar",
    role: "Driver",
    lastMsg: "I'll be there in 5 mins",
    time: "2m ago",
    unread: 2,
    avatar: "RK",
    color: "#3B82F6",
    messages: [
      { id: 1, from: "them", text: "Hello! I've accepted your trip request.", time: "7:00 AM" },
      { id: 2, from: "me", text: "Great! I'm at the gate, red building.", time: "7:01 AM" },
      { id: 3, from: "them", text: "Got it, I can see the red building. Parking near gate.", time: "7:03 AM" },
      { id: 4, from: "me", text: "Thanks Ramesh. Please hurry, early morning flight.", time: "7:04 AM" },
      { id: 5, from: "them", text: "I'll be there in 5 mins", time: "7:05 AM" },
    ]
  },
  {
    id: 2,
    name: "Rajesh Pillai",
    role: "Vehicle Owner",
    lastMsg: "The car is fully fuelled and ready",
    time: "1h ago",
    unread: 0,
    avatar: "RP",
    color: "#F59E0B",
    messages: [
      { id: 1, from: "them", text: "Your vehicle is ready for pickup.", time: "Yesterday, 5pm" },
      { id: 2, from: "me", text: "Can I pick it up at 6pm instead?", time: "Yesterday, 5:05pm" },
      { id: 3, from: "them", text: "Of course, that's fine.", time: "Yesterday, 5:10pm" },
      { id: 4, from: "them", text: "The car is fully fuelled and ready", time: "Yesterday, 5:58pm" },
    ]
  },
  {
    id: 3,
    name: "DriveMate Support",
    role: "Support",
    lastMsg: "How can we help you today?",
    time: "2h ago",
    unread: 1,
    avatar: "DM",
    color: "#10B981",
    messages: [
      { id: 1, from: "them", text: "Hi! Welcome to DriveMate Support. How can we help you today?", time: "10:00 AM" },
    ]
  }
];

export function ChatModule() {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chatMessages, setChatMessages] = useState<Record<number, { id: number; from: string; text: string; time: string }[]>>(
    Object.fromEntries(conversations.map(c => [c.id, c.messages]))
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === selectedChat);

  const handleSend = () => {
    if (!input.trim() || !selectedChat) return;
    const newMsg = {
      id: Date.now(),
      from: "me",
      text: input.trim(),
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
    };
    setChatMessages(prev => ({ ...prev, [selectedChat]: [...(prev[selectedChat] || []), newMsg] }));
    setInput("");
    setTyping(true);
    setTimeout(() => setTyping(false), 2000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, selectedChat]);

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "rgba(11,25,44,0.5)" }}>
      {/* Conversation list */}
      <div className="w-72 flex-shrink-0 border-r overflow-y-auto"
        style={{ borderColor: "rgba(59,130,246,0.12)", background: "rgba(11,25,44,0.8)" }}>
        <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
          <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Messages</h3>
        </div>
        {conversations.map(conv => (
          <button
            key={conv.id}
            onClick={() => setSelectedChat(conv.id)}
            className="w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-white/3 transition-colors"
            style={{
              borderBottom: "1px solid rgba(59,130,246,0.06)",
              background: selectedChat === conv.id ? "rgba(59,130,246,0.08)" : "transparent"
            }}>
            <div className="relative flex-shrink-0">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm"
                style={{ background: `${conv.color}20`, color: conv.color, border: `1px solid ${conv.color}30` }}>
                {conv.avatar}
              </div>
              {conv.unread > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "#EF4444" }}>
                  {conv.unread}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{conv.name}</span>
                <span className="text-xs text-blue-400/30">{conv.time}</span>
              </div>
              <div className="text-xs text-blue-400/40 mt-0.5 truncate">{conv.role}</div>
              <div className="text-xs text-blue-300/50 mt-0.5 truncate">{conv.lastMsg}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Chat area */}
      {selectedChat && activeConv ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Chat header */}
          <div className="flex items-center gap-4 px-6 py-4 flex-shrink-0"
            style={{ background: "rgba(17,28,46,0.9)", borderBottom: "1px solid rgba(59,130,246,0.12)" }}>
            <button onClick={() => setSelectedChat(null)} className="md:hidden">
              <ChevronLeft className="w-5 h-5 text-blue-400" />
            </button>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
              style={{ background: `${activeConv.color}20`, color: activeConv.color, border: `1px solid ${activeConv.color}30` }}>
              {activeConv.avatar}
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{activeConv.name}</div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400">{activeConv.role} · Online</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors"
                style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
                <Phone className="w-4 h-4 text-blue-400/60" />
              </button>
              <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors"
                style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
                <MoreVertical className="w-4 h-4 text-blue-400/60" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
            {(chatMessages[selectedChat] || []).map((msg) => (
              <div key={msg.id} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className="max-w-xs">
                  <div className={`px-4 py-3 rounded-2xl text-sm`}
                    style={{
                      background: msg.from === "me"
                        ? "linear-gradient(135deg, #3B82F6, #1E3A8A)"
                        : "rgba(17,28,46,0.9)",
                      border: msg.from === "me" ? "none" : "1px solid rgba(59,130,246,0.15)",
                      color: "white",
                      borderRadius: msg.from === "me" ? "1.25rem 1.25rem 0.25rem 1.25rem" : "1.25rem 1.25rem 1.25rem 0.25rem"
                    }}>
                    {msg.text}
                  </div>
                  <div className={`text-xs mt-1 text-blue-400/30 ${msg.from === "me" ? "text-right" : ""}`}>
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            <AnimatePresence>
              {typing && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-end gap-2">
                  <div className="px-4 py-3 rounded-2xl" style={{ background: "rgba(17,28,46,0.9)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: "1.25rem 1.25rem 1.25rem 0.25rem" }}>
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.div key={i} className="w-2 h-2 rounded-full bg-blue-400"
                          animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-3 px-6 py-4 flex-shrink-0"
            style={{ background: "rgba(17,28,46,0.9)", borderTop: "1px solid rgba(59,130,246,0.12)" }}>
            <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors"
              style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
              <Image className="w-4 h-4 text-blue-400/50" />
            </button>
            <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors"
              style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
              <Mic className="w-4 h-4 text-blue-400/50" />
            </button>
            <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl"
              style={{ background: "rgba(11,25,44,0.8)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="bg-transparent border-none outline-none text-sm text-white placeholder:text-blue-400/30 flex-1"
              />
            </div>
            <button onClick={handleSend}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-110"
              style={{ background: "linear-gradient(135deg, #3B82F6, #1E3A8A)" }}>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-center p-8">
          <div>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <Send className="w-8 h-8 text-blue-400/40" />
            </div>
            <div className="text-base font-semibold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Select a conversation</div>
            <p className="text-sm text-blue-400/40 mt-2">Choose a chat from the left to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
}
