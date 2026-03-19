"use client";

import { useState } from "react";
import { X, Phone, MessageSquare, ChevronRight, Radio, ShieldCheck, UserCog, History, CreditCard, Car, Smartphone, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Agent, type Task, tasks, agents, properties } from "@/app/(dashboard)/data";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, MapPin, Camera, FileCheck, ZoomIn, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Map, MapMarker, MarkerContent } from "@/components/ui/map";

type AgentTab = "overview" | "qa" | "hr";

interface RightPanelProps {
  agent: Agent | null;
  task?: Task | null;
  onClose: () => void;
  onTaskClick?: (task: Task) => void;
  onPingAgent?: (agent: Agent) => void;
  onApproveTask?: (task: Task) => void;
  onRejectTask?: (task: Task, reason: string) => void;
  isQaModeActive?: boolean;
}

function ProgressBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span
          className={cn(
            "font-semibold",
            value >= 90
              ? "text-emerald-500"
              : value >= 70
                ? "text-amber-500"
                : "text-red-500"
          )}
        >
          {value}%
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", color)}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function MockPhoto({ label, url }: { label: string; url?: string }) {
  return (
    <div className="group relative aspect-square rounded-lg border border-border/60 overflow-hidden bg-muted transition-all hover:border-primary/40">
      {url ? (
        <img src={url} alt={label} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🏠</div>
            <p className="text-[9px] text-muted-foreground">{label}</p>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <ZoomIn className="h-6 w-6 text-white" />
      </div>
    </div>
  );
}

export function RightPanel({
  agent,
  task,
  onClose,
  onTaskClick,
  onPingAgent,
  onApproveTask,
  onRejectTask,
  isQaModeActive,
}: RightPanelProps) {
  const [activeTab, setActiveTab] = useState<AgentTab>("overview");
  const panelWidth = isQaModeActive || task ? 500 : 400;

  if (!agent && !task) return null;

  const currentTaskObj = agent?.currentTask
    ? tasks.find((t) => t.id === agent.currentTask)
    : null;

  const tabs: { key: AgentTab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <UserCog className="h-3 w-3" /> },
    { key: "qa", label: "QA Check", icon: <ShieldCheck className="h-3 w-3" /> },
    { key: "hr", label: "Agent Info", icon: <History className="h-3 w-3" /> },
  ];

  return (
    <div
      className={cn(
        "absolute right-0 top-0 bottom-0 z-30 flex flex-col border-l border-border/60 bg-card/95 shadow-2xl backdrop-blur-md",
        "transition-all duration-300 ease-in-out animate-in slide-in-from-right-full"
      )}
      style={{ width: panelWidth }}
    >
      {/* Fixed header */}
      <div className="flex shrink-0 items-center gap-3 border-b border-border/60 px-4 py-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white shadow-lg"
          style={{
            backgroundColor:
            agent
              ? (agent.status === "active"
                ? "#22c55e"
                : agent.status === "driving"
                  ? "#f59e0b"
                  : agent.status === "idle"
                    ? "#94a3b8"
                    : "#ef4444")
              : "#8b5cf6", // Purple for QA Task
          }}
        >
          {agent ? agent.avatar : "QA"}
        </div>
        <div className="flex-1 min-w-0">
          <p className="truncate text-base font-bold text-foreground">
            {agent?.name || task?.id}
          </p>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                agent?.status === "active" ? "bg-green-500 animate-pulse" : "bg-muted-foreground"
              )}
            />
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
              {agent ? (agent.status + (agent.currentTask ? ` · ${agent.currentTask}` : " · Standby")) : (task?.status + " REVIEW")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {agent && (
            <>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full"
                onClick={() => onPingAgent?.(agent)}
                title="Ping Agent"
              >
                <Radio className="h-4 w-4 text-violet-500" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full"
                title="Call Agent"
              >
                <Phone className="h-4 w-4 text-muted-foreground" />
              </Button>
            </>
          )}
          <div className="mx-1 h-4 w-px bg-border/60" />
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-full hover:bg-destructive/10 hover:text-destructive"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tabs - Only show for Agent, not for Task Review */}
      {agent && (
        <div className="flex shrink-0 border-b border-border/60 bg-muted/20 px-2 pt-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 py-3 text-[11px] font-bold uppercase tracking-wider transition-all",
                activeTab === tab.key
                  ? "border-b-2 border-primary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Content wrapper with flex layout for tab consistency */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ── Agent Views ── */}
        {agent && !task && (
          <>
            {/* ── Overview Tab ── */}
            {activeTab === "overview" && (
              <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
                {/* Quick stats grid */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-xl border border-border/40 bg-muted/30 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Today's Velocity
                    </p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-2xl font-black tabular-nums">
                        {agent.completedToday}
                      </span>
                      <span className="text-[10px] text-muted-foreground">tasks</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-border/40 bg-muted/30 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Performance
                    </p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-2xl font-black tabular-nums text-primary">
                        {agent.score}
                      </span>
                      <span className="text-[10px] text-muted-foreground">/ 100</span>
                    </div>
                  </div>
                </div>

                {/* Batteries & Hardware */}
                <div className="rounded-xl border border-border/40 bg-muted/30 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">
                    Systems Status
                  </p>
                  <div className="space-y-4">
                    <ProgressBar
                      label="Device Battery"
                      value={agent.battery}
                      color={
                        agent.battery < 20
                          ? "bg-red-500"
                          : agent.battery < 50
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                      }
                    />
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-muted-foreground">Network Latency</span>
                      <span className="font-bold text-emerald-500 font-mono">24ms (Strong 5G)</span>
                    </div>
                  </div>
                </div>

                {/* Performance Deep Dive */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Reliability Metrics
                  </p>
                  <div className="space-y-4">
                    <ProgressBar
                      label="First-Time Pass Rate"
                      value={agent.firstTimePassRate}
                      color="bg-primary shadow-[0_0_10px_rgba(var(--primary),0.2)]"
                    />
                    <ProgressBar
                      label="SLA Compliance"
                      value={agent.slaCompliance}
                      color="bg-primary shadow-[0_0_10px_rgba(var(--primary),0.2)]"
                    />
                  </div>
                </div>

                {/* Current Context */}
                {currentTaskObj && (
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Active Mission
                    </p>
                    <button
                      onClick={() => onTaskClick?.(currentTaskObj)}
                      className="w-full text-left rounded-xl border border-primary/20 bg-primary/5 p-4 transition-all hover:bg-primary/10 hover:border-primary/40 group relative overflow-hidden"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[9px] font-bold text-primary uppercase">
                          {currentTaskObj.type}
                        </span>
                        <ChevronRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="text-sm font-bold text-foreground mb-1">
                        {currentTaskObj.id}
                      </p>
                      <p className="text-[10px] text-muted-foreground line-clamp-1">
                        {currentTaskObj.address}
                      </p>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ── QA Tab ── */}
            {activeTab === "qa" && (
              <div className="flex flex-col h-full overflow-hidden">
                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 custom-scrollbar">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Live Feed / Evidence
                    </p>
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-[9px] font-bold text-red-600 dark:bg-red-900/30 dark:text-red-400 animate-pulse">
                      LIVE
                    </span>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-accent/30 p-4">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3 font-mono uppercase tracking-tight">
                      <History className="h-4 w-4 text-primary" />
                      Evidence Stream
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square rounded-lg bg-muted flex items-center justify-center text-[10px] text-muted-foreground border border-border/40 relative overflow-hidden group hover:border-primary/40 transition-all hover:shadow-md">
                          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="text-center group-hover:scale-110 transition-transform">
                            <div className="text-xl mb-1 opacity-60">📷</div>
                            <p className="font-mono opacity-60">EVID_{i}.JPG</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-border/40 p-4 space-y-3 bg-emerald-500/5 transition-colors hover:bg-emerald-500/10">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      AI Compliance Assistant
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center dark:bg-emerald-900/40">
                        <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <p className="text-[10px] leading-relaxed text-muted-foreground font-medium">
                        All mandatory fields populated. Image quality passes threshold. No policy violations detected.
                      </p>
                    </div>
                  </div>
                </div>

                {/* QA Decision bar - Pinned at bottom */}
                <div className="mt-auto p-5 border-t border-border/60 bg-muted/20 pb-10 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 h-12 border-destructive/20 text-destructive hover:bg-destructive/10 transition-colors uppercase text-xs font-bold tracking-widest">
                      Request Rework
                    </Button>
                    <Button className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 font-bold uppercase text-xs tracking-widest shadow-lg shadow-emerald-600/20">
                      Final Approval
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* ── HR/History Tab ── */}
            {activeTab === "hr" && (
              <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">
                  Agent Personnel Record
                </p>
                {[
                  { label: "License Number", value: agent.license, icon: <CreditCard className="h-4 w-4 text-primary" /> },
                  { label: "Vehicle Registered", value: agent.vehicle, icon: <Car className="h-4 w-4 text-primary" /> },
                  { label: "Phone Number", value: `+971 50 *** **${agent.id.slice(-2)}`, icon: <Smartphone className="h-4 w-4 text-primary" /> },
                  { label: "Date Joined", value: "Oct 12, 2025", icon: <Calendar className="h-4 w-4 text-primary" /> },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-xl border border-border/30 px-4 py-4 bg-muted/10 transition-all hover:bg-muted/20 hover:border-primary/20 hover:translate-x-1"
                  >
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shadow-inner">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm font-bold text-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ── Task Review View ── */}
        {task && (
          <div className="flex flex-col h-full overflow-hidden bg-background">
            <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-8 pb-32">
              {/* Telemetry & Location Mini-map */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Location Verification
                  </p>
                  <Badge variant="outline" className="text-[9px] bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                    GEOFENCE MATCH
                  </Badge>
                </div>
                <div className="relative h-48 rounded-xl border border-border/60 overflow-hidden shadow-inner bg-muted">
                  <Map
                    center={[task.lng, task.lat]}
                    zoom={15}
                    interactive={false}
                    className="h-full w-full"
                  >
                    <MapMarker longitude={task.lng} latitude={task.lat}>
                       <MarkerContent>
                          <div className="h-20 w-20 rounded-full bg-primary/10 border-2 border-primary/20 animate-pulse flex items-center justify-center">
                             <div className="h-3 w-3 rounded-full bg-primary border-2 border-white shadow-lg" />
                          </div>
                       </MarkerContent>
                    </MapMarker>
                  </Map>
                  <div className="absolute bottom-2 left-2 rounded-lg bg-card/90 px-2 py-1 text-[9px] font-medium border border-border/60 shadow-xl backdrop-blur-md">
                    Ping: <span className="font-mono text-primary">{task.lat.toFixed(4)}, {task.lng.toFixed(4)}</span>
                  </div>
                </div>
              </div>

              {/* Task Checklist */}
              {task.qaPayload && (
                <div className="space-y-3">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Action Items
                  </p>
                  <div className="space-y-2">
                    {task.qaPayload.checklist.map((item, i) => (
                      <div key={i} className={cn(
                        "flex items-start gap-3 p-3 rounded-xl border transition-all",
                        item.checked ? "border-emerald-500/20 bg-emerald-500/5" : "border-red-500/20 bg-red-500/5"
                      )}>
                        <div className={cn(
                          "h-4 w-4 rounded-md flex items-center justify-center mt-0.5",
                          item.checked ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                        )}>
                          {item.checked ? <CheckCircle2 className="h-2.5 w-2.5" /> : <XCircle className="h-2.5 w-2.5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-bold text-foreground truncate">{item.label}</p>
                          {item.note && (
                            <p className="text-[9px] text-muted-foreground mt-0.5 italic line-clamp-1">
                              "{item.note}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Evidence Gallery */}
              {task.qaPayload && task.qaPayload.photos.length > 0 && (
                <div className="space-y-3">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Evidence Gallery
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {task.qaPayload.photos.map((photo, i) => (
                      <MockPhoto key={i} label={photo.label} url={photo.url} />
                    ))}
                  </div>
                </div>
              )}

              {/* Signature */}
              {task.qaPayload?.requiresSignature && task.qaPayload.signatureUrl && (
                <div className="space-y-3">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Client Handover
                  </p>
                  <div className="rounded-xl border border-border/40 p-4 bg-card text-center">
                    <img src={task.qaPayload.signatureUrl} alt="Signature" className="h-16 mx-auto mb-2 brightness-0 dark:invert opacity-80" />
                    <div className="h-px w-24 bg-border/60 mx-auto mb-2" />
                    <p className="text-[10px] font-bold text-foreground uppercase tracking-wider">Verified Signature</p>
                  </div>
                </div>
              )}
            </div>

            {/* Decision Bar */}
            <div className="mt-auto p-5 border-t border-border/60 bg-muted/20 pb-10 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
               <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 h-11 border-destructive/20 text-destructive hover:bg-destructive/10 transition-colors uppercase text-[10px] font-black tracking-widest"
                  onClick={() => onRejectTask?.(task, "Rework required")}
                >
                  <XCircle className="h-3.5 w-3.5 mr-2" />
                  Request Rework
                </Button>
                <Button 
                  className="flex-1 h-11 bg-emerald-600 hover:bg-emerald-700 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-emerald-600/20"
                  onClick={() => onApproveTask?.(task)}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 mr-2" />
                  Approve Task
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
