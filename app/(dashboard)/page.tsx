"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { MapLayer } from "@/components/features/dashboard/map-layer";
import { GlobalTelemetry } from "@/components/features/dashboard/global-telemetry";
import { OpsTicker } from "@/components/features/dashboard/ops-ticker";
import { MapToolControls } from "@/components/features/dashboard/map-tool-controls";
import { LeftDrawer } from "@/components/features/dashboard/left-drawer";
import { RightPanel } from "@/components/features/dashboard/right-panel";
import { BottomDrawer, type SnapPoint } from "@/components/features/dashboard/bottom-drawer";
import { CommsFAB } from "@/components/features/dashboard/comms-fab";
import { LowBatteryModal } from "@/components/features/dashboard/low-battery-modal";
import { agents, tasks, type Agent, type Task, type Property } from "./data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Crosshair, X } from "lucide-react";

type MapMode = "fleet" | "scout";

interface DroppedPin {
  id: string;
  lat: number;
  lng: number;
  label: string;
}

const SCOUT_DURATIONS = [
  { label: "30 Minutes", value: 30 },
  { label: "1 Hour", value: 60 },
  { label: "2 Hours", value: 120 },
  { label: "4 Hours", value: 240 },
];

// ─── Toast-style notification ─────────────────────────────────────────────────

interface ToastItem {
  id: string;
  type: "success" | "info" | "warning";
  message: string;
}

