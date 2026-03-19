// ─── Types ───────────────────────────────────────────────────────────────────

export type AgentStatus = "active" | "idle" | "offline" | "driving";

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  status: AgentStatus;
  lat: number;
  lng: number;
  score: number;
  battery: number;
  license: string;
  vehicle: string;
  currentTask?: string;
  firstTimePassRate: number;
  slaCompliance: number;
  completedToday: number;
}

export type TaskType = "Inspection" | "Tour" | "Scouting" | "Administrative";
export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus =
  | "Unassigned"
  | "Driving"
  | "Processing"
  | "Completed"
  | "QA"
  | "Idle";

export interface QAPayload {
  checklist: { label: string; checked: boolean; note?: string }[];
  photos: { label: string; url: string; timestamp: string }[];
  requiresSignature: boolean;
  signatureUrl?: string;
  timeOnSite: string;
  expectedTime: string;
}

export interface Task {
  id: string;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  address: string;
  propertyId: string;
  lat: number;
  lng: number;
  assignedAgentId?: string;
  slaMinutes: number;
  createdAt: string;
  qaPayload?: QAPayload;
}

export interface Property {
  id: string;
  name: string;
  type: "Apartment" | "Villa" | "Office" | "Warehouse" | "Retail";
  address: string;
  lat: number;
  lng: number;
  bedrooms?: number;
  bathrooms?: number;
  area: number; // sqft
  price: number; // AED
  rating: number; // 1-5
  image: string; // emoji placeholder
  status: "Available" | "Occupied" | "Under Inspection" | "Pending QA";
  taskIds: string[]; // associated tasks
}

export interface AlertItem {
  id: string;
  agentId: string;
  agentName: string;
  message: string;
  location: string;
  time: string;
  type: "alert" | "completed" | "in-progress" | "idle";
  lat: number;
  lng: number;
}

export interface TimelineBlock {
  agentId: string;
  agentName: string;
  taskId: string;
  taskType: TaskType;
  startHour: number;
  durationHours: number;
  conflict?: boolean;
}

export interface KanbanCard {
  id: string;
  taskId: string;
  agentName: string;
  status: TaskStatus;
  slaMinutes: number;
}

export interface Telemetry {
  activeFleet: number;
  totalFleet: number;
  unassignedTasks: number;
  highPriorityUnassigned: number;
  conflicts: number;
  slaHealth: number;
}

/**
 * A route segment for an agent.
 * type "task" → blue route leading to a task stop
 * type "scouting" → green route where agent surveys an area with no specific target
 * type "completed" → gray route already traversed
 */
export interface RouteSegment {
  type: "task" | "scouting" | "completed";
  coordinates: [number, number][];
  stopLabel?: string; // numbered stop for task segments
  taskId?: string;
}

