"use client";

import { useState, useEffect, useCallback } from "react";
import { tasks as allTasks, type Task } from "@/app/(dashboard)/data";
import { QAQueue } from "./components/qa-queue";
import { QADetailPanel } from "./components/qa-detail-panel";
import { DecisionEngine } from "./components/decision-engine";
import { Loader2, CheckCircle2, XCircle, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Local Toast System (from dashboard) ──────────────────────────────────────

interface ToastItem {
  id: string;
  type: "success" | "info" | "error";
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
    <div className="absolute bottom-24 right-6 z-[200] flex flex-col-reverse gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-2.5 shadow-xl backdrop-blur-md text-sm font-medium animate-in slide-in-from-right-4 transition-all",
            t.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-100"
              : t.type === "error"
                ? "border-red-500/40 bg-red-500/20 text-red-100"
                : "border-primary/40 bg-primary/20 text-foreground"
          )}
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

export default function QAWorkspacePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState<"approve" | "reject" | null>(null);

  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((message: string, type: ToastItem["type"] = "info") => {
    const id = `t-${Math.random().toString(36).substr(2, 9)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Filter tasks awaiting QA
  useEffect(() => {
    const qaTasks = allTasks.filter((t) => t.status === "QA");
    setTasks(qaTasks);
    if (qaTasks.length > 0 && !selectedTaskId) {
      setSelectedTaskId(qaTasks[0].id);
    }
  }, []);

  const selectedTask = tasks.find((t) => t.id === selectedTaskId);

  const handleApprove = useCallback(() => {
    if (!selectedTaskId) return;
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setShowSuccess("approve");
      pushToast(`Task ${selectedTaskId} approved and finalized.`, "success");
      
      setTimeout(() => {
        const remaining = tasks.filter((t) => t.id !== selectedTaskId);
        setTasks(remaining);
        setSelectedTaskId(remaining.length > 0 ? remaining[0].id : null);
        setShowSuccess(null);
        setIsProcessing(false);
      }, 1500);
    }, 800);
  }, [selectedTaskId, tasks, pushToast]);

  const handleReject = useCallback((reason: string, notes: string) => {
    if (!selectedTaskId) return;
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setShowSuccess("reject");
      pushToast(`Task ${selectedTaskId} sent back for rework.`, "error");
      
      setTimeout(() => {
        const remaining = tasks.filter((t) => t.id !== selectedTaskId);
        setTasks(remaining);
        setSelectedTaskId(remaining.length > 0 ? remaining[0].id : null);
        setShowSuccess(null);
        setIsProcessing(false);
      }, 1500);
    }, 800);
  }, [selectedTaskId, tasks, pushToast]);

  // Hotkey support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "TEXTAREA" || document.activeElement?.tagName === "INPUT") return;
      
      if (e.key.toLowerCase() === "a") {
        handleApprove();
      } else if (e.key.toLowerCase() === "r") {
        const rejectBtn = document.querySelector('button[className*="text-red-500"]') as HTMLButtonElement;
        rejectBtn?.click();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleApprove]);

  if (tasks.length === 0 && !isProcessing) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-8">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        <h2 className="text-2xl font-black text-foreground mb-2 tracking-tight">Zero Pending Tasks</h2>
        <p className="max-w-xs text-center text-sm font-medium text-muted-foreground leading-relaxed">
          The QA queue is completely empty. All field submissions have been processed.
        </p>
        <button 
          onClick={() => window.location.href = "/"}
          className="mt-8 rounded-xl bg-muted px-6 py-2.5 text-xs font-bold hover:bg-muted/80 transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background selection:bg-primary/20">
      {/* Left Pane: Queue */}
      <aside className="w-[380px] shrink-0">
        <QAQueue 
          tasks={tasks} 
          selectedTaskId={selectedTaskId} 
          onSelectTask={setSelectedTaskId} 
        />
      </aside>

      {/* Right Pane: workspace */}
      <main className="relative flex-1 bg-muted/20">
        {selectedTask ? (
          <div className="h-full">
            <QADetailPanel task={selectedTask} />
            
            {!showSuccess && (
              <DecisionEngine 
                onApprove={handleApprove} 
                onReject={handleReject}
                disabled={isProcessing}
              />
            )}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground opacity-20" />
          </div>
        )}

        {/* Processing Overlay */}
        {showSuccess && (
          <div
            className={cn(
              "absolute inset-0 z-[100] flex flex-col items-center justify-center backdrop-blur-xl animate-in fade-in duration-300",
              showSuccess === "approve" ? "bg-emerald-500/10" : "bg-red-500/10"
            )}
          >
            <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-card border border-border/60 shadow-2xl animate-in zoom-in-95 duration-300">
              {showSuccess === "approve" ? (
                <CheckCircle2 className="h-16 w-16 text-emerald-500" />
              ) : (
                <XCircle className="h-16 w-16 text-red-500" />
              )}
            </div>
            <h2 className={cn(
              "mt-8 text-2xl font-black tracking-tight",
              showSuccess === "approve" ? "text-emerald-500" : "text-red-500"
            )}>
              {showSuccess === "approve" ? "Approved & Finalized" : "Rework Request Sent"}
            </h2>
            <p className="mt-2 text-sm font-bold text-foreground">Moving to next item in queue...</p>
          </div>
        )}

        {/* Toast System */}
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </main>
    </div>
  );
}
