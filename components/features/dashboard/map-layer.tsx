"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MapRoute,
  MapPopup,
  MapControls,
  useMap,
} from "@/components/ui/map";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchOSRMRoute, interpolateRoute } from "@/app/(dashboard)/osrm-service";
import { cn } from "@/lib/utils";
import {
  MapPin,
  Star,
  Building2,
  Navigation,
  X,
  Bed,
  Bath,
  Square,
  Phone,
  ExternalLink,
  User,
  Package,
  Home,
  GripVertical,
  Search,
} from "lucide-react";
import {
  agents,
  tasks,
  properties,
  agentRoutes,
  getAgentStatusColor,
  getPriorityBadgeClass,
  formatAED,
  type Agent,
  type Task,
  type Property,
  type AlertItem,
} from "@/app/(dashboard)/data";

type MapMode = "fleet" | "scout";



interface DroppedPin {
  id: string;
  lat: number;
  lng: number;
  label: string;
}

interface MapLayerProps {
  mode: MapMode;
  onAgentClick?: (agent: Agent) => void;
  onTaskClick?: (task: Task) => void;
  onPropertyClick?: (property: Property) => void;
  onAssignTask?: (task: Task) => void;
  mapRef?: React.RefObject<import("maplibre-gl").Map | null>;
  selectedAgentId?: string | null;
  selectedTaskId?: string | null;
  selectedReviewTaskId?: string | null;
  droppedPins: DroppedPin[];
  onPinDropped: (pin: DroppedPin) => void;
  onPinRemoved: (id: string) => void;
  dropPinMode: boolean;
  isDrawing?: boolean;
  drawnPolygon?: [number, number][];
  onPolygonUpdate?: (points: [number, number][]) => void;
  onApproveTask?: (task: Task) => void;
  onRejectTask?: (task: Task, reason: string) => void;
}

// ─── Property Rich Popup ──────────────────────────────────────────────────────

