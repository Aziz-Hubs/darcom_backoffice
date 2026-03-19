"use client";

import { useCallback, useState } from "react";
import { Plus, Minus, Locate, Map as MapIcon, PenTool, MapPin, Crosshair, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

type MapMode = "fleet" | "scout";

interface MapToolControlsProps {
  mapRef: React.RefObject<import("maplibre-gl").Map | null>;
  mode: MapMode;
  onModeToggle: () => void;
  isDrawing?: boolean;
  onToggleDrawing?: () => void;
  dropPinMode?: boolean;
  onToggleDropPin?: () => void;
  onLogout?: () => void;
  bottomOffset?: string | number;
}

function ControlBtn({
  onClick,
  label,
  active,
  children,
}: {
  onClick: () => void;
  label: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-card/85 shadow-md backdrop-blur-md transition-all",
        "hover:bg-accent hover:scale-105 active:scale-95",
        active && "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
      )}
    >
      {children}
    </button>
  );
}

export function MapToolControls({
  mapRef,
  mode,
  onModeToggle,
  isDrawing,
  onToggleDrawing,
  dropPinMode,
  onToggleDropPin,
  onLogout,
  bottomOffset = 24,
}: MapToolControlsProps) {
  const [locating, setLocating] = useState(false);

  const zoomIn = useCallback(() => {
    mapRef.current?.zoomTo((mapRef.current?.getZoom() ?? 10) + 1, {
      duration: 300,
    });
  }, [mapRef]);

  const zoomOut = useCallback(() => {
    mapRef.current?.zoomTo((mapRef.current?.getZoom() ?? 10) - 1, {
      duration: 300,
    });
  }, [mapRef]);

  const locate = useCallback(() => {
    setLocating(true);
    navigator.geolocation?.getCurrentPosition(
      (pos) => {
        mapRef.current?.flyTo({
          center: [pos.coords.longitude, pos.coords.latitude],
          zoom: 13,
          duration: 1000,
        });
        setLocating(false);
      },
      () => setLocating(false)
    );
  }, [mapRef]);

  return (
    <div 
      className="absolute right-6 z-20 flex flex-col gap-2 transition-[bottom] duration-300 ease-in-out"
      style={{ bottom: bottomOffset }}
    >
      <ControlBtn onClick={zoomIn} label="Zoom in">
        <Plus className="h-4 w-4" />
      </ControlBtn>
      <ControlBtn onClick={zoomOut} label="Zoom out">
        <Minus className="h-4 w-4" />
      </ControlBtn>
      <ControlBtn onClick={locate} label="Center on my location">
        <Locate className={cn("h-4 w-4", locating && "animate-spin")} />
      </ControlBtn>
      <ControlBtn
        onClick={onToggleDrawing ?? (() => {})}
        label="Draw Scouting Area"
        active={isDrawing}
      >
        <PenTool className="h-4 w-4" />
      </ControlBtn>
      <ControlBtn
        onClick={onToggleDropPin ?? (() => {})}
        label="Drop a pin on the map"
        active={dropPinMode}
      >
        {dropPinMode ? (
          <Crosshair className="h-4 w-4" />
        ) : (
          <MapPin className="h-4 w-4" />
        )}
      </ControlBtn>
      <ControlBtn
        onClick={onModeToggle}
        label={mode === "fleet" ? "Switch to Scout mode" : "Switch to Fleet mode"}
        active={mode === "scout"}
      >
        <MapIcon className="h-4 w-4" />
      </ControlBtn>
      <ControlBtn onClick={onLogout ?? (() => {})} label="Logout">
        <LogOut className="h-4 w-4" />
      </ControlBtn>
    </div>
  );
}
