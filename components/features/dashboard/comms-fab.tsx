"use client";

import { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_MESSAGES = [
  { from: "Agent", text: "Arrived at property gate, waiting for access code.", time: "08:12" },
  { from: "Dispatch", text: "Code is 4421. Stand by for clearance.", time: "08:13" },
  { from: "Agent", text: "Got it. Entering now.", time: "08:14" },
  { from: "Agent", text: "First room inspection underway. All clear so far.", time: "08:17" },
  { from: "Dispatch", text: "Copy. QA photos required for all rooms.", time: "08:18" },
];

interface CommsFABProps {
  leftDrawerOpen: boolean;
  hasLiveAudio?: boolean;
}

export function CommsFAB({ leftDrawerOpen, hasLiveAudio = true }: CommsFABProps) {
  const [open, setOpen] = useState(false);

  const leftOffset = leftDrawerOpen ? 410 : 24;

  return (
    <div
      className="absolute bottom-6 z-40 transition-[left] duration-300"
      style={{ left: leftOffset }}
    >
      {/* Expanded chat panel */}
      {open && (
        <div
          className="absolute bottom-14 left-0 flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/95 shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-2 fade-in duration-200"
          style={{ width: 300, height: 380 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
            <div className="flex items-center gap-2">
              {hasLiveAudio && (
                <span className="flex h-2 w-2 animate-pulse rounded-full bg-red-500" />
              )}
              <p className="text-xs font-bold text-foreground">Ground Comms</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-muted"
            >
              <X className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          </div>

          {/* Live audio indicator */}
          {hasLiveAudio && (
            <div className="flex items-center gap-2 border-b border-border/40 bg-red-50 px-4 py-2 dark:bg-red-950/30">
              <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
              <p className="text-[10px] font-semibold text-red-600 dark:text-red-400">
                Live audio feed — Mohammed Al-Rashid
              </p>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {MOCK_MESSAGES.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex flex-col",
                  msg.from === "Dispatch" ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-xl px-3 py-2 text-xs",
                    msg.from === "Dispatch"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  )}
                >
                  {msg.text}
                </div>
                <span className="mt-0.5 text-[9px] text-muted-foreground">
                  {msg.from} · {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-border/60 p-3">
            <div className="flex gap-2 rounded-lg border border-border/60 bg-muted px-3 py-2">
              <input
                type="text"
                placeholder="Send a message..."
                className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-all hover:scale-105 active:scale-95",
          open
            ? "bg-foreground text-background"
            : "bg-card/90 border border-border/60 text-foreground backdrop-blur-md hover:bg-accent"
        )}
        aria-label="Toggle comms"
      >
        <MessageSquare className="h-5 w-5" />
        {hasLiveAudio && !open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-red-500" />
          </span>
        )}
      </button>
    </div>
  );
}
