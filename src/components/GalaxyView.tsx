import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { planets } from "../data";
import { Planet } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  RotateCcw, 
  RotateCw, 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Flame,
  Rocket,
  X,
  Eye,
  Info,
  Maximize2
} from "lucide-react";

interface GalaxyViewProps {
  onSelectPlanet: (slug: string) => void;
  onViewWonders?: (slug: string) => void;
  onViewMissions?: (slug: string) => void;
}

export default function GalaxyView({ onSelectPlanet, onViewWonders, onViewMissions }: GalaxyViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Separate the Sun from orbiting planets
  const sunBody = useMemo(() => planets.find((p) => p.slug === "sun") || planets[0], []);
  const orbitingPlanets = useMemo(() => planets.filter((p) => p.slug !== "sun"), []);

  // Orbit angles for autonomous animation
  const [orbitOffsets, setOrbitOffsets] = useState<Record<string, number>>({});
  
  // USER FIX: Start with NO selected planet (null) so the info card is NOT opened by default.
  // The user explicitly clicks or selects a planet to open its telemetry brief card.
  const [selectedPlanetSlug, setSelectedPlanetSlug] = useState<string | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<Planet | null>(null);
  
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [orbitSpeedMultiplier, setOrbitSpeedMultiplier] = useState<number>(1.0);
  const [utcTime, setUtcTime] = useState("");

  // 3D Viewport interactive rotation states (Yaw and 3D pitch)
  const [rotationZ, setRotationZ] = useState<number>(0); // Horizontal yaw in degrees
  const [tiltX, setTiltX] = useState<number>(64); // Vertical pitch tilt in degrees (20deg to 85deg)
  const [isAutoOrbit, setIsAutoOrbit] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; startZ: number; startX: number }>({
    x: 0,
    y: 0,
    startZ: 0,
    startX: 64,
  });

  // Sync real-time UTC Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(
        `${String(now.getUTCHours()).padStart(2, "0")}:${String(
          now.getUTCMinutes()
        ).padStart(2, "0")}:${String(now.getUTCSeconds()).padStart(2, "0")} UTC`
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Initialize and run orbital physics
  useEffect(() => {
    const initial: Record<string, number> = {};
    orbitingPlanets.forEach((p, idx) => {
      // Natural spacing across orbital ellipse
      initial[p.slug] = (idx * (Math.PI * 2)) / orbitingPlanets.length + 0.38 * idx;
    });
    setOrbitOffsets(initial);

    let animationFrameId: number;
    const animate = () => {
      if (isAutoOrbit) {
        setOrbitOffsets((prev) => {
          const next: Record<string, number> = { ...prev };
          orbitingPlanets.forEach((p) => {
            next[p.slug] = (prev[p.slug] || 0) + (p.speed || 0.005) * 0.45 * orbitSpeedMultiplier;
          });
          return next;
        });
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isAutoOrbit, orbitingPlanets, orbitSpeedMultiplier]);

  // Pointer Drag to Rotate Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (
      (e.target as HTMLElement).closest("button") || 
      (e.target as HTMLElement).closest(".no-canvas-drag") ||
      (e.target as HTMLElement).closest(".planet-interactive") ||
      (e.target as HTMLElement).closest("a")
    ) {
      return;
    }
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startZ: rotationZ,
      startX: tiltX,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    // Horizontal drag changes Yaw (Z-rotation)
    const newZ = (dragStartRef.current.startZ + deltaX * 0.45) % 360;
    // Vertical drag changes Pitch (X-tilt: clamped between 20° and 85°)
    const newTilt = Math.min(85, Math.max(20, dragStartRef.current.startX - deltaY * 0.28));

    setRotationZ(newZ);
    setTiltX(newTilt);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging) {
      setIsDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // Safe fallback
      }
    }
  };

  // Wheel zoom and rotation
  const handleWheel = (e: React.WheelEvent) => {
    if ((e.target as HTMLElement).closest(".no-canvas-drag")) return;
    e.preventDefault();
    if (e.ctrlKey || Math.abs(e.deltaY) > 50) {
      setZoomScale((prev) => Math.min(1.7, Math.max(0.7, prev - e.deltaY * 0.001)));
    } else {
      setRotationZ((prev) => (prev + e.deltaX * 0.35) % 360);
    }
  };

  // Rotate manually by degree steps
  const rotateLeft = () => setRotationZ((prev) => (prev - 25) % 360);
  const rotateRight = () => setRotationZ((prev) => (prev + 25) % 360);
  const resetOrientation = () => {
    setRotationZ(0);
    setTiltX(64);
    setZoomScale(1.0);
  };

  // Focus on a specific planet or the Sun
  const handlePlanetFocus = useCallback((slug: string) => {
    setSelectedPlanetSlug(slug);
    const target = planets.find((p) => p.slug === slug);
    if (target) {
      setHoveredPlanet(target);
    }
    // Scroll carousel to center the selected body
    if (carouselRef.current) {
      const card = carouselRef.current.querySelector(`[data-slug="${slug}"]`) as HTMLElement;
      if (card) {
        card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  }, []);

  // Close the open info card
  const handleCloseInfoCard = () => {
    setSelectedPlanetSlug(null);
  };

  // Cycle to previous / next celestial body
  const handlePrevPlanet = () => {
    const currentIndex = selectedPlanetSlug 
      ? planets.findIndex((p) => p.slug === selectedPlanetSlug)
      : 0;
    const prevIndex = (currentIndex - 1 + planets.length) % planets.length;
    const targetSlug = planets[prevIndex].slug;
    handlePlanetFocus(targetSlug);
  };

  const handleNextPlanet = () => {
    const currentIndex = selectedPlanetSlug 
      ? planets.findIndex((p) => p.slug === selectedPlanetSlug)
      : -1;
    const nextIndex = (currentIndex + 1) % planets.length;
    const targetSlug = planets[nextIndex].slug;
    handlePlanetFocus(targetSlug);
  };

  // Realistic Asteroid Belt Specks generator with depth
  const asteroidParticles = useMemo(() => {
    const particles = [];
    const count = 68;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 7) * 0.12;
      const dist = 325 + (i % 11) * 5.2; // Asteroid belt between Mars (~260px) and Jupiter (~420px)
      const size = 1.8 + (i % 3) * 0.9;
      particles.push({ id: i, angle, dist, size, opacity: 0.35 + (i % 4) * 0.18 });
    }
    return particles;
  }, []);

  // Look up currently selected body for active details (if user explicitly opened one)
  const activeSelectedBody = selectedPlanetSlug 
    ? planets.find((p) => p.slug === selectedPlanetSlug) || null 
    : null;

  return (
    <div
      ref={containerRef}
      id="galaxy-screen"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      style={{ isolation: "isolate", touchAction: "none" }}
      className={`relative w-full h-full min-h-[640px] flex flex-col items-center justify-between overflow-hidden select-none bg-[#050604] ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Background Cosmic Starfield & Atmospheric Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,170,0,0.03)_0%,rgba(13,15,12,0.85)_55%,#050604_100%)]" />
      <div className="absolute inset-0 pointer-events-none opacity-25 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#ffd043_1.5px,transparent_1.5px)] [background-size:72px_72px]" />

      {/* 3D Cosmos Orbital Canvas */}
      <div
        style={{
          perspective: "1400px",
          width: "100%",
          height: "100%",
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-auto"
      >
        {/* Tilting & Rotating 3D Orbital Plane - Expanded to 1300px for a wide, uncrowded layout */}
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tiltX}deg) rotateZ(${rotationZ}deg) scale(${zoomScale})`,
            width: "1300px",
            height: "1300px",
            transition: isDragging ? "none" : "transform 0.18s cubic-bezier(0.2, 0, 0, 1)",
          }}
          className="absolute flex items-center justify-center"
        >
          {/* ========================================================================= */}
          {/* 🌟 3D SPHERICAL VOLUMETRIC SUN (CALM CORONA, CRISP SURFACE TEXTURE)       */}
          {/* ========================================================================= */}
          <div
            style={{
              position: "absolute",
              left: "650px",
              top: "650px",
              transform: `translate(-50%, -50%) rotateZ(-${rotationZ}deg) rotateX(-${tiltX}deg)`,
              transformStyle: "preserve-3d",
              zIndex: selectedPlanetSlug === "sun" ? 45 : 25,
            }}
            className="flex items-center justify-center"
          >
            {/* Subtle Soft Solar Atmospheric Corona (Calm, Not Overblown) */}
            <div className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[radial-gradient(circle,rgba(255,170,0,0.22)_0%,rgba(255,120,0,0.08)_45%,transparent_70%)] pointer-events-none blur-xl" />
            
            {/* Gentle Warm Chromosphere Rim */}
            <div className="absolute w-32 h-32 sm:w-34 sm:h-34 rounded-full border border-[#ffaa00]/40 shadow-[0_0_25px_6px_rgba(255,170,0,0.35)] pointer-events-none" />

            {/* Subtle Solar Flare Prominences (SVG Clean Loops) */}
            <svg className="absolute w-36 h-36 sm:w-42 sm:h-42 pointer-events-none animate-[spin_100s_linear_infinite_reverse]" viewBox="0 0 100 100">
              <path
                d="M 50 14 Q 60 2 70 18"
                fill="none"
                stroke="#ffaa00"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.75"
                filter="drop-shadow(0 0 3px #ff5500)"
              />
              <path
                d="M 86 50 Q 98 62 84 74"
                fill="none"
                stroke="#ffd043"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
                filter="drop-shadow(0 0 3px #ff8800)"
              />
              <path
                d="M 14 68 Q 2 54 14 42"
                fill="none"
                stroke="#ff7700"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.75"
                filter="drop-shadow(0 0 3px #ffaa00)"
              />
            </svg>

            {/* Interactive 3D Volumetric Sun Sphere Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePlanetFocus("sun");
              }}
              onPointerDown={(e) => e.stopPropagation()}
              onDoubleClick={(e) => {
                e.stopPropagation();
                onSelectPlanet("sun");
              }}
              onMouseEnter={() => setHoveredPlanet(sunBody)}
              onMouseLeave={() => {
                if (!isDragging) setHoveredPlanet(null);
              }}
              style={{
                width: "92px",
                height: "92px",
              }}
              className={`rounded-full relative group transition-transform duration-300 hover:scale-110 active:scale-95 border-0 outline-none p-0 overflow-hidden sphere-3d-sun planet-interactive ${
                selectedPlanetSlug === "sun" ? "ring-2 ring-[#ffd043] ring-offset-2 ring-offset-black" : ""
              }`}
            >
              {/* Rotating Realistic Photosphere Texture */}
              <img
                src={sunBody.image}
                alt={sunBody.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full animate-[spin_100s_linear_infinite]"
              />

              {/* 3D Volumetric Spherical Plasma Depth Shading */}
              <div 
                style={{
                  background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.45) 0%, rgba(255,220,50,0.2) 30%, rgba(255,100,0,0.15) 65%, rgba(140,20,0,0.6) 100%)",
                }}
                className="absolute inset-0 rounded-full pointer-events-none mix-blend-overlay" 
              />

              {/* 3D Convex Specular Core Glint */}
              <div 
                style={{
                  background: "radial-gradient(circle at 32% 30%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.1) 30%, transparent 65%)",
                }}
                className="absolute inset-0 rounded-full pointer-events-none" 
              />

              {/* Selection Aura */}
              {selectedPlanetSlug === "sun" && (
                <div className="absolute inset-[-4px] rounded-full border-2 border-[#ffe07f] border-dashed animate-spin pointer-events-none" />
              )}
            </button>

            {/* Sun HUD Nameplate */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                handlePlanetFocus("sun");
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className={`absolute top-[112%] flex flex-col items-center px-2.5 py-0.5 rounded border backdrop-blur-md transition-all duration-200 planet-interactive ${
                selectedPlanetSlug === "sun"
                  ? "bg-[#ffaa00]/25 border-[#ffaa00] text-[#ffd043] scale-105 shadow-[0_0_12px_rgba(255,170,0,0.4)]"
                  : "bg-[#121411]/90 border-white/10 text-white/80 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-1">
                <Flame className="w-2.5 h-2.5 text-[#ffaa00]" />
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold whitespace-nowrap">
                  THE SUN
                </span>
              </div>
              <span className="font-mono text-[8px] text-[#ffd043]/80">
                15M °C // 0.00 AU
              </span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 🌌 ASTEROID BELT (MAIN BELT BETWEEN MARS & JUPITER)                        */}
          {/* ========================================================================= */}
          <div
            style={{
              width: "680px",
              height: "680px",
            }}
            className="absolute rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 border border-white/[0.04]"
          >
            {asteroidParticles.map((ast) => {
              const x = 340 + Math.cos(ast.angle) * (ast.dist * 1.02);
              const y = 340 + Math.sin(ast.angle) * (ast.dist * 1.02);
              return (
                <div
                  key={ast.id}
                  style={{
                    position: "absolute",
                    left: `${x}px`,
                    top: `${y}px`,
                    width: `${ast.size}px`,
                    height: `${ast.size}px`,
                    opacity: ast.opacity,
                    backgroundColor: "#c5c8be",
                    transform: `rotateZ(-${rotationZ}deg) rotateX(-${tiltX}deg)`,
                  }}
                  className="rounded-full shadow-[0_0_2px_#fff]"
                />
              );
            })}
          </div>

          {/* ========================================================================= */}
          {/* 🪐 3D VOLUMETRIC PLANET NODES (WIDE SPACED & CRISP VIVID LIGHTING)         */}
          {/* ========================================================================= */}
          {orbitingPlanets.map((planet) => {
            const angle = orbitOffsets[planet.slug] || 0;
            // Generous, wide orbit radii centered at 650, 650
            const orbitRad = planet.orbitDistance * 0.98;
            const px = 650 + Math.cos(angle) * orbitRad;
            const py = 650 + Math.sin(angle) * orbitRad;
            const isSelected = selectedPlanetSlug === planet.slug;

            // Scaled up planet diameters for rich visual presence & readability
            const planetDiameter = Math.max(30, Math.round(planet.size * 1.95));

            // Light Direction: vector pointing from Sun (at angle) to the Planet
            // Illuminated side faces the Sun with bright clarity
            const sunAngleDeg = ((angle * 180) / Math.PI + 180 + rotationZ) % 360;
            const lightCenterX = 50 + Math.cos((angle + Math.PI)) * 32;
            const lightCenterY = 50 + Math.sin((angle + Math.PI)) * 32;

            return (
              <React.Fragment key={planet.slug}>
                {/* Orbital Concentric Ring */}
                <div
                  style={{
                    width: `${orbitRad * 2}px`,
                    height: `${orbitRad * 2}px`,
                    borderColor: isSelected ? `${planet.color}aa` : "rgba(255, 255, 255, 0.12)",
                    borderWidth: isSelected ? "2px" : "1px",
                  }}
                  className="absolute rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 border-solid transition-colors duration-300"
                />

                {/* Floating 3D Spherical Planet Node */}
                <div
                  style={{
                    position: "absolute",
                    left: `${px}px`,
                    top: `${py}px`,
                    transform: `translate(-50%, -50%) rotateZ(-${rotationZ}deg) rotateX(-${tiltX}deg)`,
                    transformStyle: "preserve-3d",
                    zIndex: isSelected ? 38 : 20,
                  }}
                  className="planet-wrapper flex items-center justify-center pointer-events-auto"
                >
                  {/* 3D Spherical Planet Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlanetFocus(planet.slug);
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      onSelectPlanet(planet.slug);
                    }}
                    onMouseEnter={() => {
                      setHoveredPlanet(planet);
                    }}
                    onMouseLeave={() => {
                      if (!isDragging) {
                        setHoveredPlanet(null);
                      }
                    }}
                    style={{
                      width: `${planetDiameter}px`,
                      height: `${planetDiameter}px`,
                      boxShadow: isSelected
                        ? `0 0 36px ${planet.color}, 0 0 12px #ffffff, inset 0 0 12px rgba(255,255,255,0.7)`
                        : `0 0 20px ${planet.color}70, 0 0 6px ${planet.color}90`,
                    }}
                    className={`rounded-full relative transition-transform duration-300 hover:scale-125 active:scale-95 border-0 outline-none p-0 overflow-visible sphere-3d-planet planet-interactive ${
                      isSelected ? "ring-2 ring-white ring-offset-2 ring-offset-black" : ""
                    }`}
                  >
                    {/* Planet Base Spherical Texture & 3D Lighting */}
                    <div className="w-full h-full rounded-full overflow-hidden relative bg-black">
                      <img
                        src={planet.image}
                        alt={planet.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover select-none brightness-110 contrast-105 animate-[spin_200s_linear_infinite]"
                      />

                      {/* 1. Volumetric 3D Spherical Radial Terminator - Crisp & Clear */}
                      <div
                        style={{
                          background: `radial-gradient(circle at ${lightCenterX}% ${lightCenterY}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 30%, rgba(0,0,0,0.3) 65%, rgba(0,0,0,0.85) 96%)`,
                        }}
                        className="absolute inset-0 rounded-full pointer-events-none mix-blend-multiply"
                      />

                      {/* 2. Directional Sunlit Linear Edge Terminator (Sun-facing day/night curve) */}
                      <div
                        style={{
                          background: `linear-gradient(${sunAngleDeg}deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 35%, rgba(0,0,0,0.4) 75%, rgba(0,0,0,0.9) 100%)`,
                        }}
                        className="absolute inset-0 rounded-full pointer-events-none mix-blend-multiply"
                      />

                      {/* 3. Convex 3D Specular Sun-facing Highlight Gleam */}
                      <div
                        style={{
                          background: `radial-gradient(circle at ${lightCenterX * 0.8 + 10}% ${lightCenterY * 0.8 + 10}%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.15) 35%, transparent 70%)`,
                        }}
                        className="absolute inset-0 rounded-full pointer-events-none"
                      />

                      {/* 4. Vivid Atmospheric Limb Rim Light */}
                      <div
                        style={{
                          boxShadow: `inset 3px 3px 10px ${planet.color}, inset -3px -3px 8px rgba(0,0,0,0.8)`,
                        }}
                        className="absolute inset-0 rounded-full pointer-events-none"
                      />
                    </div>

                    {/* ========================================================= */}
                    {/* 🪐 SATURN 3D MULTI-LAYER CONCENTRIC RINGS */}
                    {/* ========================================================= */}
                    {planet.slug === "saturn" && (
                      <div
                        style={{
                          width: `${planetDiameter * 2.9}px`,
                          height: `${planetDiameter * 0.8}px`,
                          transform: "translate(-50%, -50%) rotate(-18deg)",
                          background: "radial-gradient(ellipse at center, transparent 38%, rgba(234,195,49,0.45) 48%, rgba(210,165,30,0.85) 60%, rgba(40,30,10,0.3) 63%, rgba(234,195,49,0.95) 75%, rgba(180,140,20,0.55) 85%, transparent 92%)",
                          borderRadius: "50%",
                        }}
                        className="absolute left-1/2 top-1/2 pointer-events-none border border-[#eac331]/50 shadow-[0_0_16px_rgba(234,195,49,0.5)]"
                      />
                    )}

                    {/* ========================================================= */}
                    {/* 🪐 URANUS TILTED VERTICAL ICE-GIANT RINGS */}
                    {/* ========================================================= */}
                    {planet.slug === "uranus" && (
                      <div
                        style={{
                          width: `${planetDiameter * 2.2}px`,
                          height: `${planetDiameter * 0.5}px`,
                          transform: "translate(-50%, -50%) rotate(82deg)",
                          border: "2px solid rgba(130,220,240,0.7)",
                          borderRadius: "50%",
                        }}
                        className="absolute left-1/2 top-1/2 pointer-events-none opacity-90 shadow-[0_0_8px_rgba(130,220,240,0.5)]"
                      />
                    )}

                    {/* ========================================================= */}
                    {/* 🌍 EARTH'S MOON (LUNA) 3D ORBITING NODE */}
                    {/* ========================================================= */}
                    {planet.slug === "earth" && (
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "50%",
                          width: `${planetDiameter * 2.1}px`,
                          height: `${planetDiameter * 2.1}px`,
                          transform: "translate(-50%, -50%)",
                        }}
                        className="pointer-events-none"
                      >
                        <div
                          style={{
                            width: "8px",
                            height: "8px",
                            transform: `translate(${Math.cos((angle * 8)) * (planetDiameter * 1.02)}px, ${Math.sin((angle * 8)) * (planetDiameter * 1.02)}px)`,
                          }}
                          className="rounded-full bg-[#e8ece3] shadow-[0_0_8px_#fff,inset_-1px_-1px_2px_#000] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                        />
                      </div>
                    )}

                    {/* Active Target Ring */}
                    {isSelected && (
                      <div
                        style={{ borderColor: planet.color }}
                        className="absolute inset-[-6px] rounded-full border border-dashed animate-spin pointer-events-none"
                      />
                    )}
                  </button>

                  {/* Planet Name & Specs Label */}
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlanetFocus(planet.slug);
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                    className={`absolute top-[125%] flex flex-col items-center px-2 py-0.5 rounded border shadow-lg backdrop-blur-md transition-all duration-200 planet-interactive ${
                      isSelected
                        ? "bg-[#eac331]/25 border-[#eac331] text-[#eac331] scale-105 shadow-[0_0_10px_rgba(234,195,49,0.3)]"
                        : "bg-[#121411]/90 border-white/10 text-white/85 hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold whitespace-nowrap">
                      {planet.name}
                    </span>
                    <span className="font-mono text-[7.5px] text-white/50">
                      {planet.orbit}
                    </span>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🧭 TOP COMMAND HUD OVERLAY */}
      {/* ========================================================================= */}
      <div className="w-full px-4 sm:px-6 pt-4 flex justify-between items-start z-30 pointer-events-none">
        {/* Top Left: Orbit HUD Title & Coordinates */}
        <div className="flex flex-col gap-1 text-left">
          <div className="flex gap-1.5 opacity-90 items-center">
            <div className="w-8 h-1 bg-[#eac331]" />
            <div className="w-3 h-1 bg-[#eac331]/60" />
            <div className="w-1 h-1 bg-[#eac331]/30" />
            <span className="font-mono text-[11px] text-[#eac331] uppercase tracking-widest pl-1 font-bold">
              SOLAR_ORBIT_HUD // 3D HELIOCENTRIC
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] text-white/60">
            <span>YAW: {Math.round((rotationZ % 360 + 360) % 360)}°</span>
            <span>•</span>
            <span>PITCH: {Math.round(tiltX)}°</span>
            <span>•</span>
            <span>ZOOM: {(zoomScale * 100).toFixed(0)}%</span>
            <span>•</span>
            <span className="text-[#b3cea7]">{utcTime}</span>
          </div>
        </div>

        {/* Top Right: 3D Orbit Control Bar (Rotate, Zoom, Speed Multipliers) */}
        <div className="no-canvas-drag flex items-center gap-1.5 bg-[#121411]/90 backdrop-blur-md border border-white/15 p-1.5 rounded-lg shadow-xl pointer-events-auto">
          {/* Rotate Left */}
          <button
            onClick={rotateLeft}
            title="Rotate Orbit Left (-25°)"
            className="w-7 h-7 rounded border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 flex items-center justify-center text-white/70 hover:text-[#eac331] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Auto Orbit Toggle */}
          <button
            onClick={() => setIsAutoOrbit(!isAutoOrbit)}
            title={isAutoOrbit ? "Pause Auto-Orbit" : "Resume Auto-Orbit"}
            className={`w-7 h-7 rounded border flex items-center justify-center transition-colors cursor-pointer ${
              isAutoOrbit 
                ? "bg-[#eac331]/20 border-[#eac331]/50 text-[#eac331]" 
                : "bg-white/5 border-white/5 text-white/40 hover:text-white"
            }`}
          >
            {isAutoOrbit ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          {/* Rotate Right */}
          <button
            onClick={rotateRight}
            title="Rotate Orbit Right (+25°)"
            className="w-7 h-7 rounded border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 flex items-center justify-center text-white/70 hover:text-[#eac331] transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <div className="w-[1px] h-4 bg-white/10 mx-0.5" />

          {/* Zoom Out */}
          <button
            onClick={() => setZoomScale((prev) => Math.max(0.7, prev - 0.15))}
            title="Zoom Out"
            className="w-7 h-7 rounded border border-white/5 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          {/* Zoom In */}
          <button
            onClick={() => setZoomScale((prev) => Math.min(1.7, prev + 0.15))}
            title="Zoom In"
            className="w-7 h-7 rounded border border-white/5 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          {/* Reset Orientation */}
          <button
            onClick={resetOrientation}
            title="Reset View"
            className="px-2 h-7 rounded border border-white/5 bg-white/5 hover:bg-white/10 text-[10px] font-mono text-white/60 hover:text-white uppercase transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🚀 TELEMETRY BRIEF CARD (ONLY OPENED WHEN USER CLICKS A PLANET OR SUN) */}
      {/* ========================================================================= */}
      <div className="w-full flex justify-center z-30 pointer-events-none px-4 mt-auto mb-3">
        <AnimatePresence mode="wait">
          {activeSelectedBody && (
            <motion.div
              key={activeSelectedBody.slug}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="no-canvas-drag pointer-events-auto w-full max-w-xl bg-[#121411]/95 backdrop-blur-xl border border-white/15 p-4 rounded-lg shadow-2xl relative overflow-hidden text-left"
            >
              <div
                style={{ backgroundColor: activeSelectedBody.color }}
                className="absolute top-0 left-0 w-full h-[2.5px]"
              />

              <div className="flex justify-between items-start gap-3">
                <div className="flex items-center gap-3">
                  {/* Miniature 3D sphere icon */}
                  <div 
                    style={{
                      borderColor: activeSelectedBody.color,
                      boxShadow: `0 0 14px ${activeSelectedBody.color}60`
                    }}
                    className="w-10 h-10 rounded-full overflow-hidden border p-0.5 bg-black shrink-0 relative sphere-3d-planet"
                  >
                    <img
                      src={activeSelectedBody.image}
                      alt={activeSelectedBody.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>

                  <div>
                    <h4 className="font-headline-lg text-lg text-white font-bold uppercase tracking-wide flex items-center gap-2">
                      {activeSelectedBody.name}
                      <span 
                        style={{ color: activeSelectedBody.color, borderColor: `${activeSelectedBody.color}40` }}
                        className="font-mono text-[9px] border px-1.5 py-0.5 rounded tracking-normal font-medium"
                      >
                        {activeSelectedBody.classification}
                      </span>
                    </h4>
                    <p className="font-mono text-[10px] text-[#eac331]/80 mt-0.5">
                      {activeSelectedBody.id} // {activeSelectedBody.tagline}
                    </p>
                  </div>
                </div>

                {/* Primary CTAs & Close Button */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectPlanet(activeSelectedBody.slug)}
                    style={{ 
                      backgroundColor: `${activeSelectedBody.color}25`, 
                      borderColor: `${activeSelectedBody.color}60`, 
                      color: activeSelectedBody.color 
                    }}
                    className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase px-3 py-1.5 rounded border hover:brightness-125 transition-all cursor-pointer font-bold"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>System Map</span>
                  </button>

                  {/* Close button to dismiss info card */}
                  <button
                    onClick={handleCloseInfoCard}
                    title="Close Info Card"
                    className="w-7 h-7 rounded bg-white/5 hover:bg-white/15 border border-white/10 text-white/50 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Specs Bento Strip */}
              <div className="grid grid-cols-4 gap-2 mt-3 pt-2 border-t border-white/5">
                <div>
                  <div className="text-[8px] font-mono text-white/50 uppercase tracking-tighter">
                    Mass
                  </div>
                  <div className="text-[11px] font-mono text-white font-semibold truncate">
                    {activeSelectedBody.massMultiplier || activeSelectedBody.mass}
                  </div>
                </div>
                <div>
                  <div className="text-[8px] font-mono text-white/50 uppercase tracking-tighter">
                    Gravity
                  </div>
                  <div className="text-[11px] font-mono text-[#b3cea7] font-semibold">
                    {activeSelectedBody.gravity} m/s²
                  </div>
                </div>
                <div>
                  <div className="text-[8px] font-mono text-white/50 uppercase tracking-tighter">
                    Temp
                  </div>
                  <div className="text-[11px] font-mono text-white font-semibold">
                    {activeSelectedBody.temp}°C
                  </div>
                </div>
                <div>
                  <div className="text-[8px] font-mono text-white/50 uppercase tracking-tighter">
                    Missions
                  </div>
                  <div className="text-[11px] font-mono text-[#eac331] font-semibold">
                    {activeSelectedBody.missions?.length || 0} Logged
                  </div>
                </div>
              </div>

              {/* Quick Jump Links to Wonders & Missions */}
              <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between font-mono text-[10px]">
                <span className="text-white/40">Quick Telemetry Jump:</span>
                <div className="flex items-center gap-3">
                  {onViewWonders && (
                    <button
                      onClick={() => onViewWonders(activeSelectedBody.slug)}
                      className="text-[#eac331] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Explore Wonders ({activeSelectedBody.wonders?.length || 0})</span>
                    </button>
                  )}
                  {onViewMissions && (
                    <button
                      onClick={() => onViewMissions(activeSelectedBody.slug)}
                      className="text-white/80 hover:text-white hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <Rocket className="w-3 h-3" />
                      <span>Missions Archive ({activeSelectedBody.missions?.length || 0})</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ========================================================================= */}
      {/* 🧭 BOTTOM CELESTIAL DECK (SUN + ALL 8 PLANETS) */}
      {/* ========================================================================= */}
      <div className="no-canvas-drag w-full bg-[#0d0f0c]/95 backdrop-blur-md border-t border-white/10 px-3 sm:px-6 py-2.5 z-30 pointer-events-auto">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffaa00] animate-pulse" />
            <span className="font-mono text-[10px] text-white/80 uppercase tracking-wider font-semibold">
              Heliocentric Celestial Deck
            </span>
            <span className="hidden sm:inline-block font-mono text-[9px] text-white/40">
              (Click to Inspect Info Card • Double-Click for Full System Map)
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevPlanet}
              title="Previous Body"
              className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextPlanet}
              title="Next Body"
              className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal scrollable celestial card strip */}
        <div
          ref={carouselRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {planets.map((body, idx) => {
            const isSelected = selectedPlanetSlug === body.slug;
            const isSun = body.slug === "sun";

            return (
              <div
                key={body.slug}
                data-slug={body.slug}
                onClick={() => handlePlanetFocus(body.slug)}
                onDoubleClick={() => onSelectPlanet(body.slug)}
                style={{
                  borderColor: isSelected 
                    ? `${body.color}` 
                    : isSun 
                    ? "rgba(255, 170, 0, 0.3)" 
                    : "rgba(255, 255, 255, 0.08)",
                }}
                className={`flex-shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.08)] scale-102"
                    : isSun
                    ? "bg-[#ffaa00]/10 hover:bg-[#ffaa00]/15"
                    : "bg-[#121411]/70 hover:bg-white/5 hover:border-white/20"
                }`}
              >
                {/* Miniature 3D sphere icon */}
                <div
                  style={{
                    backgroundColor: body.color,
                    boxShadow: `0 0 10px ${body.color}${isSelected ? "90" : "40"}`,
                  }}
                  className="w-6 h-6 rounded-full flex-shrink-0 relative overflow-hidden border border-white/20 sphere-3d-planet"
                >
                  <img
                    src={body.image}
                    alt={body.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-tight">
                      {body.name}
                    </span>
                    <span className="text-[8px] font-mono text-white/40">
                      {isSun ? "STAR" : `0${idx}`}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-white/50 truncate max-w-[100px]">
                    {body.orbit}
                  </span>
                </div>

                {/* Inspect CTA on active selection */}
                {isSelected && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPlanet(body.slug);
                    }}
                    style={{ color: body.color, borderColor: `${body.color}50` }}
                    className="ml-1 px-2 py-1 rounded bg-white/5 border text-[9px] font-mono font-bold uppercase hover:bg-white/10 transition-colors"
                  >
                    Inspect
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
