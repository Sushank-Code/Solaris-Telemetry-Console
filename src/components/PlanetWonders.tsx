import React, { useState } from "react";
import { Planet, PlanetWonder } from "../types";
import { planets } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Flame, 
  Wind, 
  Layers, 
  Compass, 
  ShieldAlert, 
  Atom, 
  ChevronRight, 
  Info, 
  ArrowUpRight,
  Zap,
  Globe,
  SlidersHorizontal,
  ChevronLeft
} from "lucide-react";

interface PlanetWondersProps {
  initialPlanetSlug?: string;
  onNavigateToMissions: (slug: string) => void;
  onNavigateToDetail: (slug: string) => void;
}

export default function PlanetWonders({
  initialPlanetSlug = "earth",
  onNavigateToMissions,
  onNavigateToDetail,
}: PlanetWondersProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialPlanetSlug);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [activeWonderId, setActiveWonderId] = useState<string | null>(null);

  const currentPlanet = planets.find((p) => p.slug === selectedSlug) || planets[0];
  const wonders = currentPlanet.wonders || [];

  const categories = [
    "ALL",
    "Anatomy & Core",
    "Atmospheric Dynamic",
    "Surface Phenomenon",
    "Extreme Environment",
    "Orbital Oddity"
  ];

  const filteredWonders = categoryFilter === "ALL"
    ? wonders
    : wonders.filter((w) => w.category === categoryFilter);

  const activeWonder = wonders.find((w) => w.id === activeWonderId) || wonders[0];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Anatomy & Core":
        return <Layers className="w-3.5 h-3.5" />;
      case "Atmospheric Dynamic":
        return <Wind className="w-3.5 h-3.5" />;
      case "Surface Phenomenon":
        return <Sparkles className="w-3.5 h-3.5" />;
      case "Extreme Environment":
        return <Flame className="w-3.5 h-3.5" />;
      case "Orbital Oddity":
        return <Compass className="w-3.5 h-3.5" />;
      default:
        return <Atom className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-[#070806] text-[#c4c8bd] overflow-y-auto no-scrollbar pb-24 md:pb-8">
      {/* Top Banner: Planet Horizontal Selector Bar */}
      <div className="w-full bg-[#0d0f0c] border-b border-white/10 px-4 sm:px-6 py-3 shrink-0 z-20">
        <div className="max-w-7xl mx-auto flex flex-col gap-2.5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#eac331] animate-pulse" />
              <span className="font-mono text-xs text-white uppercase tracking-widest font-bold">
                PLANETARY WONDERS // WHAT MAKES THIS WORLD UNIQUE
              </span>
            </div>
            <span className="hidden sm:inline-block font-mono text-[10px] text-white/40">
              SELECT TARGET BODY TO INSPECT ANATOMY & PHENOMENA
            </span>
          </div>

          {/* Horizontal scrollable planet selection pill deck */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {planets.map((planet) => {
              const isSelected = planet.slug === selectedSlug;
              return (
                <button
                  key={planet.slug}
                  onClick={() => {
                    setSelectedSlug(planet.slug);
                    setActiveWonderId(null);
                  }}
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
                  {isSelected && (
                    <span 
                      style={{ backgroundColor: `${planet.color}30`, color: planet.color }}
                      className="text-[9px] px-1 rounded uppercase font-semibold"
                    >
                      LOCK
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex flex-col gap-6 text-left">
        
        {/* Planet Overview Hero Header Card */}
        <div className="relative bg-[#0d0f0c] border border-white/10 rounded-xl p-5 sm:p-6 overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl">
          {/* Top color highlight line */}
          <div
            style={{ backgroundColor: currentPlanet.color }}
            className="absolute top-0 left-0 right-0 h-1"
          />

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Planet Miniature Avatar */}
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
                className="w-full h-full object-cover rounded-full mix-blend-screen animate-[spin_120s_linear_infinite]"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h2 className="font-headline-lg text-2xl sm:text-3xl text-white font-extrabold uppercase tracking-tight m-0">
                  {currentPlanet.name}
                </h2>
                <span
                  style={{ color: currentPlanet.color, borderColor: `${currentPlanet.color}40` }}
                  className="font-mono text-[10px] border px-2 py-0.5 rounded uppercase font-semibold"
                >
                  {currentPlanet.classification}
                </span>
              </div>
              <p className="font-mono text-xs text-[#eac331]/90 mt-1">
                {currentPlanet.id} // {currentPlanet.tagline}
              </p>
              <p className="text-xs sm:text-sm text-white/70 mt-1 max-w-2xl leading-relaxed">
                {currentPlanet.description}
              </p>
            </div>
          </div>

          {/* Quick Action Navigation CTAs */}
          <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full md:w-auto shrink-0">
            <button
              onClick={() => onNavigateToMissions(currentPlanet.slug)}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#eac331]/10 border border-[#eac331]/40 text-[#eac331] hover:bg-[#eac331] hover:text-[#231b00] rounded-lg font-mono text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Missions ({currentPlanet.missions?.length || 0})</span>
            </button>
            <button
              onClick={() => onNavigateToDetail(currentPlanet.slug)}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 rounded-lg font-mono text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer"
            >
              <span>3D Hologram</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#eac331]" />
            <span className="font-mono text-xs uppercase tracking-wider text-white/60 font-semibold">
              Filter Wonders:
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1 rounded text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[#eac331] text-[#231b00] font-bold shadow-md"
                      : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10 border border-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Wonders Grid Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredWonders.map((wonder) => {
            const isFeatured = activeWonder?.id === wonder.id;
            return (
              <div
                key={wonder.id}
                onClick={() => setActiveWonderId(wonder.id)}
                style={{
                  borderColor: isFeatured ? `${currentPlanet.color}80` : "rgba(255, 255, 255, 0.08)",
                }}
                className={`bg-[#0d0f0c] border rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 relative overflow-hidden group hover:border-white/20 ${
                  isFeatured ? "shadow-[0_0_30px_rgba(255,255,255,0.03)] bg-[#121411]" : ""
                }`}
              >
                {/* Accent border stripe on card top */}
                <div
                  style={{ backgroundColor: currentPlanet.color }}
                  className="absolute top-0 left-0 w-full h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                />

                <div className="flex flex-col gap-3">
                  {/* Top Metadata row */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{ color: currentPlanet.color, borderColor: `${currentPlanet.color}40` }}
                        className="p-1.5 rounded border bg-white/5"
                      >
                        {getCategoryIcon(wonder.category)}
                      </span>
                      <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest font-semibold">
                        {wonder.category}
                      </span>
                    </div>

                    <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#eac331] uppercase tracking-wider font-bold">
                      {wonder.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-headline-lg text-lg sm:text-xl text-white font-bold uppercase tracking-tight group-hover:text-[#eac331] transition-colors leading-snug">
                    {wonder.title}
                  </h3>

                  {/* Key Metric Highlight (if available) */}
                  {wonder.metric && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono">
                      <Zap className="w-3.5 h-3.5 text-[#eac331]" />
                      <span className="text-[10px] text-white/50 uppercase">{wonder.metric.label}:</span>
                      <span className="text-xs text-white font-bold ml-auto">{wonder.metric.value}</span>
                    </div>
                  )}

                  {/* Detailed Description */}
                  <p className="font-body-md text-xs sm:text-sm text-[#c4c8bd] leading-relaxed">
                    {wonder.description}
                  </p>
                </div>

                {/* Scientific Significance Footer Box */}
                <div className="pt-3 border-t border-white/10 flex flex-col gap-1 bg-black/20 -mx-5 -mb-5 p-4 sm:-mx-6 sm:-mb-6 sm:p-5 rounded-b-xl">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#b3cea7] uppercase tracking-wider font-bold">
                    <Info className="w-3.5 h-3.5" />
                    <span>Scientific Significance</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-white/70 italic leading-relaxed">
                    "{wonder.scientificSignificance}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why this world stands out card */}
        <div className="bg-[#121411] border border-white/10 rounded-xl p-6 relative overflow-hidden flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[#eac331] font-mono text-xs uppercase tracking-widest font-bold">
            <Sparkles className="w-4 h-4" />
            <span>SOLARIS EXOPLANETARY ARCHIVE // KEY DISTINGUISHING SIGNATURES</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-1">
            <div className="p-3 bg-black/30 border border-white/5 rounded-lg">
              <span className="text-[9px] font-mono text-white/40 uppercase">Orbital Period</span>
              <div className="text-sm font-mono font-bold text-white mt-0.5">{currentPlanet.orbit}</div>
            </div>
            <div className="p-3 bg-black/30 border border-white/5 rounded-lg">
              <span className="text-[9px] font-mono text-white/40 uppercase">Surface Gravitational Pull</span>
              <div className="text-sm font-mono font-bold text-[#b3cea7] mt-0.5">{currentPlanet.gravity} m/s²</div>
            </div>
            <div className="p-3 bg-black/30 border border-white/5 rounded-lg">
              <span className="text-[9px] font-mono text-white/40 uppercase">Thermal Gradient Range</span>
              <div className="text-sm font-mono font-bold text-white mt-0.5">{currentPlanet.temp}°C {currentPlanet.tempType}</div>
            </div>
            <div className="p-3 bg-black/30 border border-white/5 rounded-lg">
              <span className="text-[9px] font-mono text-white/40 uppercase">Planetary Mass Load</span>
              <div className="text-sm font-mono font-bold text-[#eac331] mt-0.5">{currentPlanet.massMultiplier || currentPlanet.mass}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
