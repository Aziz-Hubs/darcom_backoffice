"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
    CheckCircle2, 
    XCircle, 
    CornerDownRight, 
    MessageSquare, 
    AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DecisionEngineProps {
  onApprove: () => void;
  onReject: (reason: string, notes: string) => void;
  disabled?: boolean;
}

const REJECTION_REASONS = [
  "Incomplete Evidence / Missing Photos",
  "Poor Photo Quality (Blurry/Dark)",
  "Geofence Mismatch / Wrong Location",
  "Incorrect Form Data / Checklist Error",
  "Incomplete Task Action",
];

export function DecisionEngine({ onApprove, onReject, disabled }: DecisionEngineProps) {
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [selectedReason, setSelectedReason] = useState(REJECTION_REASONS[0]);
  const [notes, setNotes] = useState("");

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
      <div className={cn(
        "relative rounded-2xl bg-card border-t border-x border-border/60 shadow-[0_20px_50px_rgba(0,0,0,0.2)] p-4 overflow-hidden transition-all duration-500",
        showRejectForm ? "h-auto" : "h-20"
      )}>
        {/* Background glow when not in form mode */}
        {!showRejectForm && <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-500 via-primary to-red-500 opacity-20" />}

        {!showRejectForm ? (
          <div className="flex h-full items-center justify-between gap-6 px-4">
            <div className="flex items-center gap-3">
               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted border border-border/40 text-[10px] font-black italic">
                 QA
               </div>
               <div>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Decision Engine</p>
                 <p className="text-[11px] font-medium text-foreground italic flex items-center gap-1.5 opacity-60">
                    <MessageSquare className="h-3 w-3" />
                    Hotkeys enabled: [A] Approve, [R] Reject
                 </p>
               </div>
            </div>

            <div className="flex items-center gap-4">
                <Button 
                    variant="ghost" 
                    size="lg"
                    disabled={disabled}
                    onClick={() => setShowRejectForm(true)}
                    className="h-12 px-6 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all font-bold gap-2"
                >
                    <XCircle className="h-5 w-5" />
                    Request Rework
                </Button>
                <Button 
                    variant="default" 
                    size="lg"
                    disabled={disabled}
                    onClick={onApprove}
                    className="h-12 px-8 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-all font-black shadow-lg shadow-emerald-500/20 gap-2 border-none text-white"
                >
                    <CheckCircle2 className="h-5 w-5" />
                    Final Approval
                </Button>
            </div>
          </div>
        ) : (
          <div className="p-2 space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-900/30">
                        <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-foreground">Specify Rejection Reason</h3>
                        <p className="text-[10px] text-muted-foreground">Agent will receive these notes for rework</p>
                    </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowRejectForm(false)} className="text-[10px] font-bold">
                    Cancel
                </Button>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Type of Error</label>
                    <select 
                        value={selectedReason}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedReason(e.target.value)}
                        className="flex w-full items-center justify-between h-12 rounded-xl bg-muted/30 border border-border/40 font-semibold px-4 outline-none focus:border-primary/40 appearance-none"
                    >
                        {REJECTION_REASONS.map((r) => (
                            <option key={r} value={r} className="bg-card text-foreground">
                                {r}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1 text-red-500">Rework Instructions</label>
                    <textarea 
                        placeholder="Provide specific feedback to the agent..." 
                        value={notes}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)}
                        className="flex w-full min-h-[100px] rounded-xl bg-muted/30 border border-border/40 focus:ring-1 focus:ring-red-500/50 outline-none resize-none p-4 text-sm"
                    />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <Button 
                        variant="default" 
                        size="lg"
                        onClick={() => onReject(selectedReason, notes)}
                        disabled={!notes.trim()}
                        className="h-12 px-8 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black transition-all gap-2 border-none"
                    >
                        <CornerDownRight className="h-5 w-5" />
                        Send for Rework
                    </Button>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
