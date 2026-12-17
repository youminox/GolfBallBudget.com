"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggested_options?: string[];
  recommended_articles?: { slug: string; title: string; category?: string }[];
}

const DEFAULT_WELCOME =
  "Hi! I'm the GolfBallBudget.com AI Caddie. Tell me your swing speed, handicap, balls lost per round, or budget per dozen—I'll calculate your savings or compare real Amazon golf balls and gear.";

const STARTER_PROMPTS = [
  "Best budget golf balls for a 90 mph swing speed",
  "How much do I save switching from Pro V1 to Q-Star Tour?",
  "Are 5A Mint recycled balls better than refurbished?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("anon");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggested_options: STARTER_PROMPTS,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("gbb_visitor_id");
      if (stored) {
        setVisitorId(stored);
      } else {
        const next = `v_${Math.random().toString(36).slice(2, 11)}`;
        window.localStorage.setItem("gbb_visitor_id", next);
        setVisitorId(next);
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (evt: Event) => {
      setOpen(true);
      const custom = evt as CustomEvent<{ prompt?: string }>;
      if (custom?.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);

    fetch(CHAT_ENDPOINT, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (data?.config) {
          if (data.config.is_enabled === false) setEnabled(false);
          if (data.config.welcome_message) {
            setMessages([
              {
                role: "assistant",
                content: data.config.welcome_message,
                suggested_options: STARTER_PROMPTS,
              },
            ]);
          }
        }
      })
      .catch(() => {
        // graceful fallback
      });

    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  if (!enabled) return null;

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: visitorId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const json = await res.json();
      if (json?.session_id) setSessionId(json.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            json?.reply ||
            "I can help calculate your annual golf ball spend or match your swing speed to the best-value Amazon golf ball. Try our calculator on the homepage!",
          suggested_options: Array.isArray(json?.suggested_options)
            ? json.suggested_options
            : undefined,
          recommended_articles: Array.isArray(json?.recommended_articles)
            ? json.recommended_articles
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment, or explore our interactive Golf Ball Budget Calculator and Matcher on the homepage.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="GolfBallBudget AI Caddie Chat"
          className="mb-3 flex h-[500px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[20px] border border-[#e4e4e7] bg-white shadow-[0_24px_60px_-14px_rgba(24,24,27,0.22)]"
        >
          <div className="flex items-center justify-between border-b border-[#e4e4e7] bg-[#faf7f2] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18181b] text-white">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9.5 19V4.5L17.5 7.8L9.5 11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M6 19.5C9 18.2 15 18.2 18 19.5" stroke="#b8c468" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <p className="font-display text-sm font-semibold leading-tight text-[#18181b]">
                  AI Caddie
                </p>
                <p className="text-[11px] text-[#71717a]">GolfBallBudget.com · Online</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-[#71717a] transition-colors hover:bg-[#e4e4e7]/60 hover:text-[#18181b] cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-white p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-sm bg-[#18181b] text-white"
                      : "rounded-bl-sm border border-[#e4e4e7] bg-[#faf7f2] text-[#18181b]"
                  }`}
                >
                  {m.content}
                </div>

                {m.recommended_articles && m.recommended_articles.length > 0 && (
                  <div className="mt-2 flex max-w-[86%] flex-col gap-1.5">
                    {m.recommended_articles.map((art) => (
                      <Link
                        key={art.slug}
                        href={`/${art.slug}/`}
                        onClick={() => setOpen(false)}
                        className="rounded-xl border border-[#e4e4e7] bg-white px-3 py-2 text-xs font-medium text-[#18181b] transition-colors hover:border-[#8d9e4f] hover:bg-[#faf7f2]"
                      >
                        <span className="text-[#5f733a]">Guide → </span>
                        {art.title}
                      </Link>
                    ))}
                  </div>
                )}

                {m.suggested_options && i === messages.length - 1 && !loading && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggested_options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#e4e4e7] bg-white px-2.5 py-1 text-left text-[11px] font-medium text-[#52525b] transition-colors hover:border-[#18181b] hover:text-[#18181b] cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#e4e4e7] bg-[#faf7f2] px-3.5 py-2 text-xs text-[#71717a]">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8d9e4f]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8d9e4f] [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8d9e4f] [animation-delay:240ms]" />
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#e4e4e7] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about balls, compression, budget..."
              className="flex-1 rounded-lg border border-[#e4e4e7] bg-[#faf7f2] px-3 py-2 text-xs text-[#18181b] placeholder-[#71717a] outline-none transition-colors focus:border-[#18181b] focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-[#18181b] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a] disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full bg-[#18181b] px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(24,24,27,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-[#27272a] cursor-pointer"
      >
        <span className="h-2 w-2 rounded-full bg-[#b8c468]" />
        <span>{open ? "Close AI Caddie" : "Ask AI Caddie"}</span>
      </button>
    </div>
  );
}
