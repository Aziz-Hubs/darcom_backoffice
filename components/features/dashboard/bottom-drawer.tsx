"use client";

import { useState, useRef } from "react";
import { GripHorizontal, ChevronUp, ExternalLink, User, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  tasks,
  agents,
  timeline,
  kanbanColumns,
  getTaskTypeColor,
  type Task,
  type Agent,
  type TaskStatus,
} from "@/app/(dashboard)/data";

type DrawerView = "gantt" | "kanban" | "grid";
export type SnapPoint = "closed" | "peek" | "full";

const SNAP_HEIGHTS: Record<SnapPoint, string> = {
  closed: "h-10",
  peek: "h-[35vh]",
  full: "h-[85vh]",
};

const HOURS = Array.from({ length: 16 }, (_, i) => i + 4); // 04:00 – 19:00
const HOUR_WIDTH = 80; // px per hour

interface BottomDrawerProps {
  leftDrawerOpen: boolean;
  snap: SnapPoint;
  onSnapChange: (snap: SnapPoint) => void;
  onTaskView?: (task: Task) => void;
  onAgentView?: (agent: Agent) => void;
  onAssignTask?: (task: Task) => void;
}

function GanttView({
  onTaskView,
}: {
  onTaskView: (task: Task) => void;
}) {
  const agentNames = Array.from(new Set(timeline.map((b) => b.agentName)));

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sticky agent names column */}
      <div className="w-40 shrink-0 border-r border-border/60 bg-card/80">
        <div className="h-8 border-b border-border/60 flex items-center px-3">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Agent
          </span>
        </div>
        {agentNames.map((name) => (
          <div
            key={name}
            className="flex h-12 items-center px-3 border-b border-border/40"
          >
            <span className="truncate text-xs font-medium text-foreground">
              {name.split(" ")[0]}
            </span>
          </div>
        ))}
      </div>

      {/* Scrollable timeline */}
      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <div style={{ minWidth: HOURS.length * HOUR_WIDTH }}>
          {/* Hour header */}
          <div className="flex h-8 border-b border-border/60">
            {HOURS.map((h) => (
              <div
                key={h}
                className="flex shrink-0 items-center border-r border-border/30 px-2"
                style={{ width: HOUR_WIDTH }}
              >
                <span className="text-[10px] text-muted-foreground">
                  {String(h).padStart(2, "0")}:00
                </span>
              </div>
            ))}
          </div>

          {/* Rows */}
          {agentNames.map((agentName) => {
            const blocks = timeline.filter((b) => b.agentName === agentName);
            return (
              <div
                key={agentName}
                className="relative h-12 border-b border-border/40"
              >
                {blocks.map((block) => {
                  const task = tasks.find((t) => t.id === block.taskId);
                  return (
                    <button
                      key={block.taskId}
                      onClick={() => task && onTaskView(task)}
                      className={cn(
                        "absolute top-1.5 flex h-9 items-center rounded-md px-2 text-[10px] font-semibold text-white shadow-sm hover:brightness-110 hover:shadow-md transition-all cursor-pointer",
                        block.conflict ? "ring-2 ring-red-500" : ""
                      )}
                      style={{
                        left: (block.startHour - 4) * HOUR_WIDTH + 2,
                        width: block.durationHours * HOUR_WIDTH - 4,
                        backgroundColor: getTaskTypeColor(block.taskType),
                      }}
                      title={`${block.taskId} — click to view on map`}
                    >
                      <span className="flex items-center gap-1 truncate">
                        {block.conflict && <span>⚠</span>}
                        {block.taskId}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function KanbanView({
  onTaskView,
  onAssignTask,
}: {
  onTaskView: (task: Task) => void;
  onAssignTask: (task: Task) => void;
}) {
  const getCardsForStatus = (status: TaskStatus) =>
    tasks.filter((t) => t.status === status);

  return (
    <div className="flex h-full gap-2 overflow-x-auto p-3">
      {kanbanColumns.map((col) => {
        const cards = getCardsForStatus(col.status);
        return (
          <div
            key={col.status}
            className="flex h-full w-52 shrink-0 flex-col rounded-lg border border-border/60 bg-muted/40"
          >
            <div className="flex items-center gap-2 border-b border-border/60 px-3 py-2">
              <span className={cn("h-2 w-2 rounded-full", col.color)} />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground">
                {col.label}
              </span>
              <span className="ml-auto text-[10px] text-muted-foreground">
                {cards.length}
              </span>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto p-2">
              {cards.length === 0 && (
                <p className="py-4 text-center text-[10px] text-muted-foreground">
                  Empty
                </p>
              )}
              {cards.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onTaskView(task)}
                  className="rounded-md border border-border/60 bg-card p-2.5 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-0.5"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-foreground">
                      {task.id}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 text-[9px] font-semibold",
                        task.slaMinutes < 10
                          ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {task.slaMinutes}m
                    </span>
                  </div>
                  <p className="mb-2 text-[9px] text-muted-foreground line-clamp-1">
                    {task.assignedAgentId
                      ? agents.find((a) => a.id === task.assignedAgentId)?.name.split(" ")[0] ?? "—"
                      : "Unassigned"}
                  </p>
                  {task.status === "Unassigned" && (
                    <div className="flex gap-1">
                      <button
                        className="flex-1 rounded bg-primary px-1.5 py-0.5 text-[9px] font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAssignTask(task);
                        }}
                      >
                        Assign
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GridView({
  onTaskView,
  onAgentView,
  onAssignTask,
}: {
  onTaskView: (task: Task) => void;
  onAgentView: (agent: Agent) => void;
  onAssignTask: (task: Task) => void;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const unassignedSelected = Array.from(selected)
    .map((id) => tasks.find((t) => t.id === id))
    .filter((t): t is Task => !!t && t.status === "Unassigned");

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <div className="overflow-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-card/95">
            <tr className="border-b border-border/60">
              <th className="w-8 p-3 text-left" />
              <th className="sticky left-0 bg-card/95 p-3 text-left font-semibold text-muted-foreground">
                Task ID
              </th>
              <th className="p-3 text-left font-semibold text-muted-foreground">
                Type
              </th>
              <th className="p-3 text-left font-semibold text-muted-foreground">
                Agent
              </th>
              <th className="p-3 text-left font-semibold text-muted-foreground">
                Address
              </th>
              <th className="p-3 text-left font-semibold text-muted-foreground">
                Status
              </th>
              <th className="p-3 text-left font-semibold text-muted-foreground">
                SLA
              </th>
              <th className="sticky right-0 bg-card/95 p-3 text-right font-semibold text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50 text-[11px]">
            {tasks.map((task) => {
              const agent = agents.find((a) => a.id === task.assignedAgentId);
              return (
                <tr
                  key={task.id}
                  onClick={() => onTaskView(task)}
                  className={cn(
                    "transition-all hover:bg-accent/40 cursor-pointer group",
                    selected.has(task.id) && "bg-primary/5"
                  )}
                >
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.has(task.id)}
                      onChange={() => toggle(task.id)}
                      className="rounded border-border cursor-pointer"
                    />
                  </td>
                  <td className="sticky left-0 bg-inherit p-3 font-bold group-hover:text-primary transition-colors">
                    {task.id}
                  </td>
                  <td className="p-3 text-muted-foreground">{task.type}</td>
                  <td className="p-3">
                    {agent ? (
                      <button
                        className="text-primary hover:underline font-semibold"
                        onClick={() => onAgentView(agent)}
                      >
                        {agent.name.split(" ")[0]}
                      </button>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="max-w-[180px] p-3">
                    <span className="line-clamp-1 text-muted-foreground">
                      {task.address}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        task.status === "Completed"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                          : task.status === "Processing"
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                            : task.status === "Driving"
                              ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              : "bg-muted text-muted-foreground"
                      )}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={cn(
                        "font-semibold",
                        task.slaMinutes < 10 ? "text-red-500" : "text-foreground"
                      )}
                    >
                      {task.slaMinutes}m
                    </span>
                  </td>
                  <td className="sticky right-0 bg-inherit p-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {task.status === "Unassigned" && (
                        <button
                          className="flex items-center gap-1 rounded bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary hover:bg-primary/20 transition-colors shadow-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAssignTask(task);
                          }}
                        >
                          <User className="h-2.5 w-2.5" />
                          Assign
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bulk action pill */}
      {selected.size > 0 && (
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <div className="flex items-center gap-3 rounded-full border border-border/60 bg-card/95 px-5 py-2.5 shadow-xl backdrop-blur-md">
            <span className="text-xs font-semibold text-foreground">
              {selected.size} selected
            </span>
            <div className="h-3.5 w-px bg-border" />
            <button
              className="text-xs font-semibold text-primary hover:underline"
              onClick={() => {
                // Assign all unassigned selected tasks
                unassignedSelected.forEach((t) => onAssignTask?.(t));
                setSelected(new Set());
              }}
            >
              Assign All ({unassignedSelected.length})
            </button>
            <button
              className="text-xs font-semibold text-destructive hover:underline"
              onClick={() => setSelected(new Set())}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const SNAP_CYCLE: SnapPoint[] = ["closed", "peek", "full"];

export function BottomDrawer({
  leftDrawerOpen,
  snap,
  onSnapChange,
  onTaskView,
  onAgentView,
  onAssignTask,
}: BottomDrawerProps) {
  const [view, setView] = useState<DrawerView>("gantt");
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPress = useRef(false);

  const cycleSnap = () => {
    const idx = SNAP_CYCLE.indexOf(snap);
    onSnapChange(SNAP_CYCLE[(idx + 1) % SNAP_CYCLE.length]);
  };

  const handlePointerDown = () => {
    isLongPress.current = false;
    timerRef.current = setTimeout(() => {
      if (snap === "peek") {
        onSnapChange("closed");
        isLongPress.current = true;
      }
    }, 600); // 600ms for long press
  };

  const handlePointerUp = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handlePointerLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClick = () => {
    if (isLongPress.current) {
      isLongPress.current = false;
      return;
    }
    cycleSnap();
  };

  const views: { key: DrawerView; label: string }[] = [
    { key: "gantt", label: "Timeline" },
    { key: "kanban", label: "Kanban" },
    { key: "grid", label: "All Tasks" },
  ];

  const noop = () => {};

  return (
    <div
      className={cn(
        "absolute bottom-0 right-0 z-30 flex flex-col border-t border-border/60 bg-card/90 shadow-2xl backdrop-blur-md",
        "transition-[height] duration-300 ease-in-out",
        SNAP_HEIGHTS[snap]
      )}
      style={{ left: leftDrawerOpen ? 380 : 0 }}
    >
      {/* Drag handle */}
      <button
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        className="flex w-full shrink-0 items-center justify-center gap-2 py-2 hover:bg-accent/40 transition-colors cursor-grab active:cursor-grabbing"
        aria-label="Toggle drawer (Long press peek to close)"
      >
        <GripHorizontal className="h-4 w-4 text-muted-foreground" />
      </button>

      {snap !== "closed" && (
        <>
          {/* View tabs */}
          <div className="flex shrink-0 border-b border-border/60 px-4">
            {views.map((v) => (
              <button
                key={v.key}
                onClick={() => setView(v.key)}
                className={cn(
                  "px-4 py-2 text-xs font-semibold transition-colors",
                  view === v.key
                    ? "border-b-2 border-primary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {v.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="min-h-0 flex-1 overflow-hidden">
            {view === "gantt" && (
              <GanttView onTaskView={onTaskView ?? noop} />
            )}
            {view === "kanban" && (
              <KanbanView
                onTaskView={onTaskView ?? noop}
                onAssignTask={onAssignTask ?? noop}
              />
            )}
            {view === "grid" && (
              <GridView
                onTaskView={onTaskView ?? noop}
                onAgentView={onAgentView ?? noop}
                onAssignTask={onAssignTask ?? noop}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
