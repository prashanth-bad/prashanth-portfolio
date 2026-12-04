"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import RAGChatbot from "@/components/RAGChatbot";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"checking" | "online" | "offline">("checking");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Floating Bot Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-[9999] flex flex-col items-center gap-1.5 transition-transform duration-300 hover:scale-105 sm:bottom-6 sm:right-6"
        aria-label={isOpen ? "Close My AI Assistant" : "Open My AI Assistant"}
        aria-expanded={isOpen}
        aria-controls="floating-ai-assistant-panel"
      >
        {isOpen ? (
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500 text-xl font-bold text-black shadow-lg">
            ✕
          </span>
        ) : (
          <>
            {/* Profile Photo */}
            <span className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              <Image
                src="/profile.jpg"
                alt="Prashanth - My AI Assistant"
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>

            {/* Label */}
            <span className="rounded-full border border-cyan-400/25 bg-[#0a0a0a]/95 px-3 py-1 text-[11px] font-medium text-cyan-300 shadow-lg backdrop-blur">
              My AI Assistant
            </span>
          </>
        )}
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div
          id="floating-ai-assistant-panel"
          role="dialog"
          aria-label="My AI Assistant"
          className="fixed inset-x-3 bottom-24 z-[9998] h-[min(540px,calc(100dvh-7.5rem))] overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-2xl shadow-cyan-500/10 sm:inset-x-auto sm:right-6 sm:w-[390px]"
        >
          <div className="flex h-full flex-col">
            {/* Chat Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-cyan-400/30">
                <Image
                  src="/profile.jpg"
                  alt="Prashanth"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  My AI Assistant
                </p>
                <p
                  className={`text-xs ${
                    status === "online"
                      ? "text-emerald-400"
                      : status === "offline"
                        ? "text-amber-400"
                        : "text-zinc-400"
                  }`}
                >
                  {status === "online"
                    ? "● Online"
                    : status === "offline"
                      ? "● Offline (No AI backend)"
                      : "● Checking status..."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-2 py-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close chatbot"
              >
                ✕
              </button>
            </div>

            {/* Chat Content */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <RAGChatbot onStatusChange={setStatus} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
