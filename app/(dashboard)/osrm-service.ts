/**
 * OSRM Routing Service
 * Fetches realistic street-accurate paths between coordinates.
 */

export interface RouteResponse {
  coordinates: [number, number][];
  distance: number;
  duration: number;
}

export async function fetchOSRMRoute(
  start: [number, number],
  end: [number, number],
  profile: "driving" | "walking" | "cycling" = "driving"
): Promise<RouteResponse | null> {
  try {
    const url = `https://router.project-osrm.org/route/v1/${profile}/${start[0]},${start[1]};${end[0]},${end[1]}?overview=full&geometries=geojson`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.code !== "Ok" || !data.routes || data.routes.length === 0) {
      console.error("OSRM Route Error:", data);
      return null;
    }

    const route = data.routes[0];
    return {
      coordinates: route.geometry.coordinates,
      distance: route.distance,
      duration: route.duration,
    };
  } catch (error) {
    console.error("Fetch OSRM Route Failed:", error);
    return null;
  }
}

/**
 * Animated path interpolation (Distance-based for constant speed)
 */
export function interpolateRoute(
  coordinates: [number, number][],
  fraction: number // 0 to 1
): [number, number] {
  if (coordinates.length === 0) return [0, 0];
  if (coordinates.length === 1) return coordinates[0];
  if (fraction <= 0) return coordinates[0];
  if (fraction >= 1) return coordinates[coordinates.length - 1];

  // 1. Calculate segment lengths and total distance
  const segments: number[] = [];
  let totalDistance = 0;

  for (let i = 0; i < coordinates.length - 1; i++) {
    const dist = getDistance(coordinates[i], coordinates[i + 1]);
    segments.push(dist);
    totalDistance += dist;
  }

  // 2. Target distance based on fraction
  const targetDistance = fraction * totalDistance;
  let accumulatedDistance = 0;

  // 3. Find the segment where the target distance falls
  for (let i = 0; i < segments.length; i++) {
    const segmentLength = segments[i];
    if (accumulatedDistance + segmentLength >= targetDistance) {
      const segmentFraction = (targetDistance - accumulatedDistance) / segmentLength;
      const start = coordinates[i];
      const end = coordinates[i + 1];
      return [
        start[0] + (end[0] - start[0]) * segmentFraction,
        start[1] + (end[1] - start[1]) * segmentFraction,
      ];
    }
    accumulatedDistance += segmentLength;
  }

  return coordinates[coordinates.length - 1];
}

/**
 * Helper: simple Euclidean distance (fine for small map movements)
 */
function getDistance(p1: [number, number], p2: [number, number]): number {
  const dx = p1[0] - p2[0];
  const dy = p1[1] - p2[1];
  return Math.sqrt(dx * dx + dy * dy);
}
