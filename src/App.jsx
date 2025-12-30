import React from 'react';

// --- IMPORTS ---
import pixelGrid from './assets/pixel-grid.png'; 
import logo from './assets/logo.png'; 
import InnovatingSection from './InnovationgSection'; 
import FeaturesSection from './FeaturesSection';
// Removed TechEcosystemSection import
import DNAFooterSection from './DNAFooterSection'; 

// --- HEADER COMPONENT ---
const Header = () => {
  return (
    <header className="relative w-full h-auto bg-black overflow-hidden flex flex-col items-center justify-start pt-10 pb-10">
      
      {/* --- BACKGROUND PIXELS --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src={pixelGrid} 
          alt="Pixel Background"  
          className="w-full h-full object-cover opacity-50" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black"></div>
      </div>

      {/* --- NAVBAR --- */}
      <div className="relative z-20 w-11/12 max-w-6xl flex justify-between items-center gap-4">
        <nav className="flex-1 bg-gradient-to-b from-gray-800/50 to-black/80 backdrop-blur-md border border-white/10 rounded-full px-8 py-4 flex justify-between items-center shadow-lg shadow-cyan-500/5">
          <img src={logo} alt="TechTech Logo" className="h-6 md:h-8 w-auto object-contain" />
          <ul className="hidden md:flex gap-8 text-gray-300 text-xs font-bold tracking-widest">
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">HOME</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">ABOUT</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">TECHNOLOGIES</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">SERVICES</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">CONTACT US</li>
          </ul>
        </nav>
        
        <button className="bg-gradient-to-b from-gray-800/50 to-black/80 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full text-white text-xs font-bold tracking-widest hover:border-cyan-500/50 hover:text-cyan-400 transition-all shadow-lg whitespace-nowrap">
          GET IN TOUCH
        </button>
      </div>

      {/* --- HERO SECTION --- */}
      <div className="relative z-10 flex flex-col items-center mt-20 md:mt-32 text-center px-4 mb-20">
        <img src={logo} alt="TechTech Hero Logo" className="w-auto h-24 md:h-40 mb-8 object-contain" />
        <p className="text-gray-500 text-xs tracking-[0.5em] mb-8 font-mono">
          01010100011001010110001101101000
        </p>
        <h2 className="text-white text-2xl md:text-4xl font-bold mb-4 uppercase max-w-3xl">
          Crafting Digital Excellence For Your Business
        </h2>
        <p className="text-gray-400 text-sm md:text-lg font-light">
          Next-Gen Digital Solutions | Enterprise-Grade Engineering | Scalable Ecosystems
        </p>
      </div>

      {/* --- TRANSITION BINARY NUMBERS --- */}
      <div className="relative z-10 w-full text-center mt-auto pt-10">
        <p className="text-white/10 text-xs md:text-sm font-mono tracking-[0.2em] md:tracking-[0.5em] select-none">
          01010100011001010110001101101000 &nbsp;&nbsp; 01010100011001010110001101101000
        </p>
      </div>

    </header>
  );
};

// --- MAIN APP COMPONENT ---
const App = () => {
  return (
    <main className="bg-black min-h-screen">
      <Header />
      <InnovatingSection />
      <FeaturesSection />
      {/* TechEcosystemSection removed as requested */}
      <DNAFooterSection />
    </main>
  );
};

export default App;