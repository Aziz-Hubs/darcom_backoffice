"use client";

import { type Agent } from "@/app/(dashboard)/data";

interface LowBatteryModalProps {
  agent: Agent;
  onForceStart: () => void;
  onPingAgent: () => void;
}

export function LowBatteryModal({
  agent,
  onForceStart,
  onPingAgent,
}: LowBatteryModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 flex flex-col gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl"
        style={{ width: 400 }}
      >
        {/* Header */}
        <div className="border-b border-border/60 bg-amber-50 px-6 py-4 dark:bg-amber-950/30">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🪫</span>
            <div>
              <p className="font-bold text-foreground">Low Battery Warning</p>
              <p className="text-xs text-muted-foreground">
                Hardware gate triggered
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pb-2">
          <p className="mb-3 text-sm text-foreground">
            <span className="font-semibold">{agent.name}</span> has only{" "}
            <span className="font-bold text-amber-600">{agent.battery}%</span>{" "}
            battery remaining. Starting an inspection with this battery level
            risks data loss and incomplete submission.
          </p>

          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-800/40 dark:bg-amber-950/20">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Recommended: Ask agent to charge before proceeding.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 border-t border-border/60 px-6 py-4">
          <button
            onClick={onPingAgent}
            className="flex-1 rounded-xl border border-border py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Ping Agent to Plug In
          </button>
          <button
            onClick={onForceStart}
            className="flex-1 rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-white transition-colors hover:bg-amber-600"
          >
            Acknowledge & Force Start
          </button>
        </div>
      </div>
    </div>
  );
}
