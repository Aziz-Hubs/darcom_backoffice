# Dashboard UI/UX Design System: "The Layered Canvas"

This document details the core UI/UX design philosophy and implementation patterns established in the Darcom Agent Manager Dashboard. As our primary reference for the design system, it defines how spatial data interacts with command modules through a map-first spatial paradigm.

## 1. Core Philosophy: Situational Awareness
The dashboard is designed to maximize geographic situational awareness while managing cognitive load. We transition from traditional multi-page layouts to a **Map-First Spatial UI** where the map is the "Ultimate Context."

- **Infinite Backdrop**: The map (100vw x 100vh) is never hidden; it acts as the permanent backdrop for all work.
- **Progressive Disclosure**: The UI defaults to macro-metrics. Micro-data is only revealed through intentional user interaction (hover, click, drag), preventing information overload.
- **F-Pattern Adaptation**: 
    - **Top-Left**: Critical global metrics for immediate scanning.
    - **Left Edge**: High-frequency task queues.
    - **Top-Center**: Dynamic operational streams (alerts).
    - **Center**: Kept clear for primary map interaction and situational focus.

---

## 2. Spatial Architecture: "The Layered Canvas"
The UI treats the viewport as a dynamic 3D stack rather than a flat page. To prevent clashing, the layout follows a strict Z-Index hierarchy.

### Layer 0: The Interactive Basemap (Z-0)
- **Function**: The spatial source of truth.
- **Visuals**: Light/Neutral grayscale theme for fleet operations; High-contrast Dark mode for scouting ("Fog of War").
- **Interaction**: Dictates context for all upper layers. Transitions between modes must use smooth crossfades (300ms) to prevent jarring flashes.

### Layer 1: Utilities & HUD Widgets (Z-10 to Z-20)
- **Map Controls (Z-10)**: Anchored Bottom-Right. Includes zoom, layer toggles, and compass.
- **Floating HUD (Z-20)**: Anchored with consistent 24px margins. Includes `GlobalTelemetry` and the `OpsTicker` marquee.
- **Logic**: These are "at-a-glance" indicators that persist over most views.

### Layer 2: Floating Panels & Slide-Out Drawers (Z-30)
Primary functional modules are implemented as "Floating Panels" rather than static sidebars to preserve the sense of the map underneath.

- **Left Dispatch Drawer**: Width 380px. Can be toggled; when open, it pushes HUD elements to the right.
- **Bottom Expandable Scheduler**: Uses snap-points (0%, 35% Peek, 85% Expanded). High-expansion states may dim the map (40%) to aid focus.
- **Right Deep-Dive Panel (Agent360)**: Width 450px. Slides in from the right over 250ms. Used for granular investigation.

### Layer 3: Modals, Toasts & Interaction (Z-40 to Z-50)
- **Overlays (Z-40)**: Centered modals for critical system interrupts (e.g., Low Battery Intercept). Uses a darkened glass backdrop (`rgba(0,0,0,0.4)`).
- **Feedback (Z-50)**: Toasts, tooltips, and hover-state vitals.

---

## 3. Design Tokens & Visual Language

### Glassmorphism & Elevation
- **Visual Pattern**: We use **Frosted Glass** to maintain spatial context.
- **Tokens**: `backdrop-filter: blur(12px)` combined with semi-transparent backgrounds (`rgba(255,255,255,0.85)` in light mode).
- **Physicality**: Cards are treated as physical objects in a 3D space. 
    - **Grabbing**: Cards "tilt" slightly (2deg) and gain heavy drop shadows to indicate elevation from the "canvas."
    - **Targeting**: Valid targets on the map scale up (1.2x) and pulse change color when a card is hovered over them.

### Color Palette (Functional)
- **Primary/Alert**: Crimson/Red (`#b91c1c`) — Reserved for "Red" alerts, SLA breaches, and critical interrupts.
- **Success/State**: Emerald/Green — Active agents and completed milestones.
- **Warning/Status**: Amber/Orange — Risks and transit states.
- **Service/Info**: Blue/Violet — Routing, custom pins, and secondary telemetry.

### Visual Hierarchy over Raw Data
- **Visual Progress Bars**: Use progress bars and status indicators instead of "boring tables" to allow for rapid performance assessment.
- **Icon Pairing**: All vital data points (battery, signal, licenses) are paired with semantic icons to speed up scanning.

---

## 4. Motion & Interactivity
Motion is functional, providing feedback on the system's "physical" state.

- **Spring Dynamics**: Sidebars and panels use weighted spring animations (`stiffness: 200, damping: 25`).
- **Data Binding (Auto-Panning)**: Interactions in drawers trigger automatic camera eases on the map (e.g., clicking a task centers the map on that task with a 350px offset to account for the open drawer).
- **Reactive Pins**: Agent markers feature status-dependent animations (Pulsing Green for active, Static for idle).
