"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Send } from "lucide-react";
import { CHATBOT, SITE } from "@/lib/constants";
import { blurReveal } from "@/lib/animations";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatSection() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: CHATBOT.welcome },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!res.ok) throw new Error("Chat request failed");
      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantContent += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: assistantContent,
          };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `I'm having trouble connecting right now. Please call us at ${SITE.phone} for immediate assistance.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-6 md:px-10"
      style={{ background: "var(--navy-mid)" }}
    >
      <motion.div
        variants={blurReveal}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-3xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <h2
            className="font-[family-name:var(--font-barlow)] font-900 text-3xl md:text-5xl uppercase tracking-tight"
            style={{ color: "var(--cream)" }}
          >
            {CHATBOT.heading}
          </h2>
          <p
            className="font-[family-name:var(--font-space-mono)] text-[0.75rem] uppercase tracking-wider mt-3"
            style={{ color: "var(--text-muted)" }}
          >
            {CHATBOT.subtitle}
          </p>
        </div>

        {/* Chat container */}
        <div
          className="p-6 md:p-8"
          style={{
            background: "rgba(12, 35, 64, 0.7)",
            border: "1px solid rgba(201, 151, 0, 0.12)",
          }}
        >
          {/* Messages */}
          <div
            className="h-80 overflow-y-auto mb-6 space-y-4 pr-2"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "var(--gold-muted) transparent",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="max-w-[80%] px-4 py-3 font-[family-name:var(--font-inter)] text-sm leading-relaxed"
                  style={{
                    background:
                      msg.role === "user"
                        ? "var(--navy-deep)"
                        : "rgba(201, 151, 0, 0.08)",
                    color: "var(--text-on-dark)",
                    border:
                      msg.role === "user"
                        ? "1px solid rgba(201, 151, 0, 0.15)"
                        : "1px solid rgba(201, 151, 0, 0.08)",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-1.5 px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{
                      background: "var(--gold)",
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick actions */}
          <div className="flex flex-wrap gap-2 mb-4">
            {CHATBOT.quickActions.map((action, i) => (
              <button
                key={i}
                onClick={() => sendMessage(action)}
                disabled={loading}
                className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-wider px-4 py-2 transition-all duration-300 hover:bg-[rgba(201,151,0,0.1)] disabled:opacity-40"
                style={{
                  border: "1px solid rgba(201, 151, 0, 0.2)",
                  color: "var(--gold)",
                }}
              >
                {action}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="Ask about our programs..."
              disabled={loading}
              className="flex-1 px-4 py-3 font-[family-name:var(--font-inter)] text-sm outline-none transition-colors disabled:opacity-50"
              style={{
                background: "rgba(12, 35, 64, 0.5)",
                border: "1px solid rgba(201, 151, 0, 0.15)",
                color: "var(--cream)",
              }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="px-4 py-3 transition-all duration-300 hover:scale-105 disabled:opacity-40"
              style={{ background: "var(--gold)", color: "var(--navy-deep)" }}
            >
              <span style={{ color: "var(--navy-deep)" }}>
                <Send className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
