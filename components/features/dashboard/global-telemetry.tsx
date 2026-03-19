"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { telemetry } from "@/app/(dashboard)/data";

interface MetricProps {
  label: string;
  value: string;
  sub?: string;
  pulse?: boolean;
  color?: string;
}

function Metric({ label, value, sub, pulse, color }: MetricProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "text-2xl font-bold leading-none tabular-nums",
            color,
            pulse && "animate-pulse"
          )}
        >
          {value}
        </span>
        {sub && (
          <span className="text-[10px] text-muted-foreground">{sub}</span>
        )}
      </div>
    </div>
  );
}

export function GlobalTelemetry() {
  const hasUnassigned = telemetry.unassignedTasks > 0;

  return (
    <Card className="border-border/60 bg-card/85 shadow-xl backdrop-blur-md">
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          <Metric
            label="Active Fleet"
            value={`${telemetry.activeFleet}`}
            sub={`/ ${telemetry.totalFleet}`}
            color="text-foreground"
          />
          <Metric
            label="Unassigned"
            value={`${telemetry.unassignedTasks}`}
            sub={`${telemetry.highPriorityUnassigned} high`}
            pulse={hasUnassigned}
            color={hasUnassigned ? "text-red-500" : "text-foreground"}
          />
          <Metric
            label="Conflicts"
            value={`${telemetry.conflicts}`}
            sub="delays"
            color={telemetry.conflicts > 0 ? "text-amber-500" : "text-foreground"}
          />
          <Metric
            label="SLA Health"
            value={`${telemetry.slaHealth}%`}
            sub="on-time"
            color={
              telemetry.slaHealth >= 90
                ? "text-emerald-500"
                : telemetry.slaHealth >= 75
                  ? "text-amber-500"
                  : "text-red-500"
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
