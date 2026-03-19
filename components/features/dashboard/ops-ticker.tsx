"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { alerts, type AlertItem } from "@/app/(dashboard)/data";

type TabKey = "issues" | "efficiency" | "realtime" | "idle";

const TABS: { key: TabKey; label: string }[] = [
  { key: "issues", label: "Issues" },
  { key: "efficiency", label: "Efficiency" },
  { key: "realtime", label: "Real-time" },
  { key: "idle", label: "Idle Agents" },
];

const ALERT_TYPE_MAP: Record<AlertItem["type"], TabKey> = {
  alert: "issues",
  completed: "efficiency",
  "in-progress": "realtime",
  idle: "idle",
};

interface OpsTickerProps {
  onAlertClick?: (lat: number, lng: number) => void;
}

export function OpsTicker({ onAlertClick }: OpsTickerProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("issues");
  const [paused, setPaused] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!expanded) return;
    const handler = (e: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [expanded]);

  const filteredAlerts = alerts.filter(
    (a) => ALERT_TYPE_MAP[a.type] === activeTab
  );

  const tickerText = alerts
    .filter((a) => a.type === "alert")
    .map((a) => a.message)
    .join("   ·   ");

  return (
    <>
      {expanded && (
        <div 
          className="fixed inset-0 z-10 bg-black/10 backdrop-blur-[2px]" 
          onClick={() => setExpanded(false)}
        />
      )}
      <div
        ref={contentRef}
        className="absolute left-1/2 top-6 z-20 -translate-x-1/2"
        style={{ width: 600 }}
      >
      <Card
        className="border-border/60 bg-card/85 shadow-xl backdrop-blur-md overflow-hidden cursor-pointer"
        onClick={() => setExpanded((v) => !v)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Collapsed state — scrolling marquee */}
        {!expanded && (
          <div className="flex items-center gap-3 px-4 py-2.5">
            <span className="flex h-2 w-2 shrink-0 animate-pulse rounded-full bg-red-500" />
            <div className="overflow-hidden flex-1">
              <p
                className={cn(
                  "whitespace-nowrap text-xs font-medium text-foreground",
                  !paused && "animate-[ticker_20s_linear_infinite]"
                )}
                style={
                  paused
                    ? {}
                    : { animation: "ticker 20s linear infinite" }
                }
              >
                {tickerText}
              </p>
            </div>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform" />
          </div>
        )}

        {/* Expanded state */}
        {expanded && (
          <div
            className="flex flex-col"
            style={{ maxHeight: 400 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tab bar */}
            <div className="flex border-b border-border/60 px-1 pt-1">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "px-4 py-2 text-xs font-medium transition-colors",
                    activeTab === tab.key
                      ? "border-b-2 border-primary text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                  <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-[10px]">
                    {alerts.filter((a) => ALERT_TYPE_MAP[a.type] === tab.key).length}
                  </span>
                </button>
              ))}
              <button
                onClick={() => setExpanded(false)}
                className="ml-auto px-3 text-muted-foreground hover:text-foreground text-xs"
              >
                ✕
              </button>
            </div>

            {/* Alert list */}
            <div className="overflow-y-auto divide-y divide-border/50">
              {filteredAlerts.length === 0 && (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  No items in this category
                </p>
              )}
              {filteredAlerts.map((alert) => (
                <button
                  key={alert.id}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/50"
                  onClick={() => onAlertClick?.(alert.lat, alert.lng)}
                >
                  {/* Icon avatar */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm">
                    {alert.agentName
                      .split(" ")
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {alert.agentName}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {alert.message}
                    </p>
                    <p className="text-[10px] text-muted-foreground/70">
                      {alert.location} · {alert.time}
                    </p>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        )}
      </Card>
      </div>
    </>
  );
}
