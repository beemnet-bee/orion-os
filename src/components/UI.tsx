import { useRef } from 'react';
import { PlanetData } from '../types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface UIProps {
  planets: PlanetData[];
  activePlanet: PlanetData;
  onSelectPlanet: (planet: PlanetData) => void;
  onToggleOrbital: () => void;
}

export default function UI({ planets, activePlanet, onSelectPlanet, onToggleOrbital }: UIProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Animate out
    tl.to([titleRef.current, descRef.current, statsRef.current?.children], {
      opacity: 0,
      x: 30,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.in"
    });

    // Animate in
    tl.to([titleRef.current, descRef.current, statsRef.current?.children], {
      opacity: 1,
      x: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    });

  }, [activePlanet.id]);

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden text-gray-100">
      
      {/* Top Navigation */}
      <nav className="relative z-20 pointer-events-auto flex items-center justify-between px-6 md:px-12 py-6 md:py-8 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="hidden md:flex w-8 h-8 rounded-full bg-white items-center justify-center relative shadow-md">
             <div className="absolute w-2.5 h-2.5 bg-[#00ffcc] rounded-full -top-0.5 -right-0.5 border-2 border-white shadow-sm"></div>
             <div className="w-4 h-4 rounded-full border-[1.5px] border-black flex items-center justify-center">
                 <div className="w-1 h-1 bg-black rounded-full"></div>
             </div>
          </div>
          <div className="text-xl font-bold tracking-[0.3em] uppercase hidden md:block">Orion.os</div>
        </div>
        <div className="flex gap-6 md:gap-10 overflow-x-auto custom-scrollbar px-2 py-4">
          {planets.map((planet) => (
            <button
              key={planet.id}
              onClick={() => onSelectPlanet(planet)}
              className={`text-[11px] uppercase tracking-[0.2em] transition-all whitespace-nowrap \${
                activePlanet.id === planet.id 
                  ? 'font-bold border-b-2 pb-1' 
                  : 'opacity-40 hover:opacity-100 pb-1 border-b-2 border-transparent'
              }`}
              style={activePlanet.id === planet.id ? { color: planet.color, borderColor: planet.color } : {}}
            >
              {planet.name}
            </button>
          ))}
        </div>
        <div className="hidden md:flex w-10 h-10 border border-white/20 rounded-full items-center justify-center">
          <div className="w-1 h-1 bg-white rounded-full"></div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex items-center justify-end px-6 md:px-12 pointer-events-none pb-8 md:pb-0">
        
        {/* Glassmorphism Card */}
        <div ref={contentRef} className="w-full md:w-[420px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative pointer-events-auto overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
          
          <div className="text-[10px] uppercase tracking-[0.4em] font-bold mb-4 flex items-center gap-2" style={{ color: activePlanet.color }}>
             <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activePlanet.color }}></span>
             Target Identified
          </div>
          
          <h1 
            ref={titleRef} 
            className="text-5xl md:text-6xl font-light tracking-tighter mb-6 uppercase drop-shadow-md"
          >
            {activePlanet.name}
          </h1>
          
          <p 
            ref={descRef} 
            className="text-gray-400 text-sm leading-relaxed mb-8"
          >
            {activePlanet.description}
          </p>

          <button 
            onClick={onToggleOrbital}
            className="w-full py-4 bg-transparent border border-white/20 rounded-lg text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white hover:text-black transition-all group"
          >
             Initiate Orbital View
             <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </main>

      {/* Stats Footer */}
      <footer className="relative z-10 bg-black/40 backdrop-blur-md border-t border-white/5 h-auto md:h-32 flex flex-col md:flex-row items-center justify-around px-6 md:px-12 py-6 md:py-0 pointer-events-auto mt-auto gap-6 md:gap-0">
        <div ref={statsRef} className="w-full flex flex-col md:flex-row items-center justify-around gap-6 md:gap-0">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-heading">Rotation Time</span>
            <span className="text-xl font-medium tracking-wide">{activePlanet.stats.rotationTime}</span>
          </div>
          <div className="hidden md:block h-12 w-[1px] bg-white/10"></div>
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-heading">Revolution Time</span>
            <span className="text-xl font-medium tracking-wide">{activePlanet.stats.revolutionTime}</span>
          </div>
          <div className="hidden md:block h-12 w-[1px] bg-white/10"></div>
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-heading">Radius</span>
            <span className="text-xl font-medium tracking-wide">{activePlanet.stats.radius}</span>
          </div>
          <div className="hidden md:block h-12 w-[1px] bg-white/10"></div>
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-heading">Average Temp</span>
            <span className="text-xl font-medium tracking-wide">{activePlanet.stats.averageTemp}</span>
          </div>
        </div>
      </footer>
      
    </div>
  );
}
