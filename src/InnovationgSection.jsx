import React, { useCallback } from 'react';
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import sphereImage from './assets/image.png'; 

const InnovatingSection = () => {
  // --- PARTICLES INITIALIZATION ---
  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  // --- PARTICLES CONFIGURATION (Networking Effect) ---
  const particlesOptions = {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" }, // Lines grab to mouse on hover
        resize: true,
      },
      modes: {
        grab: { distance: 150, links: { opacity: 1 } },
      },
    },
    particles: {
      color: { value: "#22d3ee" }, // Cyan color for dots
      links: {
        color: "#22d3ee", // Cyan color for lines
        distance: 150,
        enable: true,
        opacity: 0.2, // Subtle line opacity
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "bounce" },
        random: false,
        speed: 0.5, // Slow, subtle movement
        straight: false,
      },
      number: {
        density: { enable: true, area: 800 },
        value: 80, // Number of dots
      },
      opacity: {
        value: 0.5,
      },
      shape: {
        type: "circle",
        size: {
          value: { min: 1, max: 3 },
        },
      },
    },
    detectRetina: true,
  };

  return (
    // --- UPDATED BACKGROUND COLOR (Deep Dark Blue/Black) ---
    <section className="relative w-full py-24 bg-[#010816] overflow-hidden">
      
      {/* --- NEW: TOP LINEAR FADED GRADIENT (From Header/Black to Transparent) --- */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none"></div>

      {/* --- NEW: BOTTOM LINEAR FADED GRADIENT (From Next Section/Teal to Transparent) --- */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#0e7482] via-[#0e7482]/60 to-transparent z-20 pointer-events-none"></div>

      {/* --- NETWORKING PARTICLES BACKGROUND --- */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="absolute inset-0 z-0"
      />

      {/* Subtle radial gradient overlay to darken corners */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#010816_100%)] pointer-events-none"></div>

      <div className="container mx-auto px-4 z-10 relative flex flex-col md:flex-row items-center justify-between gap-16">
        
        {/* --- LEFT COLUMN: Sphere Image --- */}
        <div className="w-full md:w-1/2 flex justify-center relative">
          {/* INTENSIFIED GLOW EFFECT */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-500/20 blur-[120px] rounded-full z-0"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-cyan-400/30 blur-[60px] rounded-full z-0 mix-blend-overlay"></div>
          
          <img 
            src={sphereImage} 
            alt="Innovating Sphere" 
            // Added drop-shadow to make sphere pop from glow
            className="relative z-10 w-full max-w-2xl object-contain animate-pulse drop-shadow-[0_0_50px_rgba(34,211,238,0.2)]" 
          />
        </div>

        {/* --- RIGHT COLUMN: Text & Glass Box --- */}
        <div className="w-full md:w-1/2 text-white">
          <h2 className="text-5xl md:text-7xl font-bold mb-12 leading-tight tracking-tight">
            Innovating<br/>
            the Future of<br/>
            {/* Updated gradient text to match reference brighter cyan */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">Technology</span>
          </h2>

          {/* DARKER GLASSMOPHISM BOX WITH CYAN BORDER GLOW */}
          <div className="bg-[#0a192f]/40 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 md:p-12 relative shadow-[0_0_40px_-10px_rgba(34,211,238,0.15)]">
            <p className="text-gray-300 text-lg leading-relaxed mb-10 font-light">
              Based in the tech hub of Pune, TechTech isn't just a development agency—we are
              your partners in digital transformation. We fuse cutting-edge code with intuitive
              design to build digital legacies that are fast, secure, and infinitely scalable.
            </p>
            
            <div className="flex justify-start">
              <button className="group bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-white font-bold py-4 px-10 rounded-full flex items-center gap-3 transition-all shadow-[0_0_20px_-5px_rgba(34,211,238,0.5)] hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.7)] tracking-wider text-sm">
                READ MORE
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 group-hover:translate-x-2 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InnovatingSection;