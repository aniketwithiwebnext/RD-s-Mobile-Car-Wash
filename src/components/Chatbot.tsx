import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Phone, HelpCircle } from "lucide-react";
import { ChatMessage } from "../types";

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      content: "Hello! Welcome to RD's Mobile Car Wash & Detailing in Houston. 🚗✨\n\nI am your AI Detailing Assistant. Ask me anything about our paint coating, leather cleaning, fleet washes, or custom detailing packages. How can I assist you with your vehicle today?",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to the bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue("");

    // Append user message
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: userText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Build conversation history format for gemini backend:
      // array of { role: "user" | "model", content: string }
      const chatbotHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: chatbotHistory
        })
      });

      if (!res.ok) throw new Error("Connection failed");
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "model",
        content: data.text || "I was unable to secure an exact response. Please call us at (817) 719-5056 and we will assist you directly!",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat failure:", err);
      // Append fallback instructions
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        role: "model",
        content: "Oops! I encountered an issue connecting to the detailing server. However, you can secure an immediate quote or book a dynamic wash by calling or texting Tiecia Ayers directly at (817) 719-5056 or email tieciaayers@gmail.com! We're ready to serve you anywhere in Houston.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestPrompt = (suggestion: string) => {
    setInputValue(suggestion);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        id="chatbot-launcher"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-linear-to-r from-brand-blue-500 to-brand-blue-700 text-white shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer flex items-center justify-center neon-glow-blue"
        aria-label="Toggle detailing chat assistant"
      >
        {isOpen ? (
          <X className="w-6 h-6 animate-spin-once" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
          </div>
        )}
      </button>

      {/* Floating Chat Panel overlay */}
      {isOpen && (
        <div
          id="chatbot-window"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[320px] sm:w-[380px] h-[400px] sm:h-[480px] max-h-[calc(100vh-215px)] rounded-2xl shadow-2xl glass-panel text-white overflow-hidden flex flex-col border border-white/10 animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          {/* Chat Header */}
          <div className="p-4 bg-linear-to-r from-brand-dark-950 to-brand-dark-900 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-brand-blue-500/20 text-brand-blue-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-sm tracking-wide text-brand-blue-400">
                  RD's Detailing AI
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <p className="text-[10px] text-gray-400 font-mono">ONLINE • Houston, TX</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat History Messages */}
          <div
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin bg-black/35 text-xs font-sans"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                    msg.role === "user"
                      ? "bg-linear-to-r from-brand-blue-600 to-brand-blue-700 text-white rounded-tr-none shadow-md"
                      : "bg-white/10 text-gray-100 rounded-tl-none border border-white/5"
                  }`}
                >
                  {msg.content}
                </div>
                <span className="text-[9px] text-gray-400 font-mono mt-1 px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}

            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="bg-white/10 text-gray-300 p-3 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-400 animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-400 animate-bounce delay-200"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-400 animate-bounce delay-300"></span>
                  <p className="text-[10px] text-gray-400 ml-2 font-mono italic">detailing response...</p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Suggestions Shelf */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-linear-to-r from-brand-dark-950 to-brand-dark-900 border-t border-b border-white/5 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none scroll-smooth">
              <button
                onClick={() => suggestPrompt("What is included in the Signature Full Detail?")}
                className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-2.5 py-1 text-gray-300 transition-colors cursor-pointer"
              >
                Signature Full Detail?
              </button>
              <button
                onClick={() => suggestPrompt("What are your mobile wash hours?")}
                className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-2.5 py-1 text-gray-300 transition-colors cursor-pointer"
              >
                Business Hours?
              </button>
              <button
                onClick={() => suggestPrompt("Do you do mobile detailing in Sugar Land?")}
                className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-2.5 py-1 text-gray-300 transition-colors cursor-pointer"
              >
                Sugar Land service?
              </button>
            </div>
          )}

          {/* Quick Click Call to action helper within chat */}
          <div className="px-4 py-2.5 bg-brand-blue-500/10 border-t border-white/10 flex items-center justify-between text-[11px] text-brand-blue-400 font-medium">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-brand-blue-400" />
              Book via text/call:
            </span>
            <a
              href="tel:8177195056"
              className="px-2.5 py-0.5 rounded-md bg-brand-blue-500 text-white font-mono hover:bg-brand-blue-600 transition-colors cursor-pointer text-xs"
            >
              (817) 719-5056
            </a>
          </div>

          {/* User Input Submission Form */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-linear-to-r from-brand-dark-950 to-brand-dark-900 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about car washing & detailing..."
              maxLength={200}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-brand-blue-500 text-white"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2 rounded-xl bg-brand-blue-500 hover:bg-brand-blue-600 disabled:opacity-50 text-white transition-all cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
