"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, GripVertical, Search, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  agents,
  getPriorityBadgeClass,
  getAgentStatusColor,
  type Agent,
  type Task,
} from "@/app/(dashboard)/data";

type LeftTab = "tasks" | "agents" | "review";

interface LeftDrawerProps {
  isOpen: boolean;
  onToggle: () => void;
  onAgentSelect: (agent: Agent) => void;
  onTaskSelect?: (task: Task) => void;
  onReviewTaskSelect?: (task: Task) => void;
  onAssignTask?: (task: Task) => void;
  tasks: Task[];
}

function TaskCard({
  task,
  onViewOnMap,
  onAssign,
}: {
  task: Task;
  onViewOnMap: (task: Task) => void;
  onAssign: (task: Task) => void;
}) {
  const [dragging, setDragging] = useState(false);

  return (
    <div
      onClick={() => onViewOnMap(task)}
      onMouseDown={() => setDragging(true)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      className={cn(
        "rounded-lg border border-border/60 bg-card p-3 cursor-pointer transition-all select-none",
        dragging
          ? "rotate-1 shadow-2xl scale-[1.02] cursor-grabbing"
          : "hover:shadow-md hover:-translate-y-0.5"
      )}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {task.type}
        </span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-semibold",
            getPriorityBadgeClass(task.priority)
          )}
        >
          {task.priority}
        </span>
      </div>
      <div className="mb-1 flex items-center gap-1.5">
        <span className="text-xs font-bold text-foreground">{task.id}</span>
        <span className="text-[10px] text-muted-foreground">
          · SLA {task.slaMinutes}m
        </span>
      </div>
      <p className="mb-3 text-xs text-muted-foreground line-clamp-2">
        {task.address}
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          className="rounded-md bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          onClick={(e) => {
            e.stopPropagation();
            onAssign(task);
          }}
        >
          Assign
        </button>
      </div>
    </div>
  );
}

function AgentRow({
  agent,
  onClick,
}: {
  agent: Agent;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-accent/60"
    >
      {/* Avatar with status dot */}
      <div className="relative shrink-0">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: getAgentStatusColor(agent.status) }}
        >
          {agent.avatar}
        </div>
        <span
          className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card"
          style={{ backgroundColor: getAgentStatusColor(agent.status) }}
        />
      </div>

      {/* Name & status */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-foreground">
          {agent.name}
        </p>
        <p className="text-[10px] text-muted-foreground capitalize">
          {agent.status}
          {agent.currentTask && ` · ${agent.currentTask}`}
        </p>
      </div>

      {/* Scorecard badge */}
      <div className="flex shrink-0 items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
        <Star className="h-2.5 w-2.5 fill-current" />
        {agent.score}
      </div>
    </button>
  );
}

function ReviewTaskCard({
  task,
  onSelect,
}: {
  task: Task;
  onSelect: (task: Task) => void;
}) {
  return (
    <div
      onClick={() => onSelect(task)}
      className="group relative w-full rounded-lg border border-border/60 bg-card p-3 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
    >
      <div className="mb-2 flex items-center justify-between">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase",
            getPriorityBadgeClass(task.priority)
          )}
        >
          {task.priority}
        </span>
        {task.slaMinutes < 0 && (
          <span className="flex items-center gap-1 text-[9px] font-bold text-red-500 animate-pulse">
            SLA BREACH
          </span>
        )}
      </div>
      
      <p className="text-xs font-bold text-foreground mb-0.5 group-hover:text-primary transition-colors">
        {task.id}
      </p>
      <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        {task.type}
      </p>
      <p className="text-[10px] text-muted-foreground line-clamp-1">
        {task.address}
      </p>

      <div className="mt-3 flex items-center justify-between border-t border-border/40 pt-2">
        <div className="flex items-center gap-1.5">
          <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center text-[8px] font-bold text-primary">
            {task.assignedAgentId?.toUpperCase()}
          </div>
          <span className="text-[9px] font-medium text-muted-foreground">
            Agent {task.assignedAgentId}
          </span>
        </div>
        <ChevronRight className="h-3 w-3 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}

