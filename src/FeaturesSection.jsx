import React from 'react';

const FeaturesSection = () => {
  return (
    // --- UPDATED: Inline style with the exact gradient from your screenshot ---
    <section 
      className="relative w-full py-20 text-white overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #095765 0%, #000000 51%, #155965 100%)'
      }}
    >
      
      {/* --- BACKGROUND DIAGONAL PATTERN --- */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                 <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="white" strokeWidth="0.5" fill="none"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
         </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* === PART 1: CORE COMPETENCIES === */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-wide">
          Core Competencies (Our Stack)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <CompetencyCard 
            title="Full-Cycle Web Engineering"
            desc="We move beyond static pages to build living, breathing SaaS platforms and complex web architectures."
            vibe="The Vibe:"
            vibeDesc="High-concurrency web apps, microservices architecture, and robust APIs designed for heavy loads and smooth scaling."
          />
          <CompetencyCard 
            title="Immersive UI/UX Design"
            desc="We don't just design screens; we craft user journeys. Our design philosophy bridges the gap between human psychology and digital interaction."
            vibe="The Vibe:"
            vibeDesc="Design systems, wireframing to high-fidelity prototyping, and friction-free user experiences that drive retention."
          />
          <CompetencyCard 
            title="Cross-Platform Mobile Ecosystems"
            desc="Delivering native-performance apps across iOS and Android from a single, unified code strategy."
            vibe="The Vibe:"
            vibeDesc="Flutter/React Native expertise, seamless device integration, and mobile-first logic ensuring your product lives in your user's pocket."
          />
          <CompetencyCard 
            title="Data-Driven Growth Engines"
            desc="Marketing minus the guesswork. We utilize analytics and algorithmic strategies to position your brand in front of the right eyes."
            vibe="The Vibe:"
            vibeDesc="SEO/SEM optimization, conversion rate optimization (CRO), and targeted social campaigns rooted in data science."
          />
        </div>

        {/* === PART 2: QUOTE & STATS === */}
        <div className="text-center mb-20">
          <p className="text-lg md:text-xl text-gray-300 italic font-light mb-12">
            "We don't just build websites; we build digital legacies that stand the test of time."
          </p>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
            <StatItem number="4500+" label="PROJECTS COMPLETED" />
            <StatItem number="15+" label="YEARS OF EXPERIENCE" />
            <StatItem number="99%" label="CLIENT RETENTION" />
            <StatItem number="30+" label="COUNTRIES SERVED" />
          </div>
        </div>

        {/* === PART 3: WHY US === */}
        <div className="text-center mb-16">
          <h3 className="text-sm font-bold tracking-[0.2em] text-cyan-400 uppercase mb-4">Why Us</h3>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Empowering Success Through<br />
            Patient, High-Impact Solutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <FeatureCard title="Exclusive Teams" desc="Dedicated agile teams tailored to your specific project needs.">
             <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </FeatureCard>

          <FeatureCard title="Security" desc="Enterprise-grade security protocols ensuring your data is safe.">
             <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </FeatureCard>

          <FeatureCard title="Community" desc="Access to a vast network of experts and resources.">
             <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
          </FeatureCard>

          <FeatureCard title="Pricing" desc="Transparent, flexible pricing models that fit your budget.">
             <path strokeLinecap="round" strokeLinejoin="round" d="M15 8.25H9m6 3H9m3 6l-3-6h6a3 3 0 003-3 3 3 0 00-3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </FeatureCard>
        </div>

      </div>
    </section>
  );
};

// --- HELPER COMPONENTS ---

const CompetencyCard = ({ title, desc, vibe, vibeDesc }) => (
  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors group">
    <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-gray-300 text-sm leading-relaxed mb-6">{desc}</p>
    <div>
      <span className="text-cyan-400 font-bold text-sm uppercase tracking-wider block mb-2">{vibe}</span>
      <p className="text-gray-400 text-xs leading-relaxed">{vibeDesc}</p>
    </div>
  </div>
);

const StatItem = ({ number, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-3xl md:text-5xl font-bold text-white mb-2">{number}</span>
    <span className="text-xs text-gray-400 tracking-[0.2em] uppercase">{label}</span>
  </div>
);

const FeatureCard = ({ title, desc, children }) => (
  <div className="bg-gradient-to-br from-gray-800/50 to-black/80 border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-cyan-500/30 transition-all h-64 flex flex-col justify-between">
    <div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
    </div>
    <div className="text-cyan-600/20 group-hover:text-cyan-500/40 transition-colors self-end -mb-4 -mr-4">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24">
        {children}
      </svg>
    </div>
  </div>
);

export default FeaturesSection;