import React, { useState, useEffect } from "react";
import { Planet } from "../types";
import { planets } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  Scale, 
  Orbit, 
  Thermometer, 
  Compass, 
  Layers, 
  Cpu, 
  Flame,
  SearchCode,
  Sparkles,
  Rocket,
  Sun,
  Activity
} from "lucide-react";

interface PlanetDetailProps {
  planet: Planet;
  onInitiateScan: (slug: string) => void;
  onGoBack: () => void;
  onViewWonders?: (slug: string) => void;
  onViewMissions?: (slug: string) => void;
}

export default function PlanetDetail({ planet, onInitiateScan, onGoBack, onViewWonders, onViewMissions }: PlanetDetailProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState<string>("TGT_LOCK_ACQ");
  const [scanReport, setScanReport] = useState<string[]>([]);
  const [showHotspotDesc, setShowHotspotDesc] = useState<string | null>(null);

  const isSun = planet.slug === "sun";

  // Trigger scanning simulation
  useEffect(() => {
    if (isScanning) {
      setScanProgress(0);
      setScanStatus(isSun ? "SPECTRO-POLARIMETRY ANALYSIS..." : "ANALYZING HELIUM CORES...");
      setScanReport([]);

      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            setScanStatus("SCAN_COMPLETED_SUCCESSFUL");
            
            // Set dynamic analysis results
            if (isSun) {
              setScanReport([
                "Thermonuclear core fusion: 596M TONS He/SEC STEADY",
                `Total solar radiant irradiance: ${(1361 + (Math.random() * 2 - 1)).toFixed(2)} W/m² (1 AU)`,
                "Solar wind velocity at Alfvén critical point: 462 km/s",
                "Photospheric magnetic flux: ACTIVE CYCLE 25 NORMAL"
              ]);
            } else {
              setScanReport([
                `Tectonic structural lattice: ${planet.slug === "mercury" || planet.slug === "mars" ? "COMPACT CRUST" : "SEMI-LIQUID CORE"}`,
                `Thermal flux index: ${(Math.random() * 20 + 4.2).toFixed(2)} W/m²`,
                `Atmospheric ionization: ${planet.atmosComp ? "MAGNETOSPHERIC BOUND" : "NON-COAL_SHIELD"}`,
                `Organic prebiotic compound risk: ${planet.slug === "earth" ? "OPTIMAL LIFE SIGNATURE" : "TRACE OR EMPTY"}`
              ]);
            }
            
            onInitiateScan(planet.slug);
            return 100;
          }
          const next = prev + 5;
          if (next === 25) setScanStatus(isSun ? "MAPPING_HELIOSEISMIC_WAVES" : "FREQUENCY_LOCK");
          if (next === 50) setScanStatus(isSun ? "MEASURING_CORONAL_ALFVEN_LOOPS" : "ION_STRIPPING_FEEDBACK");
          if (next === 75) setScanStatus(isSun ? "QUANTIFYING_PROTON_FUSION_RATES" : "MAPPING_THERMAL_GRADIENTS");
          return next;
        });
      }, 90);

      return () => clearInterval(interval);
    }
  }, [isScanning, planet.slug, isSun, onInitiateScan]);

  // Handle ambient hover coordinate shifting
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setCoords({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="relative w-full h-full text-left bg-[#070806] p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6 md:gap-10 overflow-y-auto no-scrollbar pb-24 md:pb-8">
      
      {/* 3D Planet / Sun Hologram Canvas Area Left */}
      <div className="flex-1 min-h-[420px] md:min-h-0 relative flex items-center justify-center border border-white/5 rounded-xl bg-black/30 backdrop-blur-3xl overflow-hidden p-6 shadow-2xl">
        
        {/* Scanning grid overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:30px_30px]" />

        {/* Floating Reticles and telemetry markers */}
        <div className="absolute top-4 left-4 flex flex-col gap-0.5 text-[#eac331]/80 font-mono text-[9px] pointer-events-none">
          <div className="flex gap-1">
            <div className="w-8 h-1 bg-[#eac331]" />
            <div className="w-2 h-1 bg-[#eac331]/40" />
            <div className="w-1 h-1 bg-[#eac331]/10" />
          </div>
          <div className="mt-1">AZIMUTH_ACQUIRED_{isSun ? "000.0° [SOLAR_CORE]" : "114.2°"}</div>
        </div>

        {/* Dynamic Scan sweep overlay */}
        {isScanning && (
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#eac331]/0 via-[#eac331]/25 to-[#eac331]/0 animate-bounce pointer-events-none z-30" />
        )}

        {/* Celestial Body Sphere with Parallax */}
        <div 
          style={{
            transform: `translate3d(${coords.x}px, ${coords.y}px, 0)`,
            transition: "transform 0.1s ease-out"
          }}
          className={`relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full flex items-center justify-center z-10 ${
            isSun ? "sphere-3d-sun" : "sphere-3d-planet"
          }`}
        >
          {/* Outermost Atmospheric / Corona Pulse Halo */}
          <div 
            style={{ 
              boxShadow: isSun 
                ? "0 0 70px 15px rgba(255,170,0,0.35), 0 0 35px 5px rgba(255,80,0,0.25)" 
                : `0 0 80px 12px ${planet.color}45` 
            }} 
            className="absolute inset-0 rounded-full animate-pulse pointer-events-none" 
          />

          {/* High-Fidelity Celestial Surface Texture Rendering */}
          <img
            src={planet.image}
            alt={planet.altText}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover rounded-full select-none z-10 brightness-110 contrast-105 animate-[spin_200s_linear_infinite] ${
              isSun ? "shadow-[0_0_25px_rgba(255,170,0,0.4)]" : ""
            }`}
          />

          {/* Realistic Sun Coronal Prominences SVG Overlay */}
          {isSun && (
            <svg className="absolute inset-[-15%] w-[130%] h-[130%] pointer-events-none z-25 animate-[spin_80s_linear_infinite_reverse]" viewBox="0 0 100 100">
              <path
                d="M 50 12 Q 62 0 72 16"
                fill="none"
                stroke="#ffaa00"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.75"
                filter="drop-shadow(0 0 3px #ff5500)"
              />
              <path
                d="M 88 50 Q 100 62 85 75"
                fill="none"
                stroke="#ffd043"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
                filter="drop-shadow(0 0 3px #ff8800)"
              />
              <path
                d="M 12 70 Q -2 55 12 40"
                fill="none"
                stroke="#ff7700"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.75"
                filter="drop-shadow(0 0 3px #ffaa00)"
              />
            </svg>
          )}

          {/* Sun 3D Volumetric Plasma Gradient */}
          {isSun && (
            <div
              style={{
                background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.5) 0%, rgba(255,200,50,0.2) 30%, rgba(200,40,0,0.4) 80%, rgba(80,10,0,0.7) 100%)",
              }}
              className="absolute inset-0 rounded-full z-20 pointer-events-none mix-blend-overlay"
            />
          )}

          {/* Planetary 3D Volumetric Terminator & Ambient Shadow */}
          {!isSun && (
            <>
              {/* Radial curvature lighting */}
              <div 
                style={{
                  background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.1) 30%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0.9) 100%)`
                }}
                className="absolute inset-0 rounded-full z-20 pointer-events-none mix-blend-multiply" 
              />
              {/* Convex specular light gleam */}
              <div
                style={{
                  background: "radial-gradient(circle at 28% 28%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.12) 35%, transparent 70%)"
                }}
                className="absolute inset-0 rounded-full z-20 pointer-events-none"
              />
              {/* Atmospheric rim limb glow */}
              <div
                style={{
                  boxShadow: `inset 4px 4px 14px ${planet.color}, inset -5px -5px 14px rgba(0,0,0,0.85)`
                }}
                className="absolute inset-0 rounded-full z-20 pointer-events-none"
              />
            </>
          )}

          {/* Orbit rings for Saturn */}
          {planet.slug === "saturn" && (
            <div 
              style={{ 
                borderColor: `${planet.color}80`,
                background: "radial-gradient(ellipse at center, transparent 45%, rgba(234,195,49,0.3) 50%, rgba(210,165,30,0.6) 65%, transparent 90%)"
              }}
              className="absolute w-[190%] h-[30%] border-2 rounded-full transform rotate-[-15deg] z-20 pointer-events-none shadow-[0_0_20px_rgba(255,224,127,0.2)]" 
            />
          )}

          {/* Interactive hotspot nodes */}
          {planet.hotspots && planet.hotspots.map((h, idx) => (
            <div
              key={idx}
              style={{ top: h.top, left: h.left }}
              className="absolute z-30 group cursor-pointer"
              onMouseEnter={() => setShowHotspotDesc(h.name)}
              onMouseLeave={() => setShowHotspotDesc(null)}
            >
              <div 
                style={{ backgroundColor: planet.color }}
                className="w-3 h-3 rounded-full pulse-ring animate-ping absolute" 
              />
              <div 
                style={{ backgroundColor: planet.color, borderColor: '#fff' }}
                className="w-3 h-3 rounded-full border-2 border-white relative z-10 hover:scale-130 transition-transform shadow-lg" 
              />
              
              {/* Floating hotspot card */}
              <AnimatePresence>
                {showHotspotDesc === h.name && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    style={{ background: "#121411", borderColor: `${planet.color}60` }}
                    className="absolute bottom-7 left-1/2 -translate-x-1/2 w-56 border p-3.5 rounded-lg shadow-2xl backdrop-blur-md z-40 text-left"
                  >
                    <div style={{ color: planet.color }} className="font-mono text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      <span>{h.name}</span>
                    </div>
                    <div className="font-body-md text-xs text-[#c4c8bd] mt-1.5 leading-normal">
                      {h.desc}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* CRT scanline raster overlay */}
          <div className="absolute inset-0 rounded-full z-20 overflow-hidden pointer-events-none bg-gradient-to-b from-white/5 to-black/20">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px]" />
          </div>
        </div>

        {/* Target Reticle frame */}
        <div className="absolute inset-6 border border-white/5 pointer-events-none rounded-lg flex items-center justify-center">
          <div className="absolute w-8 h-[1px] bg-[#eac331]/30 left-0 top-1/2 -translate-y-1/2" />
          <div className="absolute w-8 h-[1px] bg-[#eac331]/30 right-0 top-1/2 -translate-y-1/2" />
          <div className="absolute h-8 h-[1px] bg-[#eac331]/30 top-0 left-1/2 -translate-x-1/2" />
          <div className="absolute h-8 h-[1px] bg-[#eac331]/30 bottom-0 left-1/2 -translate-x-1/2" />
        </div>

        {/* Lower Right tracking marker */}
        <div className="absolute bottom-4 right-4 flex gap-1 items-center text-[#eac331]/80 font-mono text-[9px] pointer-events-none">
          <div className="mr-2">TGT_LOCK_ACQ // {planet.slug.toUpperCase()}</div>
          <div className="w-1 h-1 bg-[#eac331]/20" />
          <div className="w-3 h-1 bg-[#eac331]/50" />
          <div className="w-6 h-1 bg-[#eac331]" />
        </div>
      </div>

      {/* Telemetry Science Panel Right */}
      <div className="w-full md:w-96 lg:w-[440px] flex flex-col gap-5 select-none z-20">
        
        {/* Header telemetry cards */}
        <div className="bg-[#121411]/90 backdrop-blur-md border border-white/10 p-5 rounded-lg relative overflow-hidden flex flex-col gap-2">
          <div 
            style={{ backgroundColor: planet.color }}
            className="absolute top-0 left-0 w-1.5 h-full"
          />
          <div className="flex justify-between items-start">
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-white uppercase tracking-tight font-extrabold m-0 leading-none">
              {planet.name}
            </h1>
            <span style={{ color: planet.color, borderColor: `${planet.color}50` }} className="font-mono text-xs tracking-wider border px-2 py-0.5 rounded uppercase font-bold">
              {planet.id}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-[#eac331] animate-pulse" />
            <span className="font-mono text-[10px] text-[#eac331] uppercase tracking-widest font-bold">
              SYSTEM_MAP_LOCK // {planet.tagline}
            </span>
          </div>
        </div>

        {/* Primary telemetry bento specs config */}
        <div className="grid grid-cols-2 gap-3">
          {/* Mass Card */}
          <div className="bg-[#121411]/70 backdrop-blur-md border border-white/10 p-3.5 rounded-lg flex flex-col justify-between hover:border-white/20 transition-colors">
            <div className="flex items-center gap-1.5 text-white/50 font-mono text-[11px] uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" />
              MASS
            </div>
            <div className="mt-2 text-white font-mono text-base font-bold leading-tight truncate">
              <span>{planet.massMultiplier || planet.mass}</span>
            </div>
          </div>

          {/* Gravity Card */}
          <div className="bg-[#121411]/70 backdrop-blur-md border border-white/10 p-3.5 rounded-lg flex flex-col justify-between hover:border-white/20 transition-colors">
            <div className="flex items-center gap-1.5 text-white/50 font-mono text-[11px] uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              GRAVITY
            </div>
            <div className="mt-2 text-[#b3cea7] font-mono text-base font-bold leading-tight flex items-baseline gap-1">
              <span>{planet.gravity}</span>
              <span className="text-white/50 text-[11px]">m/s²</span>
            </div>
          </div>

          {/* Orbit Card */}
          <div className="bg-[#121411]/70 backdrop-blur-md border border-white/10 p-3.5 rounded-lg flex flex-col justify-between hover:border-white/20 transition-colors">
            <div className="flex items-center gap-1.5 text-white/50 font-mono text-[11px] uppercase tracking-wider">
              <Orbit className="w-3.5 h-3.5" />
              {isSun ? "GALACTIC ORBIT" : "ORBITAL PERIOD"}
            </div>
            <div className="mt-2 text-white font-mono text-base font-bold leading-tight">
              {planet.orbit}
            </div>
          </div>

          {/* Temperature card */}
          <div className={`bg-[#121411]/70 backdrop-blur-md border p-3.5 rounded-lg flex flex-col justify-between hover:border-white/20 transition-colors ${
            isSun || planet.slug === "venus" || planet.slug === "mercury" 
              ? "border-[#ffaa00]/30 shadow-[0_0_15px_rgba(255,170,0,0.05)]" 
              : "border-white/10"
          }`}>
            <div className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
              isSun || planet.slug === "venus" || planet.slug === "mercury" ? "text-[#ffd043]" : "text-white/50"
            }`}>
              <Thermometer className="w-3.5 h-3.5" />
              TEMP {planet.tempType || "(EXTREME)"}
            </div>
            <div className={`mt-2 font-mono text-base font-bold leading-tight ${
              isSun || planet.slug === "venus" || planet.slug === "mercury" ? "text-white" : "text-[#b3cea7]"
            }`}>
              {planet.temp}°C
            </div>
          </div>
        </div>

        {/* Composition Bar */}
        {planet.atmosComp && (
          <div className="bg-[#121411]/50 border border-white/10 rounded-lg p-4 font-mono">
            <div className="flex justify-between items-center text-xs tracking-wider mb-2">
              <span className="text-white/60 uppercase">
                {isSun ? "STELLAR PLASMA COMPOSITION" : "ATMOSPHERE COMPOSITION"}
              </span>
              <span className="text-[#eac331] uppercase">ANALYSIS OPTIMAL</span>
            </div>
            {/* Split composite bar */}
            <div className="h-2.5 w-full bg-white/10 rounded-full flex overflow-hidden">
              {planet.atmosComp.map((item, id) => (
                <div 
                  key={id}
                  style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  title={`${item.name} ${item.percentage}%`}
                />
              ))}
            </div>
            {/* Descriptive stats segments */}
            <div className="flex flex-wrap justify-between gap-2 mt-2 font-mono text-[10px] text-white/50">
              {planet.atmosComp.map((item, id) => (
                <span key={id} className="flex items-center gap-1">
                  <span style={{ backgroundColor: item.color }} className="w-1.5 h-1.5 rounded-full inline-block" />
                  {item.name}: {item.percentage}%
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Specific badged traits configuration */}
        {planet.chips && (
          <div className="flex flex-wrap gap-2">
            {planet.chips.map((c, i) => (
              <span key={i} className="px-2.5 py-1 bg-white/5 border border-white/10 text-white/80 font-mono text-[10px] uppercase rounded">
                {c}
              </span>
            ))}
          </div>
        )}

        {/* Brief Description card */}
        <div className="bg-[#121411]/50 border border-white/10 rounded-lg p-4">
          <p className="font-body-md text-xs sm:text-sm text-[#c4c8bd] leading-relaxed m-0 text-justify">
            {planet.description}
          </p>
        </div>

        {/* Active Scan Results logs */}
        <AnimatePresence>
          {scanReport.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-black/50 border border-[#eac331]/30 p-4 rounded-lg text-xs font-mono text-[#eac331]/90 leading-loose text-left overflow-hidden mt-1"
            >
              <div className="flex items-center gap-2 border-b border-[#eac331]/20 pb-2 mb-2 font-bold uppercase tracking-wider text-white">
                <SearchCode className="w-4 h-4 text-[#eac331]" />
                Live Sensor Telemetry Dump
              </div>
              {scanReport.map((line, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <span className="text-white/40">[{idx + 1}]</span>
                  <span>{line}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation CTAs & Scan Trigger */}
        <div className="mt-auto pt-2 flex flex-col gap-3">
          
          {/* Quick jump to Wonders & Missions */}
          <div className="grid grid-cols-2 gap-2">
            {onViewWonders && (
              <button
                onClick={() => onViewWonders(planet.slug)}
                className="py-2.5 px-3 bg-white/5 border border-white/15 text-[#eac331] hover:bg-[#eac331]/15 rounded-lg font-mono text-[11px] uppercase tracking-wider font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unique Wonders</span>
              </button>
            )}
            {onViewMissions && (
              <button
                onClick={() => onViewMissions(planet.slug)}
                className="py-2.5 px-3 bg-white/5 border border-white/15 text-white/90 hover:bg-white/10 hover:text-white rounded-lg font-mono text-[11px] uppercase tracking-wider font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Missions ({planet.missions?.length || 0})</span>
              </button>
            )}
          </div>
          
          {/* Scanning progress tracker */}
          {isScanning && (
            <div className="flex flex-col gap-1.5 font-mono text-left">
              <div className="flex justify-between text-[11px] text-[#eac331]">
                <span>{scanStatus}</span>
                <span>{scanProgress}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  style={{ width: `${scanProgress}%` }}
                  className="h-full bg-[#eac331] shadow-[0_0_10px_#eac331]" 
                />
              </div>
            </div>
          )}

          <button
            onClick={() => setIsScanning(true)}
            disabled={isScanning}
            className="relative w-full py-3.5 border border-[#eac331] bg-[#eac331]/10 text-[#eac331] hover:bg-[#eac331] hover:text-[#231b00] disabled:opacity-50 font-mono font-bold text-xs sm:text-sm uppercase tracking-widest rounded-lg transition-all duration-300 pointer-events-auto flex items-center justify-center gap-2 group overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-0" />
            <Cpu className={`w-4 h-4 z-10 ${isScanning ? "animate-spin" : "group-hover:animate-pulse"}`} />
            <span className="z-10 relative">
              {isScanning ? "Scrutinizing spectral bands..." : isSun ? "INITIATE HELIOPHYSICS SCAN" : "INITIATE SENSOR SCAN"}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
}
