"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ArtisanOption = {
  id: string;
  name: string;
  craft: string;
  districtName: string;
  bio: string;
};

type Props = {
  artisans: ArtisanOption[];
  llmLive: boolean;
};

type Msg = {
  role: "agent" | "artisan";
  content: string;
  ts: number;
};

const GREETING: Msg = {
  role: "agent",
  content:
    "नमस्ते। मैं कारीगरबंधु हूँ, आपका अपना सहायक। मैं आपके काम को लिस्ट करने, दाम तय करने और सरकारी योजनाओं को समझने में मदद करती हूँ। बताइए, आज क्या करना है?\n\nHello. I am KaarigarBandhu, your assistant. I help you list your craft, set a fair price, and understand government schemes. What would you like to do today?",
  ts: Date.now(),
};

export function VoiceAgent({ artisans, llmLive }: Props) {
  const [artisanId, setArtisanId] = useState(artisans[0]?.id || "");
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);

  const recognitionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Feature detection for Web Speech API.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (SR) {
      setSpeechSupported(true);
      const rec = new SR();
      rec.lang = "hi-IN";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.continuous = false;
      rec.onresult = (e: any) => {
        const text = e.results?.[0]?.[0]?.transcript || "";
        if (text) {
          setInput(text);
          // Auto-send the recognised speech.
          send(text);
        }
      };
      rec.onerror = (e: any) => {
        setError("Voice input error: " + (e?.error || "unknown"));
        setListening(false);
      };
      rec.onend = () => setListening(false);
      recognitionRef.current = rec;
    }
    if ("speechSynthesis" in window) setTtsSupported(true);
  }, []);

  // Scroll to bottom on new message.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  function speak(text: string) {
    if (!ttsSupported || typeof window === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "hi-IN";
      u.rate = 0.95;
      const voices = window.speechSynthesis.getVoices();
      const hi = voices.find((v) => v.lang?.toLowerCase().startsWith("hi"));
      if (hi) u.voice = hi;
      window.speechSynthesis.speak(u);
    } catch {
      /* ignore */
    }
  }

  function toggleMic() {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    setError(null);
    try {
      recognitionRef.current.start();
      setListening(true);
    } catch {
      setError("Could not start the microphone.");
    }
  }

  async function send(textArg?: string) {
    const text = (textArg ?? input).trim();
    if (!text || loading) return;
    setError(null);
    setInput("");
    const userMsg: Msg = { role: "artisan", content: text, ts: Date.now() };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          artisanId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Agent did not reply.");
      } else {
        const reply: Msg = {
          role: "agent",
          content: data.reply,
          ts: Date.now(),
        };
        setMessages((m) => [...m, reply]);
        speak(reply.content);
      }
    } catch {
      setError("Network error talking to the agent.");
    } finally {
      setLoading(false);
    }
  }

  const artisan = artisans.find((a) => a.id === artisanId);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
          Vernacular artisan agent
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
          कारीगरबंधु — your assistant, in your own voice
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-ink-600">
          Speak in Hindi and the agent helps you list a product, draft marketing
          copy, set a fair price and understand PM Vishwakarma and ODOP schemes.
          Replies are spoken back to you.
        </p>
        {!llmLive && (
          <p className="mt-3 rounded-md border border-suspect-500/30 bg-suspect-50 px-3 py-2 text-xs text-suspect-600">
            Demo mode: GEMINI_API_KEY is not set, so the agent replies with a
            scripted vernacular fallback. Add a key for live Hindi responses.
          </p>
        )}
        {!speechSupported && (
          <p className="mt-3 rounded-md border border-ink-200 bg-cream-100 px-3 py-2 text-xs text-ink-600">
            Voice input needs Chrome or Edge. You can still type to the agent
            below.
          </p>
        )}
      </header>

      {/* Artisan context selector */}
      <div className="mt-8 rounded-xl border border-ink-100 bg-cream-50 p-5 shadow-craft">
        <label className="block text-sm font-semibold text-maroon-900">
          Speak as artisan
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            value={artisanId}
            onChange={(e) => setArtisanId(e.target.value)}
            className="w-full rounded-md border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 focus:border-maroon-600 focus:outline-none sm:max-w-xs"
          >
            {artisans.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} — {a.craft} ({a.districtName})
              </option>
            ))}
          </select>
          {artisan && (
            <p className="text-xs text-ink-600">
              {artisan.bio}
            </p>
          )}
        </div>
      </div>

      {/* Chat */}
      <div className="mt-6 overflow-hidden rounded-xl border border-ink-100 bg-cream-50 shadow-craft">
        <div
          ref={scrollRef}
          className="h-[24rem] space-y-4 overflow-y-auto px-4 py-5 sm:px-6"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn(
                "flex",
                m.role === "artisan" ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  m.role === "artisan"
                    ? "bg-maroon-800 text-cream-50 rounded-br-sm"
                    : "bg-white text-ink-800 border border-ink-100 rounded-bl-sm",
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-ink-100 bg-white px-4 py-3">
                <Dot /> <Dot delay={150} /> <Dot delay={300} />
              </div>
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="border-t border-ink-100 bg-cream-100 px-4 py-3 sm:px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2"
          >
            {speechSupported && (
              <button
                type="button"
                onClick={toggleMic}
                aria-label={listening ? "Stop recording" : "Speak"}
                className={cn(
                  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition",
                  listening
                    ? "border-fake-500 bg-fake-50 text-fake-600 animate-pulse"
                    : "border-maroon-300 bg-white text-maroon-800 hover:bg-maroon-50",
                )}
              >
                <MicIcon active={listening} />
              </button>
            )}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? "Listening…" : "Type in Hindi or English…"}
              className="flex-1 rounded-full border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-maroon-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon-800 text-cream-50 transition hover:bg-maroon-700 disabled:cursor-not-allowed disabled:bg-ink-200"
              aria-label="Send"
            >
              <SendIcon />
            </button>
          </form>
          {error && (
            <p className="mt-2 text-xs text-fake-600">{error}</p>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-ink-400">
        {ttsSupported
          ? "Agent replies are spoken aloud. "
          : "Text-to-speech unavailable in this browser. "}
        Tip: ask “मुझे अपने क्राफ्ट की कीमत तय करने में मदद करो” or “explain PM Vishwakarma yojana”.
      </p>
    </div>
  );
}

function MicIcon({ active }: { active: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" fill={active ? "currentColor" : "none"} />
      <path d="M5 11 a7 7 0 0 0 14 0" />
      <line x1="12" y1="18" x2="12" y2="21" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block h-2 w-2 animate-bounce rounded-full bg-ink-400"
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}
