import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { MessageCircle, Send, X, Sparkles } from "lucide-react";
import { useChatbotQuery } from "@/hooks/useChatbot";

type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
};

const GREETING: ChatMessage = {
  id: "greeting",
  role: "bot",
  text: "Hi! I can answer questions about your leave, attendance, and holidays. Try asking \"How many leaves do I have left?\" or \"Am I on leave today?\"",
};

const SUGGESTIONS = [
  "How many leaves do I have left?",
  "Am I on leave today?",
  "Did I clock in today?",
  "When is the next holiday?",
];

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const { mutate: sendMessage, isPending } = useChatbotQuery();
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, isPending]);

  // Close when navigating to a different page/module.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on any click outside the widget (backdrop, sidebar, another module…).
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isPending) return;

    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-user`, role: "user", text: trimmed },
    ]);
    setInput("");

    sendMessage(trimmed, {
      onSuccess: (res: any) => {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-bot`,
            role: "bot",
            text: res?.reply ?? "Sorry, I couldn't process that.",
          },
        ]);
      },
      onError: (err: any) => {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-bot-error`,
            role: "bot",
            text: err?.message ?? "Something went wrong. Please try again.",
          },
        ]);
      },
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
    >
      {isOpen && (
        <div className="w-[calc(100vw-2.5rem)] sm:w-96 h-[28rem] bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-blue-600">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0">
                <Sparkles size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  HR Assistant
                </h3>
                <p className="text-[11px] text-blue-100">
                  Leave, attendance & holidays
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="p-1.5 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isPending && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-bounce" />
                </div>
              </div>
            )}

          </div>

          <div className="px-3 pt-2 pb-1 border-t border-slate-100 flex gap-1.5 overflow-x-auto whitespace-nowrap">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                disabled={isPending}
                onClick={() => handleSend(suggestion)}
                className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium text-blue-600 bg-blue-50 border border-blue-100 hover:bg-blue-100 disabled:opacity-50 transition cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about leave, attendance, holidays…"
              className="flex-1 h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              type="submit"
              disabled={isPending || !input.trim()}
              className="h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white transition cursor-pointer"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg flex items-center justify-center transition cursor-pointer"
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
};

export default ChatWidget;
