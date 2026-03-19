"use client";

import { cn } from "@/lib/utils";
import { type Task, getPriorityBadgeClass } from "@/app/(dashboard)/data";
import { AlertCircle, Clock, ChevronRight } from "lucide-react";

interface QAQueueProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
}

export function QAQueue({ tasks, selectedTaskId, onSelectTask }: QAQueueProps) {
  return (
    <div className="flex h-full flex-col border-r border-border/60 bg-card/50 backdrop-blur-md">
      <div className="flex shrink-0 items-center justify-between border-b border-border/60 px-5 py-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">Pending QA</h2>
          <p className="text-[10px] text-muted-foreground">
            {tasks.length} tasks awaiting review
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
          <Clock className="h-3 w-3" />
          {tasks.filter(t => t.slaMinutes < 0).length} Warnings
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => onSelectTask(task.id)}
            className={cn(
              "group relative w-full rounded-xl border p-4 text-left transition-all",
              selectedTaskId === task.id
                ? "border-primary/40 bg-primary/10 shadow-lg ring-1 ring-primary/20"
                : "border-border/60 bg-card hover:bg-accent/40"
            )}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className={cn(
                "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase",
                getPriorityBadgeClass(task.priority)
              )}>
                {task.priority}
              </span>
              {task.slaMinutes < 0 && (
                <span className="flex items-center gap-1 text-[9px] font-bold text-red-500">
                  <AlertCircle className="h-3 w-3" />
                  SLA BREACH
                </span>
              )}
            </div>
            
            <p className="text-sm font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
              {task.id}
            </p>
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              {task.type}
            </p>
            <p className="text-[10px] text-muted-foreground line-clamp-1">
              {task.address}
            </p>

            <div className="mt-3 flex items-center justify-between border-t border-border/40 pt-3">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                  {task.assignedAgentId?.toUpperCase()}
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">
                  Agent {task.assignedAgentId}
                </span>
              </div>
              <ChevronRight className={cn(
                "h-4 w-4 text-muted-foreground transition-transform",
                selectedTaskId === task.id ? "translate-x-1 text-primary" : "group-hover:translate-x-1"
              )} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
