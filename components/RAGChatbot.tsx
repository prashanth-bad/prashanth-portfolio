"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

type ChatSource = {
  title: string;
  source: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  isError?: boolean;
};

const STORAGE_KEY = "prashanth_portfolio_chat_history_v1";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm **My AI Assistant**. Ask me anything about Prashanth's **education** (B.Tech & Diploma), **IoT & AI/ML projects**, **research papers**, **technical skills**, or **AI Lab experiments**.",
};

const SUGGESTED_QUESTIONS = [
  "What are Prashanth's educational qualifications and CGPA?",
  "Tell me about the Smart Infant Incubator project",
  "What research papers has Prashanth worked on?",
  "What are Prashanth's technical skills?",
];

type BackendStatus = "checking" | "online" | "offline";

export default function RAGChatbot({
  onStatusChange,
}: {
  onStatusChange?: (status: BackendStatus) => void;
}) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [backendStatus, setBackendStatus] = useState<BackendStatus>("checking");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Restore session history on mount
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Persist session history whenever messages update
  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Check AI backend availability
  useEffect(() => {
    let cancelled = false;
    async function checkStatus() {
      try {
        const response = await fetch("/api/chat", { method: "GET" });
        const data = (await response.json()) as {
          available?: boolean;
          message?: string;
        };
        if (cancelled) return;
        const nextStatus: BackendStatus = data.available ? "online" : "offline";
        setBackendStatus(nextStatus);
        setStatusMessage(data.available ? null : data.message || null);
        onStatusChange?.(nextStatus);
      } catch {
        if (cancelled) return;
        setBackendStatus("offline");
        setStatusMessage("The AI assistant backend is currently offline.");
        onStatusChange?.("offline");
      }
    }
    checkStatus();
    return () => {
      cancelled = true;
    };
  }, [onStatusChange]);

  async function sendQuestion(rawQuestion: string) {
    const userQuestion = rawQuestion.trim();
    if (!userQuestion || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userQuestion,
    };

    const historyForApi = messages
      .filter((m) => m.id !== "welcome" && !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
          history: historyForApi,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        answer?: string;
        sources?: ChatSource[];
        unavailable?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        if (data.unavailable || response.status === 503) {
          setBackendStatus("offline");
          setStatusMessage(
            data.error ||
              "The AI assistant is currently unavailable for this deployment."
          );
          onStatusChange?.("offline");
        }
        throw new Error(data.error || "Unable to get an answer right now.");
      }

      setBackendStatus("online");
      setStatusMessage(null);
      onStatusChange?.("online");

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.answer || "No answer returned.",
          sources: Array.isArray(data.sources) ? data.sources : undefined,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          isError: true,
          content:
            error instanceof Error
              ? error.message
              : "Unable to get an answer right now.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendQuestion(question);
  }

  function handleClearHistory() {
    setMessages([WELCOME_MESSAGE]);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  const showSuggestions = messages.length <= 1 && !loading;

  return (
    <div className="flex h-full min-h-0 flex-col bg-transparent p-3 sm:p-4">
      {/* Status Banner when Offline */}
      {backendStatus === "offline" && (
        <div
          role="status"
          className="mb-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-200"
        >
          <p className="font-semibold text-amber-300">AI Assistant Offline</p>
          <p className="mt-0.5 leading-relaxed text-amber-100/80">
            {statusMessage ||
              "No public AI backend is currently connected. You can still browse all portfolio sections, projects, and research papers directly."}
          </p>
        </div>
      )}

      {/* Messages Area */}
      <div
        aria-live="polite"
        className="flex-1 min-h-0 space-y-3 overflow-y-auto pr-1"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`rounded-2xl p-3.5 text-sm leading-relaxed ${
              message.role === "user"
                ? "ml-auto max-w-[85%] border border-cyan-400/20 bg-cyan-400/15 text-cyan-50"
                : message.isError
                  ? "mr-auto max-w-[90%] border border-rose-400/30 bg-rose-500/10 text-rose-200"
                  : "mr-auto max-w-[90%] border border-white/10 bg-white/[0.05] text-zinc-200"
            }`}
          >
            <div className="prose prose-invert prose-sm max-w-none break-words [&_a]:text-cyan-300 [&_a]:underline [&_h1]:text-base [&_h1]:font-bold [&_h2]:text-sm [&_h2]:font-bold [&_h3]:text-sm [&_h3]:font-semibold [&_li]:ml-4 [&_li]:mb-1 [&_ol]:my-1.5 [&_ol]:list-decimal [&_p]:mb-2 [&_p:last-child]:mb-0 [&_strong]:text-white [&_ul]:my-1.5 [&_ul]:list-disc">
              {message.role === "user" ? (
                <p>{message.content}</p>
              ) : (
                <ReactMarkdown
                  components={{
                    a: ({ href, children }) => (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {children}
                      </a>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              )}
            </div>

            {message.sources && message.sources.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-white/10 pt-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  Sources:
                </span>
                {message.sources.slice(0, 3).map((src) => (
                  <span
                    key={`${src.source}-${src.title}`}
                    className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] text-zinc-400"
                  >
                    {src.title}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Suggested Questions */}
        {showSuggestions && (
          <div className="pt-1">
            <p className="mb-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              Suggested Questions
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void sendQuestion(suggestion)}
                  disabled={loading}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-zinc-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading Indicator */}
        {loading && (
          <div className="mr-auto inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-cyan-300">
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" />
            </span>
            <span>Thinking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="mt-3 border-t border-white/10 pt-3">
        {messages.length > 1 && (
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={handleClearHistory}
              className="text-[11px] text-zinc-500 transition hover:text-zinc-300"
            >
              Clear conversation
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor="rag-chat-input" className="sr-only">
            Ask a question about Prashanth&apos;s portfolio
          </label>
          <input
            id="rag-chat-input"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about education, projects, research..."
            disabled={loading}
            maxLength={500}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400"
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
