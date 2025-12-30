import React from 'react';
import techPixelGrid from './assets/Tech.png'; 
import logo from './assets/logo.png'; 

const DNAFooterSection = () => {
  return (
    // --- UPDATED: Inline style with the exact gradient from your screenshot ---
    <section 
      className="relative w-full pt-20 pb-10 text-white overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #095765 0%, #000000 51%, #155965 100%)'
      }}
    >
      
      {/* --- BACKGROUND PIXELS (Tech.png) --- */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-overlay">
        <img 
          src={techPixelGrid} 
          alt="Tech Pixel Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* === PART 1: OUR DNA === */}
        <div className="text-center mb-12">
          <h2 className="text-xl font-bold tracking-widest uppercase mb-8">Our DNA</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
          <GlassCard title="Agile Squad Model">
            <p className="text-gray-300 text-sm leading-relaxed">
              We believe great software is born from synergy. Our "Exclusive Teams" integrate seamlessly with your vision, operating on agile sprints to deliver rapid iterations.
            </p>
          </GlassCard>

          <GlassCard title="DevSecOps Mindset">
            <p className="text-gray-300 text-sm leading-relaxed">
              Security isn't an afterthought; it's baked into our code. We deploy enterprise-grade security protocols to protect your IP and user data.
            </p>
          </GlassCard>
        </div>

        {/* === PART 2: QUOTE BLOCK === */}
        <div className="max-w-5xl mx-auto mb-24">
          <div className="bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md border border-white/10 rounded-3xl p-10 md:p-16 text-center relative shadow-2xl">
            <h3 className="text-2xl md:text-4xl font-bold leading-tight">
              “We aren't just shipping code; we are building” <br />
              <span className="text-gray-300">the digital infrastructure of tomorrow.</span>
            </h3>
          </div>
        </div>

        {/* === PART 3: CTA & BINARY === */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to deploy your vision?
          </h2>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let's build something <span className="text-cyan-400">scalable.</span>
          </h2>
          <p className="text-white/10 text-xs md:text-sm font-mono tracking-[0.2em] md:tracking-[0.5em] select-none break-all">
            01010100011001010110001101101000 01010100011001010110001101101000
          </p>
        </div>

        {/* === PART 4: FOOTER GRID === */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto mb-20 border-t border-white/5 pt-16">
          <div className="flex flex-col items-start">
            <FooterPill>Company</FooterPill>
            <ul className="space-y-4 text-gray-300 ml-2">
              <FooterLink>Home</FooterLink>
              <FooterLink>About</FooterLink>
              <FooterLink>Technologies</FooterLink>
              <FooterLink>Services</FooterLink>
            </ul>
          </div>

          <div className="flex flex-col items-start">
            <FooterPill>Legal</FooterPill>
            <ul className="space-y-4 text-gray-300 ml-2">
              <FooterLink>Privacy Policy</FooterLink>
              <FooterLink>Terms of Service</FooterLink>
              <FooterLink>Cookie Policy</FooterLink>
              <FooterLink>Careers</FooterLink>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#0f2e35] to-[#05181c] border border-cyan-900/50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-white/5 rounded-full"><IconLocation /></div>
                <p className="text-sm text-gray-300 leading-relaxed">
                  2nd Floor, Dalvi Complex, near Savitribai Phule Garden, Pimple Nilakh, Pune, Maharashtra 411057
                </p>
              </div>
              <div className="flex items-center gap-4">
                 <div className="p-2 bg-white/5 rounded-full"><IconPhone /></div>
                <p className="text-sm text-gray-300">+91 9619555596</p>
              </div>
              <div className="flex items-center gap-4">
                 <div className="p-2 bg-white/5 rounded-full"><IconMail /></div>
                <p className="text-sm text-gray-300">tech@techtech.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* === PART 5: BOTTOM LOGO === */}
        <div className="text-center flex flex-col items-center opacity-80">
          <img src={logo} alt="TechTech Logo" className="h-10 w-auto mb-4 object-contain" />
          <p className="text-cyan-900/50 text-[10px] tracking-[0.3em] font-mono mb-2">
            0101011100010010101110001100101011000110010101100011
          </p>
          <p className="text-gray-600 text-xs">© 2025 TechTech. All Rights Reserved.</p>
        </div>

      </div>
    </section>
  );
};

// --- SUB-COMPONENTS ---
const GlassCard = ({ title, children }) => (
  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
    <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
    {children}
  </div>
);

const FooterPill = ({ children }) => (
  <div className="bg-gradient-to-r from-gray-800 to-black border border-white/10 rounded-full px-8 py-2 mb-6 font-bold text-lg shadow-lg">
    {children}
  </div>
);

const FooterLink = ({ children }) => (
  <li className="hover:text-cyan-400 cursor-pointer transition-colors text-sm font-medium">
    {children}
  </li>
);

// --- ICONS ---
const IconLocation = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);
const IconPhone = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
);
const IconMail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);

export default DNAFooterSection;