export function LeftDrawer({
  isOpen,
  onToggle,
  onAgentSelect,
  onTaskSelect,
  onReviewTaskSelect,
  onAssignTask,
  tasks,
}: LeftDrawerProps) {
  const [activeTab, setActiveTab] = useState<LeftTab>("tasks");

  const unassignedTasks = tasks.filter((t) => t.status === "Unassigned");
  const qaTasks = tasks.filter((t) => t.status === "QA");

  return (
    <>
      {/* Drawer panel */}
      <div
        className={cn(
          "absolute left-0 top-0 bottom-0 z-30 flex flex-col border-r border-border/60 bg-card/90 shadow-2xl backdrop-blur-md transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ width: 380 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
          <div>
            <h2 className="text-sm font-bold text-foreground">Dispatch Center</h2>
            <p className="text-[10px] text-muted-foreground">
              {unassignedTasks.length} unassigned · {agents.filter((a) => a.status === "active").length} active agents
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a 
              href="/qa" 
              className="flex items-center gap-1.5 rounded-md bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary transition-colors hover:bg-primary/20"
            >
              QA Workspace
              <ChevronRight className="h-3 w-3" />
            </a>
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="border-b border-border/60 p-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder={`Search ${activeTab === "tasks" ? "tasks..." : "agents..."}`}
              className="w-full rounded-md border border-border/60 bg-muted/30 py-1.5 pl-9 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border/60">
          <button
            onClick={() => setActiveTab("tasks")}
            className={cn(
              "flex-1 py-2.5 text-xs font-semibold transition-colors",
              activeTab === "tasks"
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Task Queue
            <span className="ml-1.5 rounded-full bg-red-100 px-1.5 py-0.5 text-[10px] text-red-600 dark:bg-red-900/30 dark:text-red-400">
              {unassignedTasks.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("agents")}
            className={cn(
              "flex-1 py-2.5 text-xs font-semibold transition-colors",
              activeTab === "agents"
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
            )}
          >
            Agents
            <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-[10px]">
              {agents.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("review")}
            className={cn(
              "flex-1 py-2.5 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5",
              activeTab === "review"
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
            )}
          >
            Review
            {qaTasks.length > 0 && (
               <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm">
                {qaTasks.length}
              </span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "tasks" && (
            <div className="space-y-2 p-3">
              {unassignedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onViewOnMap={(t) => onTaskSelect?.(t)}
                  onAssign={(t) => onAssignTask?.(t)}
                />
              ))}
            </div>
          )}
          {activeTab === "agents" && (
            <div className="py-1">
              {agents.map((agent) => (
                <AgentRow
                  key={agent.id}
                  agent={agent}
                  onClick={() => onAgentSelect(agent)}
                />
              ))}
            </div>
          )}
          {activeTab === "review" && (
            <div className="space-y-2 p-3">
              {qaTasks.length > 0 ? (
                qaTasks.map((task) => (
                  <ReviewTaskCard
                    key={task.id}
                    task={task}
                    onSelect={(t) => onReviewTaskSelect?.(t)}
                  />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold text-foreground">All Clear</p>
                  <p className="text-[10px] text-muted-foreground">Zero pending QA tasks</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Toggle tab */}
      <button
        onClick={onToggle}
        className={cn(
          "absolute top-1/2 z-30 flex h-12 w-5 -translate-y-1/2 items-center justify-center rounded-r-md border border-l-0 border-border/60 bg-card/90 shadow-md backdrop-blur-md transition-all duration-300 hover:bg-accent",
          isOpen ? "left-[380px]" : "left-0"
        )}
        aria-label={isOpen ? "Close dispatch panel" : "Open dispatch panel"}
      >
        {isOpen ? (
          <ChevronLeft className="h-3.5 w-3.5 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        )}
      </button>
    </>
  );
}
