export interface PlanetWonder {
  id: string;
  title: string;
  category: "Anatomy & Core" | "Atmospheric Dynamic" | "Surface Phenomenon" | "Orbital Oddity" | "Extreme Environment";
  description: string;
  scientificSignificance: string;
  metric?: { label: string; value: string };
  tag: string;
}

export interface SpaceMission {
  id: string;
  name: string;
  agency: "NASA" | "Soviet Space Program" | "ESA" | "JAXA" | "ISRO" | "CNSA" | "Joint International";
  countryFlag?: string;
  launchYear: string;
  operationalPeriod: string;
  missionType: "Flyby" | "Orbiter" | "Lander" | "Rover" | "Atmospheric Probe" | "Sample Return" | "Fleet / En Route" | "Observation Fleet";
  status: "Completed / Historic" | "Active Operation" | "En Route / Upcoming";
  spacecraft: string;
  launcher?: string;
  summary: string;
  keyDiscoveries: string[];
  hardwareHighlight?: string;
}

export interface Planet {
  name: string;
  slug: string;
  id: string;
  tagline: string;
  mass: string;
  massMultiplier?: string; // e.g. "317.8 M⊕"
  gravity: string;
  orbit: string;
  temp: string;
  tempType?: string; // e.g. "(EXTREME)" or "(AVG)"
  description: string;
  image: string;
  altText: string;
  color: string;
  classification: string;
  orbitDistance: number; // For Galaxy View rendering
  size: number; // For Galaxy View rendering
  speed: number; // For orbit animation speed
  atmosComp?: { name: string; percentage: number; color: string }[];
  chips?: string[]; // Badges like Ice Giant, Rings, etc.
  hotspots?: { name: string; top: string; left: string; desc: string }[];
  wonders?: PlanetWonder[];
  missions?: SpaceMission[];
}