function PropertyPopupCard({
  property,
  onClose,
  onViewTasks,
  onAssignInspection,
}: {
  property: Property;
  onClose: () => void;
  onViewTasks: () => void;
  onAssignInspection: () => void;
}) {
  const statusColors: Record<Property["status"], string> = {
    Available: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    Occupied: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    "Under Inspection": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    "Pending QA": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  };

  return (
    <div className="w-72 overflow-hidden rounded-xl border border-border/60 bg-card shadow-2xl">
      {/* Header image area */}
      <div className="relative h-40 w-full overflow-hidden bg-muted">
        <img
          src={property.image}
          alt={property.name}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
        <button
          onClick={onClose}
          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
        >
          <X className="h-3 w-3" />
        </button>
        <div
          className={cn(
            "absolute bottom-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold",
            statusColors[property.status]
          )}
        >
          {property.status}
        </div>
      </div>

      <div className="p-3">
        {/* Title */}
        <div className="mb-1 flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-foreground leading-tight">{property.name}</p>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
              <MapPin className="h-2.5 w-2.5" />
              {property.address}
            </p>
          </div>
          <span className="shrink-0 rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {property.type}
          </span>
        </div>

        {/* Rating */}
        <div className="mb-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${i < Math.floor(property.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
            />
          ))}
          <span className="ml-1 text-[10px] text-muted-foreground">{property.rating}</span>
        </div>

        {/* Specs row */}
        <div className="mb-3 flex items-center gap-3 text-[10px] text-muted-foreground">
          {property.bedrooms !== undefined && (
            <span className="flex items-center gap-1">
              <Bed className="h-3 w-3" />
              {property.bedrooms} BR
            </span>
          )}
          {property.bathrooms !== undefined && (
            <span className="flex items-center gap-1">
              <Bath className="h-3 w-3" />
              {property.bathrooms} BA
            </span>
          )}
          <span className="flex items-center gap-1">
            <Square className="h-3 w-3" />
            {property.area.toLocaleString()} sqft
          </span>
        </div>

        {/* Price */}
        <div className="mb-3 text-lg font-bold text-foreground tabular-nums">
          {formatAED(property.price)}
        </div>

        {/* Tasks */}
        {property.taskIds.length > 0 && (
          <div className="mb-3 rounded-lg bg-muted/60 px-2.5 py-2 text-[10px]">
            <span className="font-semibold text-muted-foreground">
              {property.taskIds.length} active task{property.taskIds.length > 1 ? "s" : ""}:&nbsp;
            </span>
            <span className="text-foreground">{property.taskIds.join(", ")}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 h-7 text-[10px]"
            onClick={onViewTasks}
          >
            <Building2 className="mr-1 h-3 w-3" />
            View Tasks
          </Button>
          <Button
            size="sm"
            className="flex-1 h-7 text-[10px]"
            onClick={onAssignInspection}
          >
            <Navigation className="mr-1 h-3 w-3" />
            Assign Agent
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Task Popup Card ──────────────────────────────────────────────────────────

function TaskPopupCard({
  task,
  onClose,
  onViewAgent,
  onAssign,
}: {
  task: Task;
  onClose: () => void;
  onViewAgent?: () => void;
  onAssign: () => void;
}) {
  const property = properties.find((p) => p.id === task.propertyId);
  const assignedAgent = task.assignedAgentId
    ? agents.find((a) => a.id === task.assignedAgentId)
    : null;

  return (
    <div className="w-64 overflow-hidden rounded-xl border border-border/60 bg-card shadow-2xl">
      <div className="flex items-center justify-between border-b border-border/60 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${getPriorityBadgeClass(task.priority)}`}
          >
            {task.priority}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {task.type}
          </span>
        </div>
        <button onClick={onClose} className="rounded hover:bg-muted p-0.5">
          <X className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>

      <div className="p-3">
        <p className="text-sm font-bold text-foreground">{task.id}</p>
        <p className="mb-2 text-[10px] text-muted-foreground line-clamp-2 mt-0.5">
          {task.address}
        </p>

        {property && (
          <div className="mb-2 flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <Building2 className="h-3 w-3" />
            <span>{property.name}</span>
          </div>
        )}

        <div className="mb-3 flex items-center justify-between rounded-lg bg-muted/60 px-2.5 py-2">
          <div>
            <p className="text-[9px] uppercase tracking-widest text-muted-foreground">SLA</p>
            <p
              className={`text-sm font-bold tabular-nums ${
                task.slaMinutes < 10 ? "text-red-500" : task.slaMinutes < 30 ? "text-amber-500" : "text-foreground"
              }`}
            >
              {task.slaMinutes}m
            </p>
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Status</p>
            <p className="text-[11px] font-semibold text-foreground">{task.status}</p>
          </div>
        </div>

        {assignedAgent ? (
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-border/60 px-2.5 py-2">
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
              style={{ backgroundColor: getAgentStatusColor(assignedAgent.status) }}
            >
              {assignedAgent.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-foreground">{assignedAgent.name}</p>
              <p className="text-[9px] capitalize text-muted-foreground">{assignedAgent.status}</p>
            </div>
            <button
              onClick={onViewAgent}
              className="text-[10px] font-semibold text-primary hover:underline"
            >
              View →
            </button>
          </div>
        ) : null}

        <div className="flex gap-2">
          {!assignedAgent ? (
            <Button size="sm" className="flex-1 h-7 text-[10px]" onClick={onAssign}>
              <User className="mr-1 h-3 w-3" />
              Assign Agent
            </Button>
          ) : (
            <Button size="sm" variant="outline" className="flex-1 h-7 text-[10px]" onClick={onViewAgent}>
              <Navigation className="mr-1 h-3 w-3" />
              Track on Map
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Dropped Pin Popup ────────────────────────────────────────────────────────

function DroppedPinPopup({
  pin,
  onRemove,
  onCreateTask,
  onClose,
}: {
  pin: DroppedPin;
  onRemove: () => void;
  onCreateTask: () => void;
  onClose: () => void;
}) {
  return (
    <div className="w-56 overflow-hidden rounded-xl border border-border/60 bg-card shadow-2xl">
      <div className="flex items-center justify-between border-b border-border/60 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-violet-500" />
          <p className="text-xs font-semibold text-foreground">Custom Pin</p>
        </div>
        <button onClick={onClose} className="rounded hover:bg-muted p-0.5">
          <X className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>
      <div className="p-3">
        <p className="mb-1 text-[10px] font-semibold text-foreground">{pin.label}</p>
        <p className="mb-3 text-[10px] text-muted-foreground font-mono">
          {pin.lat.toFixed(5)}, {pin.lng.toFixed(5)}
        </p>
        <div className="flex flex-col gap-1.5">
          <Button size="sm" className="h-7 w-full text-[10px]" onClick={onCreateTask}>
            <Navigation className="mr-1 h-3 w-3" />
            Create Task Here
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7 w-full text-[10px] text-destructive hover:bg-destructive/10"
            onClick={onRemove}
          >
            <X className="mr-1 h-3 w-3" />
            Remove Pin
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Route Stop Marker (numbered, like mapcn docs) ────────────────────────────

function RouteStopMarker({
  label,
  color,
  isScout,
}: {
  label: string;
  color: string;
  isScout?: boolean;
}) {
  return (
    <div
      className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-md"
      style={{ backgroundColor: color, fontSize: isScout ? "8px" : undefined }}
    >
      {isScout ? "S" : label}
    </div>
  );
}

// ─── MapEventCapture: hooks into native maplibre click event ─────────────────

function MapEventCapture({
  onClick,
}: {
  onClick: (e: { lngLat: { lng: number; lat: number } }) => void;
}) {
  const { map } = useMap();

  useEffect(() => {
    if (!map) return;

    const handleClick = (e: import("maplibre-gl").MapMouseEvent) => {
      onClick({ lngLat: { lng: e.lngLat.lng, lat: e.lngLat.lat } });
    };

    map.on("click", handleClick);
    return () => {
      map.off("click", handleClick);
    };
  }, [map, onClick]);

  return null;
}

// ─── Main MapLayer Component ──────────────────────────────────────────────────

export function MapLayer({
  mode,
  onAgentClick,
  onTaskClick,
  onPropertyClick,
  onAssignTask,
  mapRef,
  selectedAgentId,
  selectedTaskId,
  selectedReviewTaskId,
  droppedPins,
  onPinDropped,
  onPinRemoved,
  dropPinMode,
  isDrawing,
  drawnPolygon = [],
  onPolygonUpdate,
  onApproveTask,
  onRejectTask,
}: MapLayerProps) {
  const [openPropertyId, setOpenPropertyId] = useState<string | null>(null);
  const [openTaskId, setOpenTaskId] = useState<string | null>(null);
  const [openPinId, setOpenPinId] = useState<string | null>(null);
  const [pinCounter, setPinCounter] = useState(1);

  // OSRM & Movement State
  const [streetRoutes, setStreetRoutes] = useState<Record<string, [number, number][]>>({});
  const [agentPositions, setAgentPositions] = useState<Record<string, [number, number]>>({});

  const handleDropPin = useCallback(
    (lng: number, lat: number) => {
      if (!dropPinMode) return;
      const newPin: DroppedPin = {
        id: `pin-${Date.now()}`,
        lat,
        lng,
        label: `Custom Point ${pinCounter}`,
      };
      setPinCounter((c) => c + 1);
      onPinDropped(newPin);
      setOpenPinId(newPin.id);
    },
    [dropPinMode, pinCounter, onPinDropped]
  );

  // Auto-open task popup when selectedTaskId changes
  useEffect(() => {
    if (selectedTaskId) {
      setOpenTaskId(selectedTaskId);
    }
  }, [selectedTaskId]);

  // Close property popups when task changes
  useEffect(() => {
    if (openTaskId) setOpenPropertyId(null);
  }, [openTaskId]);

  const selectedAgentRoute = selectedAgentId
    ? agentRoutes.find((r) => r.agentId === selectedAgentId)
    : null;

  // Also show route for selected task's assigned agent
  const selectedTaskRoute =
    !selectedAgentId && selectedTaskId
      ? (() => {
          const t = tasks.find((t) => t.id === selectedTaskId);
          return t?.assignedAgentId
            ? agentRoutes.find((r) => r.agentId === t.assignedAgentId)
            : null;
        })()
      : null;

  const activeRoute = selectedAgentRoute ?? selectedTaskRoute;

  // ─── OSRM Route Fetching ───────────────────────────────────────────────────
  useEffect(() => {
    if (!activeRoute) return;

    const fetchAllSegments = async () => {
      const newStreetRoutes: Record<string, [number, number][]> = { ...streetRoutes };
      let changed = false;

      for (let i = 0; i < activeRoute.segments.length; i++) {
        const seg = activeRoute.segments[i];
        const routeKey = `${activeRoute.agentId}-seg-${i}`;

        // Only fetch if not already in state
        if (!newStreetRoutes[routeKey]) {
          const start = seg.coordinates[0];
          const end = seg.coordinates[seg.coordinates.length - 1];

          // Fetch from OSRM
          const osrmResult = await fetchOSRMRoute(start, end);
          if (osrmResult) {
            newStreetRoutes[routeKey] = osrmResult.coordinates;
            changed = true;
          }
        }
      }

      if (changed) {
        setStreetRoutes(newStreetRoutes);
      }
    };

    fetchAllSegments();
  }, [activeRoute]);

  const handleMapClick = useCallback(
    (e: { lngLat: { lng: number; lat: number } }) => {
      if (isDrawing) {
        onPolygonUpdate?.([...drawnPolygon, [e.lngLat.lng, e.lngLat.lat]]);
        return;
      }
      if (dropPinMode) {
        handleDropPin(e.lngLat.lng, e.lngLat.lat);
      }
    },
    [isDrawing, drawnPolygon, onPolygonUpdate, dropPinMode, handleDropPin]
  );

  return (
    <div className="absolute inset-0">
      <Map
        ref={mapRef}
        center={[55.2708, 25.2048]}
        zoom={11}
        theme={mode === "scout" ? "dark" : "light"}
        scrollZoom={true}
        className={cn("absolute inset-0", dropPinMode && "cursor-crosshair")}
      >
        {/* ── Layer Interactions ── */}
        <MapEventCapture onClick={handleMapClick} />
        
        {/* Transparent & No Padding Popups already implemented above for Property & Task */}

        {/* Adjust Map Controls positioning to be above the bottom drawer */}
        <MapControls
          position={mode === "scout" ? "top-right" : "bottom-right"}
          showZoom={false}
          showCompass={false}
          showLocate={false}
          showFullscreen={false}
          className={cn(
            "transition-all duration-500 ease-in-out",
            !isDrawing && "bottom-72 right-4" // Move up to stay above drawer (h-64 is ~256px)
          )}
        />

        {/* Active Agent Route ... */}
        {activeRoute &&
          activeRoute.segments.map((seg, i) => {
            const routeKey = `${activeRoute.agentId}-seg-${i}`;
            const coords = streetRoutes[routeKey] || seg.coordinates;
            
            return (
              <MapRoute
                key={routeKey}
                id={`route-${activeRoute.agentId}-${i}`}
                coordinates={coords}
                color={
                  seg.type === "completed"
                    ? "#94a3b8"
                    : seg.type === "scouting"
                      ? "#22c55e"
                      : "#3b82f6"
                }
                width={seg.type === "completed" ? 2.5 : 3.5}
                opacity={seg.type === "completed" ? 0.5 : 0.85}
                dashArray={seg.type === "scouting" ? [4, 3] : undefined}
              />
            );
          })}

        {/* ── Route Stop Markers ── */}
        {activeRoute &&
          activeRoute.segments.map((seg, i) => {
            if (!seg.stopLabel) return null;
            const routeKey = `${activeRoute.agentId}-seg-${i}`;
            const coords = streetRoutes[routeKey] || seg.coordinates;
            const endpoint = coords[coords.length - 1];
            return (
              <MapMarker key={`stop-${i}`} longitude={endpoint[0]} latitude={endpoint[1]}>
                <MarkerContent>
                  <RouteStopMarker
                    label={seg.stopLabel}
                    color={seg.type === "scouting" ? "#22c55e" : "#3b82f6"}
                    isScout={seg.type === "scouting"}
                  />
                </MarkerContent>
              </MapMarker>
            );
          })}

        {/* ── Property Markers ── */}
        {properties.map((prop) => (
          <MapMarker
            key={prop.id}
            longitude={prop.lng}
            latitude={prop.lat}
            onClick={() => {
              setOpenPropertyId(
                openPropertyId === prop.id ? null : prop.id
              );
              setOpenTaskId(null);
              onPropertyClick?.(prop);
            }}
          >
            <MarkerContent>
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg border-2 shadow-lg transition-all hover:scale-110 cursor-pointer text-white pointer-events-auto",
                  prop.status === "Under Inspection"
                    ? "border-amber-400 bg-amber-500"
                    : prop.status === "Pending QA"
                      ? "border-blue-400 bg-blue-500"
                      : "border-pink-400 bg-pink-500"
                )}
              >
                <Home className="h-4 w-4" />
              </div>
            </MarkerContent>
          </MapMarker>
        ))}

        {/* Property Rich Popup */}
        {openPropertyId && (() => {
          const prop = properties.find((p) => p.id === openPropertyId);
          if (!prop) return null;
          return (
            <MapPopup
              key={openPropertyId}
              longitude={prop.lng}
              latitude={prop.lat}
              offset={20}
              onClose={() => setOpenPropertyId(null)}
              transparent
              noPadding
            >
              <PropertyPopupCard
                property={prop}
                onClose={() => setOpenPropertyId(null)}
                onViewTasks={() => {
                  setOpenPropertyId(null);
                  const relatedTask = tasks.find((t) => t.propertyId === prop.id);
                  if (relatedTask) onTaskClick?.(relatedTask);
                }}
                onAssignInspection={() => {
                  setOpenPropertyId(null);
                  const relatedTask = tasks.find((t) => t.propertyId === prop.id);
                  if (relatedTask) onAssignTask?.(relatedTask);
                }}
              />
            </MapPopup>
          );
        })()}

        {/* ── Dropped / Draggable Pins ── */}
        {droppedPins.map((pin) => (
          <MapMarker
            key={pin.id}
            longitude={pin.lng}
            latitude={pin.lat}
            draggable
            onDragEnd={({ lng, lat }) => {
              onPinRemoved(pin.id);
              onPinDropped({ ...pin, lat, lng });
              setOpenPinId(pin.id);
            }}
            onClick={() => setOpenPinId(openPinId === pin.id ? null : pin.id)}
          >
            <MarkerContent>
              <div className="flex flex-col items-center cursor-grab active:cursor-grabbing pointer-events-auto">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-violet-500 shadow-lg hover:scale-110 transition-transform pointer-events-auto">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div className="h-2 w-0.5 bg-violet-500" />
              </div>
            </MarkerContent>
          </MapMarker>
        ))}

        {/* Dropped Pin Popup */}
        {openPinId && (() => {
          const pin = droppedPins.find((p) => p.id === openPinId);
          if (!pin) return null;
          return (
            <MapPopup
              key={openPinId}
              longitude={pin.lng}
              latitude={pin.lat}
              offset={20}
              onClose={() => setOpenPinId(null)}
              transparent
              noPadding
            >
              <DroppedPinPopup
                pin={pin}
                onRemove={() => {
                  onPinRemoved(pin.id);
                  setOpenPinId(null);
                }}
                onCreateTask={() => {
                  // Simulate creating a task at this location
                  setOpenPinId(null);
                  onPinRemoved(pin.id);
                }}
                onClose={() => setOpenPinId(null)}
              />
            </MapPopup>
          );
        })()}

        {/* Scouting Polygon */}
      {drawnPolygon.length > 0 && (
        <>
          <MapRoute
            coordinates={[...drawnPolygon, drawnPolygon[0]]}
            color="#8b5cf6"
            width={3}
            opacity={0.8}
          />
          {drawnPolygon.map((pt, i) => (
            <MapMarker key={`poly-pt-${i}`} longitude={pt[0]} latitude={pt[1]}>
              <div className="h-2 w-2 rounded-full bg-violet-500 border border-white" />
            </MapMarker>
          ))}
        </>
      )}

      {/* Agent Street Routes */}
      {Object.entries(streetRoutes).map(([agentId, coords]) => (
        <MapRoute
          key={`street-${agentId}`}
          coordinates={coords}
          color="#3b82f6"
          width={4}
          opacity={0.6}
        />
      ))}

      {/* Legacy/Default Routes (Optional: keep or replace) */}
      {agentRoutes.map((route, i) => (
        <MapRoute
          key={`legacy-route-${i}`}
          coordinates={route.segments.flatMap(seg => seg.coordinates)}
          color="#94a3b8"
          width={2}
          opacity={0.4}
          dashArray={[2, 2]}
        />
      ))}

        {/* ── Agent Markers ── */}
        {agents.map((agent) => {
          const isSelected = selectedAgentId === agent.id;
          const currentPos = agentPositions[agent.id] || [agent.lng, agent.lat];

          return (
            <MapMarker
              key={agent.id}
              longitude={currentPos[0]}
              latitude={currentPos[1]}
              onClick={() => onAgentClick?.(agent)}
            >
              <MarkerContent>
                <div className="relative flex flex-col items-center gap-1">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-[3px] text-[10px] font-bold text-white shadow-lg transition-all hover:scale-110 cursor-pointer pointer-events-auto ${
                      isSelected ? "scale-110" : ""
                    }`}
                    style={{
                      backgroundColor: getAgentStatusColor(agent.status),
                      borderColor: isSelected ? "#fff" : "rgba(255,255,255,0.8)",
                      boxShadow: isSelected
                        ? `0 0 0 3px ${getAgentStatusColor(agent.status)}60, 0 4px 12px rgba(0,0,0,0.3)`
                        : undefined,
                    }}
                  >
                    {agent.avatar}
                  </div>
                  {agent.status === "active" && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                    </span>
                  )}
                  {agent.status === "driving" && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-amber-400" />
                    </span>
                  )}
                </div>
              </MarkerContent>
            </MapMarker>
          );
        })}

        {/* ── Task Markers ── */}
        {tasks
          .filter((t) => t.status !== "Completed")
          .map((task) => (
            <MapMarker
              key={task.id}
              longitude={task.lng}
              latitude={task.lat}
              onClick={() => {
                setOpenTaskId(openTaskId === task.id ? null : task.id);
                setOpenPropertyId(null);
                onTaskClick?.(task);
              }}
            >
              <MarkerContent>
                <div className="flex flex-col items-center cursor-pointer group pointer-events-auto">
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-md border-2 border-white transition-all group-hover:scale-110 pointer-events-auto ${
                      selectedTaskId === task.id ? "scale-110 ring-2 ring-white ring-offset-1" : ""
                    }`}
                    style={{
                      backgroundColor:
                        task.priority === "high"
                          ? "#ef4444"
                          : task.priority === "medium"
                            ? "#f59e0b"
                            : "#94a3b8",
                    }}
                  >
                    {task.type[0]}
                  </div>
                  <div
                    className="h-2 w-0.5"
                    style={{
                      backgroundColor:
                        task.priority === "high"
                          ? "#ef4444"
                          : task.priority === "medium"
                            ? "#f59e0b"
                            : "#94a3b8",
                    }}
                  />
                </div>
              </MarkerContent>
            </MapMarker>
          ))}

        {/* ── QA Spatial Verification ── */}
        {selectedReviewTaskId && (() => {
          const task = tasks.find((t) => t.id === selectedReviewTaskId);
          if (!task || !task.qaPayload) return null;
          
          return (
            <>
              {/* Submission Ping Marker */}
              <MapMarker
                key={`ping-${task.id}`}
                longitude={task.lng}
                latitude={task.lat}
              >
                <MarkerContent>
                  <div className="flex flex-col items-center pointer-events-none">
                    <div className="h-4 w-4 rounded-full bg-emerald-500 border-2 border-white shadow-lg animate-bounce" />
                    <div className="mt-1 rounded-md bg-emerald-500/90 px-1.5 py-0.5 text-[8px] font-black text-white shadow-xl backdrop-blur-sm">
                      PING
                    </div>
                  </div>
                </MarkerContent>
              </MapMarker>

              {/* Geofence boundary (pulsing circle) */}
              <MapMarker
                key={`geofence-${task.id}`}
                longitude={task.lng}
                latitude={task.lat}
              >
                <MarkerContent>
                  <div className="h-32 w-32 rounded-full border-2 border-emerald-500/30 bg-emerald-500/5 transition-all animate-pulse flex items-center justify-center pointer-events-none">
                     <div className="h-16 w-16 rounded-full border border-emerald-500/20 bg-emerald-500/5 animate-ping" />
                  </div>
                </MarkerContent>
              </MapMarker>
            </>
          );
        })()}

        {/* Task Rich Popup */}
        {openTaskId && (() => {
          const task = tasks.find((t) => t.id === openTaskId);
          if (!task) return null;
          return (
            <MapPopup
              key={openTaskId}
              longitude={task.lng}
              latitude={task.lat}
              offset={24}
              onClose={() => setOpenTaskId(null)}
              transparent
              noPadding
            >
              <TaskPopupCard
                task={task}
                onClose={() => setOpenTaskId(null)}
                onViewAgent={() => {
                  if (task.assignedAgentId) {
                    const agent = agents.find((a) => a.id === task.assignedAgentId);
                    if (agent) onAgentClick?.(agent);
                  }
                  setOpenTaskId(null);
                }}
                onAssign={() => {
                  onAssignTask?.(task);
                  setOpenTaskId(null);
                }}
              />
            </MapPopup>
          );
        })()}

        {/* ── Dropped / Draggable Pins ── */}
        {droppedPins.map((pin) => (
          <MapMarker
            key={pin.id}
            longitude={pin.lng}
            latitude={pin.lat}
            draggable
            onDragEnd={({ lng, lat }) => {
              onPinRemoved(pin.id);
              onPinDropped({ ...pin, lat, lng });
              setOpenPinId(pin.id);
            }}
            onClick={() => setOpenPinId(openPinId === pin.id ? null : pin.id)}
          >
            <MarkerContent>
              <div className="flex flex-col items-center cursor-grab active:cursor-grabbing pointer-events-auto">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-violet-500 shadow-lg hover:scale-110 transition-transform pointer-events-auto">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div className="h-2 w-0.5 bg-violet-500" />
              </div>
            </MarkerContent>
          </MapMarker>
        ))}

        {/* Dropped Pin Popup */}
        {openPinId && (() => {
          const pin = droppedPins.find((p) => p.id === openPinId);
          if (!pin) return null;
          return (
            <MapPopup
              key={openPinId}
              longitude={pin.lng}
              latitude={pin.lat}
              offset={20}
              onClose={() => setOpenPinId(null)}
              transparent
              noPadding
            >
              <DroppedPinPopup
                pin={pin}
                onRemove={() => {
                  onPinRemoved(pin.id);
                  setOpenPinId(null);
                }}
                onCreateTask={() => {
                  // Simulate creating a task at this location
                  setOpenPinId(null);
                  onPinRemoved(pin.id);
                }}
                onClose={() => setOpenPinId(null)}
              />
            </MapPopup>
          );
        })()}
      </Map>

      {/* Drop pin mode indicator (Non-blocking) */}
      {dropPinMode && (
        <div className="pointer-events-none absolute bottom-40 left-1/2 -translate-x-1/2 rounded-full border border-border/60 bg-card/90 px-4 py-2 shadow-lg backdrop-blur-sm z-50 animate-in fade-in slide-in-from-bottom-2">
          <p className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <MapPin className="h-3.5 w-3.5 text-violet-500" />
            Click anywhere on the map to drop a pin
          </p>
        </div>
      )}
    </div>
  );
}
