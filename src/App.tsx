import { useState } from 'react';
import { planets } from './data';
import { PlanetData } from './types';
import PlanetScene from './components/PlanetScene';
import UI from './components/UI';

export default function App() {
  const [activePlanet, setActivePlanet] = useState<PlanetData>(planets[0]);
  const [isOrbitalView, setIsOrbitalView] = useState(false);

  return (
    <div className="relative w-full h-screen bg-[#020204] overflow-hidden font-sans text-white">
      {/* 3D Canvas Background */}
      <div className={`absolute inset-0 z-0 transition-transform duration-1000 ${isOrbitalView ? 'scale-100' : 'scale-[1.02]'}`}>
        <PlanetScene activePlanet={activePlanet} isOrbitalView={isOrbitalView} />
      </div>

      {/* Foreground UI overlay */}
      <div className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-1000 ${isOrbitalView ? 'opacity-0' : 'opacity-100'}`}>
        <UI 
          planets={planets} 
          activePlanet={activePlanet} 
          onSelectPlanet={setActivePlanet} 
          onToggleOrbital={() => setIsOrbitalView(true)}
        />
      </div>
      
      {/* Exit Orbital View Button & HUD */}
      {isOrbitalView && (
        <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between">
          <div className="flex justify-between items-center p-6 md:p-12 animate-in fade-in duration-1000">
            <div className="flex flex-col gap-1">
               <span className="text-[10px] uppercase tracking-[0.4em] text-white/50">System Mode</span>
               <span className="text-sm tracking-widest text-[#00ffcc] uppercase font-bold drop-shadow-[0_0_8px_rgba(0,255,204,0.5)] flex items-center gap-2">
                 <span className="w-2 h-2 bg-[#00ffcc] rounded-full animate-pulse"></span>
                 Orbital Active
               </span>
            </div>
            
            <div className="flex flex-col gap-1 text-right">
               <span className="text-[10px] uppercase tracking-[0.4em] text-white/50">Target Data</span>
               <span className="text-sm tracking-widest uppercase font-bold">{activePlanet.name} :: {activePlanet.stats.radius}</span>
            </div>
          </div>
          
          {/* Bottom Controls / Crosshairs */}
          <div className="relative h-32 w-full flex items-center justify-center pointer-events-auto">
             {/* Decorative Crosshairs */}
             <div className="absolute top-1/2 left-12 w-24 h-[1px] bg-white/20"></div>
             <div className="absolute top-1/2 right-12 w-24 h-[1px] bg-white/20"></div>
             
             <button 
              onClick={() => setIsOrbitalView(false)}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all animate-pulse hover:animate-none flex items-center gap-3 drop-shadow-xl"
             >
               <span className="rotate-180 inline-block">→</span>
               Exit Orbital View
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
