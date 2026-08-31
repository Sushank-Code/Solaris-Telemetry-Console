import React, { useState, useMemo } from "react";
import { Planet, SpaceMission } from "../types";
import { planets } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  Rocket, 
  Satellite, 
  Flag, 
  Calendar, 
  Layers, 
  CheckCircle2, 
  Clock, 
  Radio, 
  Search, 
  Globe2, 
  Sparkles, 
  ChevronRight, 
  Cpu, 
  SlidersHorizontal,
  Compass,
  ArrowUpRight
} from "lucide-react";

interface MissionsExplorationProps {
  initialPlanetSlug?: string;
  onNavigateToWonders: (slug: string) => void;
  onNavigateToDetail: (slug: string) => void;
}

export default function MissionsExploration({
  initialPlanetSlug = "mars",
  onNavigateToWonders,
  onNavigateToDetail,
}: MissionsExplorationProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialPlanetSlug);
  const [viewMode, setViewMode] = useState<"PLANET" | "GLOBAL">("PLANET");
  const [agencyFilter, setAgencyFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const currentPlanet = planets.find((p) => p.slug === selectedSlug) || planets[3];

  // Aggregate all missions across the solar system if global view is enabled
  const allMissions = useMemo(() => {
    const list: { mission: SpaceMission; planetName: string; planetSlug: string; planetColor: string }[] = [];
    planets.forEach((p) => {
      (p.missions || []).forEach((m) => {
        list.push({
          mission: m,
          planetName: p.name,
          planetSlug: p.slug,
          planetColor: p.color,
        });
      });
    });
    return list;
  }, []);

  const activeMissionsList = useMemo(() => {
    let list = viewMode === "PLANET"
      ? (currentPlanet.missions || []).map((m) => ({
          mission: m,
          planetName: currentPlanet.name,
          planetSlug: currentPlanet.slug,
          planetColor: currentPlanet.color,
        }))
      : allMissions;

    // Apply Agency Filter
    if (agencyFilter !== "ALL") {
      list = list.filter((item) => item.mission.agency === agencyFilter);
    }

    // Apply Type Filter
    if (typeFilter !== "ALL") {
      list = list.filter((item) => item.mission.missionType.toLowerCase().includes(typeFilter.toLowerCase()));
    }

    // Apply Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.mission.name.toLowerCase().includes(q) ||
          item.mission.summary.toLowerCase().includes(q) ||
          item.mission.spacecraft.toLowerCase().includes(q) ||
          item.planetName.toLowerCase().includes(q) ||
          item.mission.keyDiscoveries.some((d) => d.toLowerCase().includes(q))
      );
    }

    return list;
  }, [viewMode, currentPlanet, allMissions, agencyFilter, typeFilter, searchQuery]);

  const agencies = [
    "ALL",
    "NASA",
    "Soviet Space Program",
    "ESA",
    "JAXA",
    "ISRO",
    "CNSA",
    "Joint International"
  ];

  const types = [
    "ALL",
    "Rover",
    "Lander",
    "Orbiter",
    "Flyby",
    "Atmospheric Probe"
  ];

  const getStatusColor = (status: SpaceMission["status"]) => {
    switch (status) {
      case "Active Operation":
        return "text-[#b3cea7] border-[#b3cea7]/40 bg-[#b3cea7]/10";
      case "En Route / Upcoming":
        return "text-[#eac331] border-[#eac331]/40 bg-[#eac331]/10";
      default:
        return "text-white/60 border-white/20 bg-white/5";
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-[#070806] text-[#c4c8bd] overflow-y-auto no-scrollbar pb-24 md:pb-8">
      
      {/* Top Banner: Planet Selection & View Mode Strip */}
      <div className="w-full bg-[#0d0f0c] border-b border-white/10 px-4 sm:px-6 py-3 shrink-0 z-20">
        <div className="max-w-7xl mx-auto flex flex-col gap-2.5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#eac331] animate-pulse" />
              <span className="font-mono text-xs text-white uppercase tracking-widest font-bold flex items-center gap-2">
                <Rocket className="w-3.5 h-3.5 text-[#eac331]" />
                EXPEDITIONS & MISSIONS // HUMAN EXPLORATION ARCHIVE
              </span>
            </div>

            {/* View Mode Toggle: Single Planet vs All Solar System */}
            <div className="flex items-center bg-black/40 border border-white/10 p-0.5 rounded-lg">
              <button
                onClick={() => setViewMode("PLANET")}
                className={`px-3 py-1 rounded text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  viewMode === "PLANET"
                    ? "bg-[#eac331] text-[#231b00] font-bold"
                    : "text-white/50 hover:text-white"
                }`}
              >
                Target Planet
              </button>
              <button
                onClick={() => setViewMode("GLOBAL")}
                className={`px-3 py-1 rounded text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  viewMode === "GLOBAL"
                    ? "bg-[#eac331] text-[#231b00] font-bold"
                    : "text-white/50 hover:text-white"
                }`}
              >
                All Missions ({allMissions.length})
              </button>
            </div>
          </div>

          {/* Horizontal scrollable planet selection pills (shown in Planet mode) */}
          {viewMode === "PLANET" && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {planets.map((planet) => {
                const isSelected = planet.slug === selectedSlug;
                const missionCount = planet.missions?.length || 0;
                return (
                  <button
                    key={planet.slug}
                    onClick={() => setSelectedSlug(planet.slug)}
                    style={{
                      borderColor: isSelected ? `${planet.color}80` : "rgba(255, 255, 255, 0.08)",
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-white/10 text-white font-bold shadow-lg"
                        : "bg-[#121411]/60 text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div
                      style={{ backgroundColor: planet.color }}
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                    />
                    <span>{planet.name}</span>
                    <span className="text-[10px] text-white/40 font-normal">
                      ({missionCount})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex flex-col gap-6 text-left">
        
        {/* Planet Overview Hero Header (in Target Planet View Mode) */}
        {viewMode === "PLANET" && (
          <div className="relative bg-[#0d0f0c] border border-white/10 rounded-xl p-5 sm:p-6 overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl">
            <div
              style={{ backgroundColor: currentPlanet.color }}
              className="absolute top-0 left-0 right-0 h-1"
            />

            <div className="flex items-center gap-4 sm:gap-6">
              <div
                style={{
                  boxShadow: `0 0 40px ${currentPlanet.color}30`,
                  borderColor: `${currentPlanet.color}60`,
                }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 p-1 bg-black/40 flex items-center justify-center shrink-0 relative overflow-hidden"
              >
                <img
                  src={currentPlanet.image}
                  alt={currentPlanet.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full mix-blend-screen"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h2 className="font-headline-lg text-2xl sm:text-3xl text-white font-extrabold uppercase tracking-tight m-0">
                    {currentPlanet.name} Expeditions
                  </h2>
                  <span className="font-mono text-xs text-[#eac331] border border-[#eac331]/30 px-2 py-0.5 rounded uppercase font-bold">
                    {currentPlanet.missions?.length || 0} Missions Logged
                  </span>
                </div>
                <p className="font-mono text-xs text-white/50 mt-1">
                  NASA • SOVIET / ROSCOSMOS • ESA • JAXA • ISRO • CNSA LANDERS, ORBITERS & ROVERS
                </p>
              </div>
            </div>

            {/* Quick Link to Planetary Wonders */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={() => onNavigateToWonders(currentPlanet.slug)}
                className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#eac331]/10 border border-[#eac331]/40 text-[#eac331] hover:bg-[#eac331] hover:text-[#231b00] rounded-lg font-mono text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>View Unique Wonders</span>
              </button>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="bg-[#0d0f0c] border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search spacecraft, rover, discovery, or agency (e.g. Venera, Curiosity, ice, radar)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-white placeholder:text-white/30 outline-none focus:border-[#eac331]/50"
              />
            </div>

            {/* Type Quick Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <span className="text-[10px] font-mono text-white/40 uppercase mr-1 hidden sm:inline">Type:</span>
              {types.map((type) => {
                const active = typeFilter === type;
                return (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                      active
                        ? "bg-[#eac331] text-[#231b00] font-bold"
                        : "bg-white/5 text-white/50 hover:text-white border border-white/5"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Agency Filter Chips */}
          <div className="flex items-center gap-1.5 flex-wrap border-t border-white/5 pt-3">
            <span className="text-[10px] font-mono text-white/40 uppercase mr-1">Agency:</span>
            {agencies.map((agency) => {
              const active = agencyFilter === agency;
              return (
                <button
                  key={agency}
                  onClick={() => setAgencyFilter(agency)}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "bg-white text-black font-bold"
                      : "bg-white/5 text-white/50 hover:text-white border border-white/5"
                  }`}
                >
                  {agency}
                </button>
              );
            })}
          </div>
        </div>

        {/* Missions Count & Results Header */}
        <div className="flex justify-between items-center px-1">
          <span className="font-mono text-xs text-white/60 uppercase tracking-wider">
            Showing {activeMissionsList.length} {activeMissionsList.length === 1 ? "Mission" : "Missions"}
          </span>
          <span className="font-mono text-[10px] text-[#eac331] uppercase">
            SOLARIS_SPACE_CATALOG_SYNC // VERIFIED
          </span>
        </div>

        {/* Missions Grid Display */}
        {activeMissionsList.length === 0 ? (
          <div className="bg-[#121411] border border-dashed border-white/10 rounded-xl p-12 text-center flex flex-col items-center justify-center gap-3">
            <Radio className="w-8 h-8 text-white/20 animate-pulse" />
            <div className="text-white font-mono text-sm font-bold uppercase">No Missions Found</div>
            <p className="text-white/40 text-xs font-mono max-w-sm">
              No space exploration missions match your current filter and search parameters. Try clearing the query or selecting another agency.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setAgencyFilter("ALL");
                setTypeFilter("ALL");
              }}
              className="mt-2 px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeMissionsList.map(({ mission, planetName, planetSlug, planetColor }) => {
              return (
                <div
                  key={mission.id}
                  style={{
                    borderColor: "rgba(255, 255, 255, 0.08)",
                  }}
                  className="bg-[#0d0f0c] border rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 relative overflow-hidden group hover:border-white/20 shadow-xl"
                >
                  {/* Decorative top stripe matching planet theme */}
                  <div
                    style={{ backgroundColor: planetColor }}
                    className="absolute top-0 left-0 w-full h-[2px] opacity-70 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="flex flex-col gap-3">
                    {/* Header Row: Agency, Country, Status & Planet badge */}
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <div className="flex items-center gap-2">
                        {mission.countryFlag && (
                          <span className="text-base select-none">{mission.countryFlag}</span>
                        )}
                        <span className="font-mono text-xs text-white font-bold tracking-wider uppercase">
                          {mission.agency}
                        </span>
                        <span className="text-white/30">•</span>
                        <span className="font-mono text-[10px] text-[#eac331] uppercase font-semibold">
                          {mission.missionType}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {viewMode === "GLOBAL" && (
                          <span
                            style={{ color: planetColor, borderColor: `${planetColor}40` }}
                            className="font-mono text-[9px] px-2 py-0.5 rounded border uppercase font-bold"
                          >
                            {planetName}
                          </span>
                        )}
                        <span
                          className={`font-mono text-[9px] px-2 py-0.5 rounded border uppercase font-bold ${getStatusColor(
                            mission.status
                          )}`}
                        >
                          {mission.status}
                        </span>
                      </div>
                    </div>

                    {/* Mission Name */}
                    <div className="flex flex-col">
                      <h3 className="font-headline-lg text-xl sm:text-2xl text-white font-black uppercase tracking-tight group-hover:text-[#eac331] transition-colors leading-tight">
                        {mission.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-white/50 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-white/40" />
                          Launch: <strong className="text-white">{mission.launchYear}</strong>
                        </span>
                        <span>•</span>
                        <span>Ops: {mission.operationalPeriod}</span>
                        {mission.launcher && (
                          <>
                            <span>•</span>
                            <span className="text-[#b3cea7]">Rocket: {mission.launcher}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Summary Narrative */}
                    <p className="font-body-md text-xs sm:text-sm text-[#c4c8bd] leading-relaxed">
                      {mission.summary}
                    </p>

                    {/* Hardware / Spacecraft Launched Payload Box */}
                    {mission.hardwareHighlight && (
                      <div className="bg-black/30 border border-white/5 p-3 rounded-lg flex items-start gap-2.5 font-mono">
                        <Cpu className="w-4 h-4 text-[#eac331] shrink-0 mt-0.5" />
                        <div className="flex flex-col text-[11px]">
                          <span className="text-[#eac331] font-bold uppercase text-[9px]">
                            Hardware & Payload Launched
                          </span>
                          <span className="text-white/80 leading-normal mt-0.5">
                            {mission.hardwareHighlight}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Key Scientific Discoveries List */}
                    <div className="flex flex-col gap-2 mt-1">
                      <span className="font-mono text-[10px] text-white/60 uppercase tracking-widest font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#b3cea7]" />
                        Key Discoveries & Achievements:
                      </span>
                      <ul className="flex flex-col gap-1.5 text-xs text-white/80 pl-1">
                        {mission.keyDiscoveries.map((discovery, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#eac331] shrink-0 mt-1.5" />
                            <span>{discovery}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer Bar: Spacecraft Designation & Inspect Button */}
                  <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[10px] font-mono text-white/40">
                    <span className="truncate max-w-[250px]">{mission.spacecraft}</span>
                    <button
                      onClick={() => onNavigateToDetail(planetSlug)}
                      className="flex items-center gap-1 text-[#eac331] hover:underline uppercase font-bold cursor-pointer"
                    >
                      <span>Locate Planet</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
