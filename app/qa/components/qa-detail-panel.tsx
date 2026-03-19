"use client";

import { type Task, properties, agents } from "@/app/(dashboard)/data";
import { Map, MapMarker, MarkerContent } from "@/components/ui/map";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckCircle2, XCircle, MapPin, Clock, Camera, User, FileCheck, ExternalLink, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface QADetailPanelProps {
  task: Task;
}

export function QADetailPanel({ task }: QADetailPanelProps) {
  const property = properties.find((p) => p.id === task.propertyId);
  const agent = agents.find((a) => a.id === task.assignedAgentId);
  const payload = task.qaPayload;

  if (!payload) return null;

  return (
    <div className="h-full overflow-y-auto custom-scrollbar bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border/60 bg-background/80 px-8 py-6 backdrop-blur-md">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-black text-foreground">{task.id}</h1>
              <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                {task.type}
              </Badge>
            </div>
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {task.address}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
              Time on Site
            </p>
            <p className="text-xl font-black text-foreground tabular-nums">
              {payload.timeOnSite}
              <span className="ml-1.5 text-[10px] font-bold text-emerald-500">
                (Expected {payload.expectedTime})
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8 space-y-10 pb-32">
        {/* Section A: Telemetry & Location Verification */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Telemetry & Location Verification</h2>
            <div className="ml-auto flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              GEOFENCE MATCH
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 relative h-80 rounded-2xl border border-border/60 overflow-hidden shadow-inner">
              <Map
                center={[task.lng, task.lat]}
                zoom={16}
                interactive={false}
                className="h-full w-full"
              >
                {/* Geofence radius circle - simulated with simple marker or custom layer if map supports */}
                <MapMarker longitude={task.lng} latitude={task.lat}>
                   <MarkerContent>
                      <div className="flex flex-col items-center">
                        <div className="h-40 w-40 rounded-full bg-primary/10 border-2 border-primary/20 animate-pulse flex items-center justify-center">
                           <div className="h-4 w-4 rounded-full bg-primary border-2 border-white shadow-lg" />
                        </div>
                      </div>
                   </MarkerContent>
                </MapMarker>
              </Map>
              <div className="absolute bottom-4 left-4 rounded-lg bg-card/90 px-3 py-2 text-[10px] font-medium border border-border/60 shadow-xl backdrop-blur-md">
                Submission ping from: <span className="font-mono text-primary">{task.lat.toFixed(5)}, {task.lng.toFixed(5)}</span>
                <br />
                Accuracy: <span className="font-bold text-emerald-500">within 10 meters</span>
              </div>
            </div>
            
            <div className="space-y-4">
                <Card className="p-5 border-border/40 bg-muted/20">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">
                      Agent at Submission
                    </p>
                    {agent && (
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                                {agent.avatar}
                            </div>
                            <div>
                                <p className="font-bold text-foreground">{agent.name}</p>
                                <p className="text-[10px] text-muted-foreground">ID: {agent.id} · {agent.vehicle}</p>
                            </div>
                        </div>
                    )}
                </Card>
                <div className="rounded-xl border border-border/40 p-5 bg-card">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                      Submission Details
                    </p>
                    <div className="space-y-3">
                        <div className="flex justify-between text-[11px]">
                            <span className="text-muted-foreground">Logged on Mobile</span>
                            <span className="font-bold">v3.4.2 (iOS)</span>
                        </div>
                        <div className="flex justify-between text-[11px]">
                            <span className="text-muted-foreground">Battery Level</span>
                            <span className="font-bold text-emerald-500">{agent?.battery}%</span>
                        </div>
                        <div className="flex justify-between text-[11px]">
                            <span className="text-muted-foreground">Signal Strength</span>
                            <span className="font-bold text-primary">Strong 5G</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </section>

        {/* Section B: Submitted Payload & Media */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Camera className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Submitted Payload & Media</h2>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">
                  Task Checklist
                </p>
                <div className="space-y-2">
                    {payload.checklist.map((item, i) => (
                        <div key={i} className={cn(
                            "flex items-start gap-4 p-4 rounded-xl border transition-all",
                            item.checked ? "border-emerald-500/20 bg-emerald-500/5" : "border-red-500/20 bg-red-500/5"
                        )}>
                            <div className={cn(
                                "h-5 w-5 rounded-md flex items-center justify-center mt-0.5",
                                item.checked ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                            )}>
                                {item.checked ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-foreground">{item.label}</p>
                                {item.note && (
                                    <p className="text-[11px] text-muted-foreground mt-1 italic">
                                        Note: "{item.note}"
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">
                  Evidence Gallery
                </p>
                <div className="grid grid-cols-2 gap-4">
                    {payload.photos.map((photo, i) => (
                        <div key={i} className="group relative aspect-square rounded-2xl border border-border/60 overflow-hidden bg-muted">
                            <img src={photo.url} alt={photo.label} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <ZoomIn className="h-8 w-8 text-white" />
                            </div>
                            <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1.5 rounded-lg border border-white/20">
                                <p className="text-[10px] font-bold text-white truncate">{photo.label}</p>
                                <p className="text-[8px] text-white/70 font-mono tracking-tighter">TIMESTAMP: {photo.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </section>

        {/* Section C: Client / Third-Party Signatures */}
        {payload.requiresSignature && (
            <section className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileCheck className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-foreground">Signatures & Handover</h2>
                </div>
                
                <Card className="max-w-md p-6 border-border/40 bg-card text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6">
                        Client Acknowledgment
                    </p>
                    <div className="relative inline-block mx-auto mb-4 border-b-2 border-primary/20 pb-2 px-10">
                        <img src={payload.signatureUrl} alt="Client Signature" className="h-24 object-contain brightness-0 dark:invert" />
                        <div className="absolute bottom-0 inset-x-0 h-px bg-primary/40" />
                    </div>
                    <p className="text-[11px] font-semibold text-foreground">John Hancock</p>
                    <p className="text-[10px] text-muted-foreground">Property Keys Handed Over · {task.createdAt}</p>
                </Card>
            </section>
        )}
      </div>
    </div>
  );
}