export interface AgentRoute {
  agentId: string;
  segments: RouteSegment[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const telemetry: Telemetry = {
  activeFleet: 42,
  totalFleet: 50,
  unassignedTasks: 14,
  highPriorityUnassigned: 3,
  conflicts: 2,
  slaHealth: 94,
};

export const agents: Agent[] = [
  {
    id: "a1",
    name: "Mohammed Al-Rashid",
    avatar: "MA",
    status: "active",
    lat: 25.2048,
    lng: 55.2708,
    score: 92,
    battery: 87,
    license: "Valid",
    vehicle: "Toyota Corolla — DXB 4521",
    currentTask: "T-104",
    firstTimePassRate: 71,
    slaCompliance: 82,
    completedToday: 7,
  },
  {
    id: "a2",
    name: "Sara Al-Mansoori",
    avatar: "SM",
    status: "driving",
    lat: 25.1972,
    lng: 55.2744,
    score: 88,
    battery: 62,
    license: "Valid",
    vehicle: "Kia Sportage — SHJ 7783",
    currentTask: "T-107",
    firstTimePassRate: 85,
    slaCompliance: 91,
    completedToday: 5,
  },
  {
    id: "a3",
    name: "Khalid Hamdan",
    avatar: "KH",
    status: "active",
    lat: 25.2285,
    lng: 55.3273,
    score: 76,
    battery: 14,
    license: "Valid",
    vehicle: "Nissan Altima — AJM 2210",
    currentTask: "T-112",
    firstTimePassRate: 68,
    slaCompliance: 74,
    completedToday: 4,
  },
  {
    id: "a4",
    name: "Fatima Al-Zaabi",
    avatar: "FZ",
    status: "idle",
    lat: 25.1855,
    lng: 55.2603,
    score: 95,
    battery: 95,
    license: "Valid",
    vehicle: "Honda Civic — DXB 9912",
    firstTimePassRate: 92,
    slaCompliance: 97,
    completedToday: 3,
  },
  {
    id: "a5",
    name: "Omar Bin Sultan",
    avatar: "OS",
    status: "offline",
    lat: 25.2114,
    lng: 55.2867,
    score: 61,
    battery: 0,
    license: "Expired",
    vehicle: "Toyota Camry — FUJ 0054",
    firstTimePassRate: 55,
    slaCompliance: 60,
    completedToday: 0,
  },
  {
    id: "a6",
    name: "Aisha Noor",
    avatar: "AN",
    status: "active",
    lat: 25.2196,
    lng: 55.3012,
    score: 84,
    battery: 78,
    license: "Valid",
    vehicle: "Mitsubishi Outlander — DXB 3347",
    currentTask: "T-118",
    firstTimePassRate: 79,
    slaCompliance: 88,
    completedToday: 6,
  },
];

export const properties: Property[] = [
  {
    id: "prop-101",
    name: "Marina Sky Loft",
    type: "Apartment", // Added missing 'type'
    address: "Marina Gate, Dubai Marina",
    lat: 25.091,
    lng: 55.156,
    price: 4500000,
    bedrooms: 3, // Changed 'beds' to 'bedrooms'
    bathrooms: 4, // Changed 'baths' to 'bathrooms'
    area: 2850, // Changed 'sqft' to 'area'
    rating: 4.8,
    status: "Available", // Changed 'Active' to 'Available'
    image: "/properties/dubai_marina_penthouse.png",
    taskIds: [], // Added missing 'taskIds'
  },
  {
    id: "prop-102",
    name: "Palm Azure Villa",
    type: "Villa", // Added missing 'type'
    address: "Frond G, Palm Jumeirah",
    lat: 25.112,
    lng: 55.132,
    price: 18750000,
    bedrooms: 5, // Changed 'beds' to 'bedrooms'
    bathrooms: 6, // Changed 'baths' to 'bathrooms'
    area: 6400, // Changed 'sqft' to 'area'
    rating: 5.0,
    status: "Under Inspection",
    image: "/properties/palm_jumeirah_villa.png",
    taskIds: [], // Added missing 'taskIds'
  },
  {
    id: "prop-103",
    name: "Burj Vista Suite",
    type: "Apartment", // Added missing 'type'
    address: "Downtown Dubai, Near Dubai Mall",
    lat: 25.204,
    lng: 55.27,
    price: 3200000,
    bedrooms: 2, // Changed 'beds' to 'bedrooms'
    bathrooms: 3, // Changed 'baths' to 'bathrooms'
    area: 1650, // Changed 'sqft' to 'area'
    rating: 4.9,
    status: "Available", // Changed 'Active' to 'Available'
    image: "/properties/downtown_loft.png",
    taskIds: [], // Added missing 'taskIds'
  },
  {
    id: "P-3391",
    name: "JBR The Walk Residence",
    type: "Apartment",
    address: "JBR, The Walk, Unit 1102",
    lat: 25.0831,
    lng: 55.1376,
    bedrooms: 1,
    bathrooms: 1,
    area: 850,
    price: 1200000,
    rating: 4.5,
    image: "🌊",
    status: "Under Inspection",
    taskIds: ["T-104"],
  },
  {
    id: "P-0991",
    name: "DIFC Gate Avenue Office",
    type: "Office",
    address: "DIFC Gate Avenue, Tower 2",
    lat: 25.2154,
    lng: 55.2796,
    area: 3200,
    price: 6800000,
    rating: 4.6,
    image: "🏛️",
    status: "Available",
    taskIds: ["T-105"],
  },
  {
    id: "P-7712",
    name: "Palm Jumeirah Frond G Villa",
    type: "Villa",
    address: "Palm Jumeirah, Frond G",
    lat: 25.1124,
    lng: 55.139,
    bedrooms: 5,
    bathrooms: 6,
    area: 7500,
    price: 18500000,
    rating: 4.9,
    image: "🌴",
    status: "Available",
    taskIds: ["T-106"],
  },
  {
    id: "P-5503",
    name: "Iris Blue Tower",
    type: "Apartment",
    address: "Business Bay, Iris Blue Tower",
    lat: 25.188,
    lng: 55.2632,
    bedrooms: 2,
    bathrooms: 2,
    area: 1450,
    price: 2200000,
    rating: 4.1,
    image: "💎",
    status: "Under Inspection",
    taskIds: ["T-107"],
  },
  {
    id: "P-4420",
    name: "JVC Garden Homes",
    type: "Villa",
    address: "Jumeirah Village Circle, H01",
    lat: 25.0588,
    lng: 55.2088,
    bedrooms: 3,
    bathrooms: 4,
    area: 3800,
    price: 3200000,
    rating: 4.3,
    image: "🏡",
    status: "Pending QA",
    taskIds: ["T-108"],
  },
];

export const tasks: Task[] = [
  {
    id: "T-101",
    type: "Inspection",
    priority: "high",
    status: "Unassigned",
    address: "Marina Walk Tower B, Dubai Marina",
    propertyId: "P-2281",
    lat: 25.0805,
    lng: 55.1403,
    slaMinutes: 45,
    createdAt: "2026-03-19T07:30:00Z",
  },
  {
    id: "T-102",
    type: "Tour",
    priority: "medium",
    status: "Unassigned",
    address: "Downtown Burj Khalifa District, Unit 4402",
    propertyId: "P-1190",
    lat: 25.1972,
    lng: 55.2744,
    slaMinutes: 120,
    createdAt: "2026-03-19T07:45:00Z",
  },
  {
    id: "T-103",
    type: "Scouting",
    priority: "low",
    status: "Unassigned",
    address: "Al Quoz Industrial Area 3",
    propertyId: "P-0442",
    lat: 25.1418,
    lng: 55.2293,
    slaMinutes: 200,
    createdAt: "2026-03-19T07:50:00Z",
  },
  {
    id: "T-104",
    type: "Inspection",
    priority: "high",
    status: "Processing",
    address: "JBR, The Walk — Unit 1102",
    propertyId: "P-3391",
    lat: 25.0831,
    lng: 55.1376,
    slaMinutes: 8,
    assignedAgentId: "a1",
    createdAt: "2026-03-19T06:00:00Z",
  },
  {
    id: "T-105",
    type: "Administrative",
    priority: "medium",
    status: "Unassigned",
    address: "DIFC Gate Avenue, Tower 2",
    propertyId: "P-0991",
    lat: 25.2154,
    lng: 55.2796,
    slaMinutes: 90,
    createdAt: "2026-03-19T08:00:00Z",
  },
  {
    id: "T-106",
    type: "Tour",
    priority: "high",
    status: "Unassigned",
    address: "Palm Jumeirah Frond G Villa",
    propertyId: "P-7712",
    lat: 25.1124,
    lng: 55.139,
    slaMinutes: 30,
    createdAt: "2026-03-19T07:15:00Z",
  },
  {
    id: "T-107",
    type: "Inspection",
    priority: "medium",
    status: "Driving",
    address: "Business Bay — Iris Blue Tower",
    propertyId: "P-5503",
    lat: 25.188,
    lng: 55.2632,
    slaMinutes: 55,
    assignedAgentId: "a2",
    createdAt: "2026-03-19T07:00:00Z",
  },
  {
    id: "T-108",
    type: "Inspection",
    priority: "low",
    status: "Completed",
    address: "Jumeirah Village Circle — H01",
    propertyId: "P-4420",
    lat: 25.0588,
    lng: 55.2088,
    slaMinutes: 0,
    assignedAgentId: "a4",
    createdAt: "2026-03-19T05:30:00Z",
  },
  {
    id: "T-1141",
    type: "Inspection",
    priority: "high",
    status: "QA",
    address: "12 North St., Dubai",
    propertyId: "P-0991",
    lat: 25.2154,
    lng: 55.2796,
    slaMinutes: -120,
    assignedAgentId: "a2",
    createdAt: "2026-03-19T04:00:00Z",
    qaPayload: {
      timeOnSite: "42 min",
      expectedTime: "45 min",
      requiresSignature: false,
      checklist: [
        { label: "Exterior photos taken", checked: true },
        { label: "Interior rooms inspected", checked: true },
        { label: "HVAC status recorded", checked: true },
        { label: "Smart lock verified", checked: true },
      ],
      photos: [
        { label: "Front Exterior", url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80", timestamp: "04:15" },
        { label: "Kitchen Area", url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=80", timestamp: "04:30" },
        { label: "Master Bedroom", url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80", timestamp: "04:40" },
      ]
    }
  },
  {
    id: "T-1139",
    type: "Tour",
    priority: "medium",
    status: "QA",
    address: "101 Summit Ave, Dubai",
    propertyId: "P-7712",
    lat: 25.1124,
    lng: 55.139,
    slaMinutes: 15,
    assignedAgentId: "a6",
    createdAt: "2026-03-19T14:15:00Z",
    qaPayload: {
      timeOnSite: "38 min",
      expectedTime: "40 min",
      requiresSignature: true,
      signatureUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Signature_of_John_Hancock.png",
      checklist: [
        { label: "Lights turned on", checked: true },
        { label: "AC set to 22C", checked: true },
        { label: "Marketing flyers stocked", checked: false, note: "Office printer out of ink" },
      ],
      photos: [
        { label: "Living Room Setup", url: "https://images.unsplash.com/photo-1554995207-c18c20360a59?auto=format&fit=crop&w=400&q=80", timestamp: "14:20" },
        { label: "Dining Area", url: "https://images.unsplash.com/photo-1617853285123-6906806a64f3?auto=format&fit=crop&w=400&q=80", timestamp: "14:35" },
      ]
    }
  },
];

export const alerts: AlertItem[] = [
  {
    id: "al1",
    agentId: "a3",
    agentName: "Khalid Hamdan",
    message: "🪫 Battery critical — 14%",
    location: "Al Nahda, Dubai",
    time: "3 min ago",
    type: "alert",
    lat: 25.2285,
    lng: 55.3273,
  },
  {
    id: "al2",
    agentId: "a1",
    agentName: "Mohammed Al-Rashid",
    message: "⚠️ SLA breach risk — T-104 expires in 8 min",
    location: "JBR, Dubai Marina",
    time: "5 min ago",
    type: "alert",
    lat: 25.0831,
    lng: 55.1376,
  },
  {
    id: "al3",
    agentId: "a6",
    agentName: "Aisha Noor",
    message: "✅ Completed T-118 — QA Pending",
    location: "Mirdif City Centre",
    time: "12 min ago",
    type: "completed",
    lat: 25.2196,
    lng: 55.3012,
  },
  {
    id: "al4",
    agentId: "a2",
    agentName: "Sara Al-Mansoori",
    message: "🚗 En route to Business Bay — ETA 9 min",
    location: "Sheikh Zayed Road",
    time: "8 min ago",
    type: "in-progress",
    lat: 25.1972,
    lng: 55.2744,
  },
  {
    id: "al5",
    agentId: "a5",
    agentName: "Omar Bin Sultan",
    message: "🔴 Agent went offline — last seen Fujairah",
    location: "Fujairah City",
    time: "42 min ago",
    type: "idle",
    lat: 25.2114,
    lng: 55.2867,
  },
  {
    id: "al6",
    agentId: "a4",
    agentName: "Fatima Al-Zaabi",
    message: "🕐 Idle for 25 minutes — no task assigned",
    location: "Jumeirah, Dubai",
    time: "25 min ago",
    type: "idle",
    lat: 25.1855,
    lng: 55.2603,
  },
];

export const timeline: TimelineBlock[] = [
  {
    agentId: "a1",
    agentName: "Mohammed Al-Rashid",
    taskId: "T-104",
    taskType: "Inspection",
    startHour: 6,
    durationHours: 3,
  },
  {
    agentId: "a2",
    agentName: "Sara Al-Mansoori",
    taskId: "T-107",
    taskType: "Inspection",
    startHour: 7,
    durationHours: 2,
  },
  {
    agentId: "a2",
    agentName: "Sara Al-Mansoori",
    taskId: "T-102",
    taskType: "Tour",
    startHour: 8,
    durationHours: 2,
    conflict: true,
  },
  {
    agentId: "a3",
    agentName: "Khalid Hamdan",
    taskId: "T-112",
    taskType: "Scouting",
    startHour: 5,
    durationHours: 4,
  },
  {
    agentId: "a4",
    agentName: "Fatima Al-Zaabi",
    taskId: "T-108",
    taskType: "Tour",
    startHour: 5,
    durationHours: 2,
  },
  {
    agentId: "a6",
    agentName: "Aisha Noor",
    taskId: "T-118",
    taskType: "Inspection",
    startHour: 6,
    durationHours: 3,
  },
];

export const kanbanColumns: {
  status: TaskStatus;
  label: string;
  color: string;
}[] = [
  { status: "Unassigned", label: "Unassigned", color: "bg-slate-500" },
  { status: "Driving", label: "Driving", color: "bg-blue-500" },
  { status: "Processing", label: "Processing", color: "bg-amber-500" },
  { status: "QA", label: "QA Review", color: "bg-purple-500" },
  { status: "Completed", label: "Completed", color: "bg-emerald-500" },
  { status: "Idle", label: "Idle / Blocked", color: "bg-red-500" },
];

// ─── Agent Routes (mock — in production these come from OSRM/Google Routes) ──

/**
 * Build realistic-looking mock route coordinates for Dubai streets.
 * Each agent has a mix of:
 *   - Completed gray segments (already driven)
 *   - Blue task segments (en-route to a task stop)
 *   - Green scouting segments (random grid survey between tasks)
 */
export const agentRoutes: AgentRoute[] = [
  {
    // Mohammed Al-Rashid: completed a task, now at current position, route to T-104
    agentId: "a1",
    segments: [
      {
        // Already driven from starting point to near destination
        type: "completed",
        coordinates: [
          [55.2708, 25.2048], // start (agent current pos)
          [55.248, 25.195],
          [55.22, 25.17],
          [55.19, 25.145],
          [55.165, 25.12],
          [55.1376, 25.0831], // T-104 position
        ],
      },
    ],
  },
  {
    // Sara Al-Mansoori: driving to T-107 (Business Bay), with a future scouting then T-102
    agentId: "a2",
    segments: [
      {
        // Already driven portion (gray)
        type: "completed",
        coordinates: [
          [55.2744, 25.1972],
          [55.272, 25.193],
          [55.269, 25.19],
        ],
      },
      {
        // Active route to T-107
        type: "task",
        coordinates: [
          [55.269, 25.19],
          [55.265, 25.188],
          [55.2632, 25.188], // T-107
        ],
        stopLabel: "1",
        taskId: "T-107",
      },
      {
        // Scouting segment between T-107 and T-102 (scrambled grid)
        type: "scouting",
        coordinates: [
          [55.2632, 25.188], // from T-107
          [55.268, 25.188],
          [55.268, 25.192],
          [55.272, 25.192],
          [55.272, 25.196],
          [55.276, 25.196],
          [55.276, 25.2],
          [55.2744, 25.1972], // scouting stop
        ],
        stopLabel: "Scout",
      },
      {
        // Route from scouting end to T-102
        type: "task",
        coordinates: [
          [55.2744, 25.1972],
          [55.278, 25.2],
          [55.282, 25.2],
          [55.282, 25.204],
        ],
        stopLabel: "2",
        taskId: "T-102",
      },
    ],
  },
  {
    // Khalid Hamdan: scouting a large area around Al Nahda
    agentId: "a3",
    segments: [
      {
        type: "completed",
        coordinates: [
          [55.3273, 25.2285],
          [55.328, 25.226],
          [55.325, 25.226],
        ],
      },
      {
        type: "scouting",
        coordinates: [
          [55.325, 25.226],
          [55.322, 25.226],
          [55.322, 25.23],
          [55.318, 25.23],
          [55.318, 25.234],
          [55.322, 25.234],
          [55.322, 25.238],
          [55.326, 25.238],
          [55.326, 25.242],
          [55.33, 25.242],
          [55.33, 25.238],
        ],
        stopLabel: "Scout",
      },
      {
        // Route to next scheduled task (T-112 — a scouting task in the area)
        type: "task",
        coordinates: [
          [55.33, 25.238],
          [55.334, 25.24],
          [55.338, 25.235],
          [55.335, 25.228],
        ],
        stopLabel: "1",
        taskId: "T-112",
      },
    ],
  },
  {
    // Fatima Al-Zaabi: completed T-108, now idle at Jumeirah
    agentId: "a4",
    segments: [
      {
        type: "completed",
        coordinates: [
          [55.2603, 25.1855],
          [55.24, 25.175],
          [55.22, 25.16],
          [55.2088, 25.0588],
        ],
      },
    ],
  },
  {
    // Aisha Noor: active with route to T-118 and scouting Mirdif
    agentId: "a6",
    segments: [
      {
        type: "completed",
        coordinates: [
          [55.3012, 25.2196],
          [55.305, 25.222],
          [55.308, 25.226],
        ],
      },
      {
        type: "scouting",
        coordinates: [
          [55.308, 25.226],
          [55.312, 25.226],
          [55.312, 25.23],
          [55.316, 25.23],
          [55.316, 25.234],
          [55.312, 25.234],
        ],
        stopLabel: "Scout",
      },
      {
        type: "task",
        coordinates: [
          [55.312, 25.234],
          [55.315, 25.232],
          [55.318, 25.228],
        ],
        stopLabel: "1",
        taskId: "T-118",
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getAgentStatusColor(status: AgentStatus): string {
  switch (status) {
    case "active":
      return "#22c55e";
    case "driving":
      return "#f59e0b";
    case "idle":
      return "#94a3b8";
    case "offline":
      return "#ef4444";
  }
}

export function getTaskTypeColor(type: TaskType): string {
  switch (type) {
    case "Inspection":
      return "#3b82f6";
    case "Tour":
      return "#8b5cf6";
    case "Scouting":
      return "#10b981";
    case "Administrative":
      return "#f59e0b";
  }
}

export function getPriorityBadgeClass(priority: TaskPriority): string {
  switch (priority) {
    case "high":
      return "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400";
    case "medium":
      return "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400";
    case "low":
      return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400";
  }
}

export function formatAED(price: number): string {
  return `AED ${(price / 1_000_000).toFixed(2)}M`;
}