function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div className="absolute bottom-24 right-6 z-50 flex flex-col-reverse gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 shadow-xl backdrop-blur-md text-sm font-medium animate-in slide-in-from-right-4 ${
            t.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-100"
              : t.type === "warning"
                ? "border-amber-500/40 bg-amber-500/20 text-amber-100"
                : "border-primary/40 bg-primary/20 text-foreground"
          }`}
        >
          <span className="flex-1">{t.message}</span>
          <button
            onClick={() => onDismiss(t.id)}
            className="ml-2 hover:opacity-70 transition-opacity"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── Assign Agent Modal ───────────────────────────────────────────────────────

function AssignAgentModal({
  task,
  onAssign,
  onClose,
}: {
  task: Task;
  onAssign: (agentId: string, agentName: string) => void;
  onClose: () => void;
}) {
  const eligibleAgents = agents.filter(
    (a) => a.status !== "offline" && a.battery > 15
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-96 rounded-2xl border border-border/60 bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <div>
            <p className="text-sm font-bold text-foreground">Assign Agent</p>
            <p className="text-xs text-muted-foreground">
              {task.id} — {task.address}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-muted">
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
        <div className="max-h-80 divide-y divide-border/40 overflow-auto">
          {eligibleAgents.map((agent) => (
            <button
              key={agent.id}
              className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-muted/60 transition-colors"
              onClick={() => onAssign(agent.id, agent.name)}
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{
                  backgroundColor:
                    agent.status === "active"
                      ? "#22c55e"
                      : agent.status === "driving"
                        ? "#f59e0b"
                        : "#94a3b8",
                }}
              >
                {agent.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">
                  {agent.name}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {agent.completedToday} tasks today · {agent.battery}% battery ·{" "}
                  <span className="capitalize">{agent.status}</span>
                </p>
              </div>
              <Badge
                variant="outline"
                className="shrink-0 text-[10px] tabular-nums"
              >
                Score {agent.score}
              </Badge>
            </button>
          ))}
        </div>
        <div className="border-t border-border/60 px-5 py-3">
          <Button
            variant="outline"
            className="w-full"
            size="sm"
            onClick={onClose}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  const mapRef = useRef<import("maplibre-gl").Map | null>(null);
  const [mode, setMode] = useState<MapMode>("fleet");
  const [leftOpen, setLeftOpen] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showBatteryModal, setShowBatteryModal] = useState(false);
  const [assigningTask, setAssigningTask] = useState<Task | null>(null);
  const [droppedPins, setDroppedPins] = useState<DroppedPin[]>([]);
  const [dropPinMode, setDropPinMode] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnPolygon, setDrawnPolygon] = useState<[number, number][]>([]);
  const [showScoutModal, setShowScoutModal] = useState(false);
  const [scoutDuration, setScoutDuration] = useState(30);
  const [scoutAgentId, setScoutAgentId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [snap, setSnap] = useState<SnapPoint>("closed");
  const [selectedReviewTaskId, setSelectedReviewTaskId] = useState<string | null>(null);
  const [localTasks, setLocalTasks] = useState<Task[]>(tasks);

  const lowBatteryAgent = agents.find((a) => a.battery < 15) ?? agents[2];

  const pushToast = useCallback((title: string, type: ToastItem["type"] = "info") => {
    const id = `t-${crypto.randomUUID()}`;
    setToasts((prev) => [...prev, { id, message: title, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const flyToAgent = useCallback((agent: Agent) => {
    mapRef.current?.flyTo({
      center: [agent.lng, agent.lat],
      zoom: 14,
      offset: [leftOpen ? 190 : 0, 0],
      duration: 1000,
    });
  }, [leftOpen]);

  const handleAlertClick = useCallback((lat: number, lng: number) => {
    mapRef.current?.flyTo({ center: [lng, lat], zoom: 14, duration: 1200 });
  }, []);

  const handleAgentSelect = useCallback(
    (agent: Agent) => {
      setSelectedAgent(agent);
      setSelectedTask(null);
      if (agent.battery < 15) setShowBatteryModal(true);
      flyToAgent(agent);
    },
    [flyToAgent]
  );

  const handleAgentClickOnMap = useCallback((agent: Agent) => {
    setSelectedAgent(agent);
    setSelectedTask(null);
    // Route is shown automatically via selectedAgentId prop
  }, []);

  const handleTaskClick = useCallback((task: Task) => {
    setSelectedTask(task);
    // If the task has an assigned agent and that agent is not already selected, clear agent selection
    // so we use task-level route lookup
    if (task.assignedAgentId && selectedAgent?.id !== task.assignedAgentId) {
      setSelectedAgent(null);
    }
    setSelectedReviewTaskId(null);
    mapRef.current?.flyTo({
      center: [task.lng, task.lat],
      zoom: 14,
      duration: 1000,
    });
  }, [selectedAgent]);

  const handleTaskView = useCallback((task: Task) => {
    handleTaskClick(task);
  }, [handleTaskClick]);

  const handleReviewTaskSelect = useCallback((task: Task) => {
    setSelectedReviewTaskId(task.id);
    setSelectedAgent(null);
    setSelectedTask(null);
    mapRef.current?.flyTo({
      center: [task.lng, task.lat],
      zoom: 16,
      duration: 1000,
      offset: [leftOpen ? 180 : 0, 0]
    });
  }, [leftOpen]);

  const handleApproveTask = useCallback((task: Task) => {
    pushToast(`✅ Task ${task.id} approved. Result finalized.`, "success");
    setLocalTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: "Completed" } : t));
    setSelectedReviewTaskId(null);
  }, [pushToast]);

  const handleRejectTask = useCallback((task: Task, reason: string) => {
    pushToast(`❌ Task ${task.id} rejected: ${reason}. Sent back to agent.`, "warning");
    setLocalTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: "Driving" } : t));
    setSelectedReviewTaskId(null);
  }, [pushToast]);

  const handlePropertyClick = useCallback((property: Property) => {
    mapRef.current?.flyTo({
      center: [property.lng, property.lat],
      zoom: 15,
      duration: 1000,
    });
  }, []);

  const handleAssignTask = useCallback((task: Task) => {
    setAssigningTask(task);
  }, []);

  const handleConfirmAssign = useCallback(
    (agentId: string, agentName: string) => {
      if (!assigningTask) return;
      pushToast(
        `✅ ${assigningTask.id} assigned to ${agentName}`,
        "success"
      );
      setAssigningTask(null);
    },
    [assigningTask, pushToast]
  );

  const handlePinDropped = useCallback((pin: DroppedPin) => {
    setDroppedPins((prev) => [...prev, pin]);
  }, []);

  const handlePinRemoved = useCallback((id: string) => {
    setDroppedPins((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleDropPinMode = useCallback(() => {
    setDropPinMode((v) => {
      if (!v) {
        setIsDrawing(false);
        pushToast("📍 Drop pin mode active — click the map", "info");
      }
      return !v;
    });
  }, [pushToast]);

  const toggleDrawingMode = useCallback(() => {
    setIsDrawing((v) => {
      if (!v) {
        setDropPinMode(false);
        setDrawnPolygon([]);
        pushToast("📐 Polygon mode active — click to set boundary points", "info");
      }
      return !v;
    });
  }, [pushToast]);

  const handleFinishDrawing = useCallback(() => {
    if (drawnPolygon.length < 3) {
      pushToast("⚠️ Define at least 3 points for a scouting zone", "warning");
      return;
    }
    setIsDrawing(false);
    setScoutAgentId(agents[0].id);
    setShowScoutModal(true);
  }, [drawnPolygon, agents, pushToast]);

  const handleConfirmScoutMission = useCallback(() => {
    if (!scoutAgentId) return;
    const agent = agents.find((a) => a.id === scoutAgentId);
    pushToast(`✅ Scouting mission assigned to ${agent?.name} (${scoutDuration}m)`, "success");
    setShowScoutModal(false);
    setDrawnPolygon([]);
  }, [scoutAgentId, scoutDuration, pushToast]);

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
  }, [router, supabase]);

  const bottomOffset = snap === "closed" ? 56 : snap === "peek" ? "calc(35vh + 16px)" : "calc(85vh + 16px)";

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      {/* ── Layer 0: Full-screen map ── */}
      <MapLayer
        mode={mode}
        mapRef={mapRef}
        onAgentClick={handleAgentClickOnMap}
        onTaskClick={handleTaskClick}
        onPropertyClick={handlePropertyClick}
        onAssignTask={handleAssignTask}
        selectedAgentId={selectedAgent?.id ?? null}
        selectedTaskId={selectedTask?.id ?? null}
        selectedReviewTaskId={selectedReviewTaskId}
        droppedPins={droppedPins}
        onPinDropped={handlePinDropped}
        onPinRemoved={handlePinRemoved}
        dropPinMode={dropPinMode}
        isDrawing={isDrawing}
        drawnPolygon={drawnPolygon}
        onPolygonUpdate={setDrawnPolygon}
        onApproveTask={handleApproveTask}
        onRejectTask={handleRejectTask}
      />

      {/* ── Layer 1: Command HUD ── */}
      <div
        className="absolute top-6 z-20 transition-[left] duration-300"
        style={{ left: leftOpen ? 380 + 24 : 24 }}
      >
        <GlobalTelemetry />
      </div>

      <OpsTicker onAlertClick={handleAlertClick} />

      <MapToolControls
        mapRef={mapRef}
        mode={mode}
        isDrawing={isDrawing}
        onModeToggle={() =>
          setMode((m) => (m === "fleet" ? "scout" : "fleet"))
        }
        onToggleDrawing={toggleDrawingMode}
        dropPinMode={dropPinMode}
        onToggleDropPin={toggleDropPinMode}
        onLogout={handleLogout}
        bottomOffset={bottomOffset}
      />

      {isDrawing && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-4 rounded-2xl border border-primary/20 bg-card/90 px-6 py-3 shadow-2xl backdrop-blur-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Crosshair className="h-5 w-5 animate-spin-slow" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Scouting Area Tool</p>
              <p className="text-[10px] text-muted-foreground">{drawnPolygon.length} points set</p>
            </div>
            <div className="ml-4 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => { setIsDrawing(false); setDrawnPolygon([]); }}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleFinishDrawing} disabled={drawnPolygon.length < 3}>
                Finish Area
              </Button>
            </div>
          </div>
        </div>
      )}


      {/* ── Layer 2: Drawers ── */}
      <LeftDrawer
        isOpen={leftOpen}
        onToggle={() => setLeftOpen((v) => !v)}
        onAgentSelect={handleAgentSelect}
        onTaskSelect={handleTaskView}
        onReviewTaskSelect={handleReviewTaskSelect}
        onAssignTask={handleAssignTask}
        tasks={localTasks}
      />

      <BottomDrawer
        leftDrawerOpen={leftOpen}
        snap={snap}
        onSnapChange={setSnap}
        onTaskView={handleTaskView}
        onAgentView={handleAgentSelect}
        onAssignTask={handleAssignTask}
      />

      <AnimatePresence mode="wait">
        {selectedAgent && (
          <motion.div
            key="right-panel-agent"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 z-30"
          >
            <RightPanel
              agent={selectedAgent}
              onClose={() => setSelectedAgent(null)}
              onTaskClick={handleTaskClick}
              onPingAgent={(agent) => pushToast(`📡 Ping sent to ${agent.name}`, "info")}
            />
          </motion.div>
        )}
        
        {selectedReviewTaskId && (() => {
          const task = localTasks.find(t => t.id === selectedReviewTaskId);
          if (!task) return null;
          const agent = agents.find(a => a.id === task.assignedAgentId);
          
          return (
            <motion.div
              key="right-panel-review"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 z-30"
            >
              <RightPanel
                agent={agent || agents[0]}
                task={task}
                onClose={() => setSelectedReviewTaskId(null)}
                onApproveTask={handleApproveTask}
                onRejectTask={handleRejectTask}
                onTaskClick={handleTaskClick}
              />
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ── Layer 50: FABs & Modals ── */}
      <CommsFAB leftDrawerOpen={leftOpen} hasLiveAudio />

      {showBatteryModal && (
        <LowBatteryModal
          agent={lowBatteryAgent}
          onForceStart={() => {
            setShowBatteryModal(false);
            pushToast(`⚡ Force start issued for ${lowBatteryAgent.name}`, "warning");
          }}
          onPingAgent={() => {
            setShowBatteryModal(false);
            pushToast(`📡 Ping sent to ${lowBatteryAgent.name}`, "info");
          }}
        />
      )}

      {/* Assign Agent Modal */}
      {assigningTask && (
        <AssignAgentModal
          task={assigningTask}
          onAssign={handleConfirmAssign}
          onClose={() => setAssigningTask(null)}
        />
      )}

      {/* Scouting Mission Configuration Modal */}
      {showScoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-[400px] rounded-2xl border border-border/60 bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">Configure Scouting Mission</h3>
                <p className="text-xs text-muted-foreground">Define parameters for the selected area</p>
              </div>
              <Button size="icon" variant="ghost" className="rounded-full" onClick={() => setShowScoutModal(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mr-2">
                  Mission Duration
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SCOUT_DURATIONS.map((d) => (
                    <button
                      key={d.value}
                      onClick={() => setScoutDuration(d.value)}
                      className={`flex h-10 items-center justify-center rounded-lg border text-xs transition-all ${
                        scoutDuration === d.value
                          ? "border-primary bg-primary/10 text-primary font-bold shadow-sm"
                          : "border-border/60 bg-muted/30 text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Assign Agent
                </label>
                <div className="grid grid-cols-1 gap-1 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                  {agents.map((agent) => (
                    <button
                      key={agent.id}
                      onClick={() => setScoutAgentId(agent.id)}
                      className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${
                        scoutAgentId === agent.id
                          ? "border-primary bg-primary/10 ring-1 ring-primary/20 shadow-sm"
                          : "border-border/40 bg-muted/20 hover:bg-muted/40"
                      }`}
                    >
                      <img src={agent.avatar} alt="" className="h-6 w-6 rounded-full" />
                      <div className="text-left">
                        <p className={`text-xs font-bold ${scoutAgentId === agent.id ? "text-primary" : "text-foreground"}`}>
                          {agent.name}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase">Field Operations</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3 pt-6 border-t border-border/40">
              <Button variant="outline" className="flex-1" onClick={() => setShowScoutModal(false)}>
                Cancel
              </Button>
              <Button className="flex-1 font-bold" onClick={handleConfirmScoutMission}>
                Confirm Mission
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toasts */}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
