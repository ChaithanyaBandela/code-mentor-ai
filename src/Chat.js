import { useState, useRef, useEffect } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "👋 Hey! I'm MentorX AI. Let's crack coding interviews." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const updated = [...messages, { role: "user", text: input }];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      setMessages([...updated, { role: "bot", text: data.reply }]);
    } catch {
      setMessages([...updated, { role: "bot", text: "⚠️ Something went wrong" }]);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen bg-[#020617] text-white flex flex-col">

      {/* HEADER */}
      <div className="px-6 py-4 border-b border-gray-800 bg-black/30 backdrop-blur-xl">
        <h1 className="text-lg font-semibold tracking-wide text-center">
          💻 MentorX
        </h1>
        <p className="text-xs text-gray-400 text-center">
          Your personal coding interview coach
        </p>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-6 py-8 max-w-4xl mx-auto w-full flex flex-col gap-6">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-start gap-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {/* Avatar */}
            {msg.role === "bot" && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-black font-bold">
                🤖
              </div>
            )}

            {/* Message */}
            <div
              className={`px-5 py-3 rounded-2xl max-w-[70%] text-sm leading-relaxed shadow-lg transition-all duration-300 ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-green-400 to-green-500 text-black"
                  : "bg-white/5 border border-white/10 backdrop-blur-xl"
              }`}
            >
              {msg.text}
            </div>

            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                👤
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="text-gray-400 text-sm animate-pulse">
            🤖 Thinking deeply...
          </div>
        )}

        <div ref={chatEndRef}></div>
      </div>

      {/* INPUT */}
      <div className="px-6 py-4 border-t border-gray-800 bg-black/40 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 shadow-lg">

          <input
            className="flex-1 bg-transparent outline-none text-sm placeholder-gray-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask a coding problem..."
          />

          <button
            onClick={sendMessage}
            className="bg-gradient-to-r from-green-400 to-green-500 hover:scale-105 transition-transform px-5 py-2 rounded-xl text-black font-semibold shadow-md"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}