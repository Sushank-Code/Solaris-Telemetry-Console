import { useState } from "react";
import { planets } from "./data";
import GalaxyView from "./components/GalaxyView";
import PlanetDetail from "./components/PlanetDetail";
import PlanetWonders from "./components/PlanetWonders";
import MissionsExploration from "./components/MissionsExploration";
import { 
  Compass, 
  Map, 
  Sparkles, 
  Rocket
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"galaxy" | "detail" | "wonders" | "missions">("galaxy");
  const [selectedPlanetSlug, setSelectedPlanetSlug] = useState<string>("earth");

  // Lookup currently picked planet
  const activePlanet = planets.find((p) => p.slug === selectedPlanetSlug) || planets[2];

  // Navigation handlers
  const handleSelectPlanetFromGalaxy = (slug: string) => {
    setSelectedPlanetSlug(slug);
    setActiveTab("detail");
  };

  const handleNavigateToWonders = (slug: string) => {
    setSelectedPlanetSlug(slug);
    setActiveTab("wonders");
  };

  const handleNavigateToMissions = (slug: string) => {
    setSelectedPlanetSlug(slug);
    setActiveTab("missions");
  };

  const handleNavigateToDetail = (slug: string) => {
    setSelectedPlanetSlug(slug);
    setActiveTab("detail");
  };

  const handleGoBackToGalaxy = () => {
    setActiveTab("galaxy");
  };

  return (
    <div className="min-h-screen w-full bg-[#070806] text-[#c4c8bd] flex flex-col font-sans select-none overflow-hidden relative">
      
      {/* Micro Grid Ambient Scanlines matching space CRT monitors */}
      <div className="absolute inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,20,17,0)_97%,rgba(0,0,0,0.45)_97%)] bg-[size:100%_4px]" />
      <div className="absolute inset-0 pointer-events-none z-50 bg-gradient-to-br from-white/[0.015] via-transparent to-black/[0.15]" />

      {/* Main Command Header Panel */}
      <header className="h-16 border-b border-white/10 bg-[#0d0f0c] px-4 sm:px-6 flex items-center justify-between z-40 relative">
        <div 
          onClick={handleGoBackToGalaxy}
          className="flex items-center gap-3 cursor-pointer group hover:opacity-90 transition-all select-none"
          title="Return to Home (Galaxy View)"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              handleGoBackToGalaxy();
            }
          }}
        >
          <div className="relative flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border border-[#eac331]/30 flex items-center justify-center bg-[#eac331]/5 group-hover:border-[#eac331]/60 group-hover:bg-[#eac331]/10 transition-colors">
              <Compass className="w-4 h-4 text-[#eac331] animate-[spin_24s_linear_infinite]" />
            </div>
            {/* Blinking light indicating life support online */}
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-black animate-ping" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-headline-lg font-black text-white text-sm uppercase tracking-wider flex items-center gap-1.5 group-hover:text-[#eac331] transition-colors">
              SOLARIS_OS
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-white/50">
          <span className="w-1.5 h-1.5 rounded-full bg-[#eac331]" />
          <span>INTERPLANETARY CARTOGRAPHY & MISSIONS DATABASE</span>
        </div>
      </header>

      {/* Primary Cockpit Frame Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Navigation Sidebar Drawer */}
        <nav className="w-20 hidden md:flex flex-col items-center py-6 border-r border-white/10 bg-[#0d0f0c] gap-6 shrink-0 z-30">
          
          {/* Tab buttons */}
          {(["galaxy", "detail", "wonders", "missions"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                id={`nav-${tab}`}
                className={`w-12 h-12 rounded flex flex-col items-center justify-center gap-1 group transition-all relative outline-none cursor-pointer ${
                  isActive
                    ? "bg-[#eac331]/10 text-[#eac331]"
                    : "text-white/40 hover:text-white hover:bg-white/5"
                }`}
              >
                {/* Visual indicator lines */}
                {isActive && (
                  <span className="absolute left-0 top-1/4 bottom-1/4 w-[2.5px] bg-[#eac331] rounded-r" />
                )}
                
                {tab === "galaxy" && <Compass className="w-4 h-4" />}
                {tab === "detail" && <Map className="w-4 h-4" />}
                {tab === "wonders" && <Sparkles className="w-4 h-4" />}
                {tab === "missions" && <Rocket className="w-4 h-4" />}
                
                <span className="text-[8px] font-mono uppercase tracking-tighter scale-90 group-hover:scale-100 transition-transform">
                  {tab === "galaxy" 
                    ? "G_VIEW" 
                    : tab === "detail" 
                    ? "S_MAP" 
                    : tab === "wonders" 
                    ? "WONDERS" 
                    : "MISSIONS"}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Content Screens Container */}
        <main className="flex-1 min-w-0 bg-[#0d0f0c]/60 relative z-10 overflow-hidden">
          {activeTab === "galaxy" && (
            <GalaxyView 
              onSelectPlanet={handleSelectPlanetFromGalaxy}
              onViewWonders={handleNavigateToWonders}
              onViewMissions={handleNavigateToMissions}
            />
          )}
          {activeTab === "detail" && (
            <PlanetDetail
              planet={activePlanet}
              onInitiateScan={() => {}}
              onGoBack={handleGoBackToGalaxy}
              onViewWonders={handleNavigateToWonders}
              onViewMissions={handleNavigateToMissions}
            />
          )}
          {activeTab === "wonders" && (
            <PlanetWonders
              initialPlanetSlug={selectedPlanetSlug}
              onNavigateToMissions={handleNavigateToMissions}
              onNavigateToDetail={handleNavigateToDetail}
            />
          )}
          {activeTab === "missions" && (
            <MissionsExploration
              initialPlanetSlug={selectedPlanetSlug}
              onNavigateToWonders={handleNavigateToWonders}
              onNavigateToDetail={handleNavigateToDetail}
            />
          )}
        </main>
      </div>

      {/* Bottom Navigation for mobile-only viewport mapping */}
      <footer className="md:hidden h-16 border-t border-white/10 bg-[#0d0f0c] flex items-center justify-around fixed bottom-0 left-0 right-0 z-40 px-2">
        {(["galaxy", "detail", "wonders", "missions"] as const).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded transition-colors outline-none cursor-pointer ${
                isActive ? "text-[#eac331]" : "text-white/40"
              }`}
            >
              {tab === "galaxy" && <Compass className="w-4 h-4" />}
              {tab === "detail" && <Map className="w-4 h-4" />}
              {tab === "wonders" && <Sparkles className="w-4 h-4" />}
              {tab === "missions" && <Rocket className="w-4 h-4" />}
              <span className="text-[9px] font-mono uppercase tracking-wider">
                {tab === "galaxy" 
                  ? "Galaxy" 
                  : tab === "detail" 
                  ? "System" 
                  : tab === "wonders" 
                  ? "Wonders" 
                  : "Missions"}
              </span>
            </button>
          );
        })}
      </footer>
    </div>
  );
}
