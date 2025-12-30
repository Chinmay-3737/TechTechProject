import React from 'react';
import techPixelGrid from './assets/Tech.png'; // Import your new pixel image

const TechEcosystemSection = () => {
  return (
    <section className="relative w-full py-20 bg-black text-white overflow-hidden">
      
      {/* --- BACKGROUND PIXELS --- */}
      <div className="absolute inset-0 z-0 opacity-30">
        <img 
          src={techPixelGrid} 
          alt="Tech Pixel Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- SECTION TITLE --- */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-wide">
          Our Tech Ecosystem
        </h2>

        {/* --- TECH CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Web/Frontend */}
          <TechCard title="Web/Frontend">
            <ul className="space-y-2">
              <li><span className="text-cyan-400">•</span> React.js / Next.js</li>
              <li><span className="text-cyan-400">•</span> Vue.js / Nuxt.js</li>
              <li><span className="text-cyan-400">•</span> Angular</li>
              <li><span className="text-cyan-400">•</span> TypeScript</li>
              <li><span className="text-cyan-400">•</span> Tailwind CSS / SCSS</li>
            </ul>
          </TechCard>

          {/* Backend/API */}
          <TechCard title="Backend/API">
            <ul className="space-y-2">
              <li><span className="text-cyan-400">•</span> Node.js / Express</li>
              <li><span className="text-cyan-400">•</span> Python / Django / Flask</li>
              <li><span className="text-cyan-400">•</span> Java / Spring Boot</li>
              <li><span className="text-cyan-400">•</span> GraphQL / REST</li>
              <li><span className="text-cyan-400">•</span> PostgreSQL / MongoDB</li>
            </ul>
          </TechCard>

          {/* Mobile */}
          <TechCard title="Mobile">
            <ul className="space-y-2">
              <li><span className="text-cyan-400">•</span> React Native</li>
              <li><span className="text-cyan-400">•</span> Flutter</li>
              <li><span className="text-cyan-400">•</span> iOS (Swift)</li>
              <li><span className="text-cyan-400">•</span> Android (Kotlin)</li>
            </ul>
          </TechCard>

          {/* Cloud/DevOps */}
          <TechCard title="Cloud/DevOps">
            <ul className="space-y-2">
              <li><span className="text-cyan-400">•</span> AWS / Azure / GCP</li>
              <li><span className="text-cyan-400">•</span> Docker / Kubernetes</li>
              <li><span className="text-cyan-400">•</span> CI/CD Pipelines (GitHub Actions, GitLab CI)</li>
              <li><span className="text-cyan-400">•</span> Terraform / Ansible</li>
            </ul>
          </TechCard>

          {/* AI/ML & Data */}
          <TechCard title="AI/ML & Data">
            <ul className="space-y-2">
              <li><span className="text-cyan-400">•</span> TensorFlow / PyTorch</li>
              <li><span className="text-cyan-400">•</span> Scikit-learn</li>
              <li><span className="text-cyan-400">•</span> Data Pipelines (Airflow, Kafka)</li>
              <li><span className="text-cyan-400">•</span> NLP / Computer Vision</li>
            </ul>
          </TechCard>

          {/* Emerging Tech */}
          <TechCard title="Emerging Tech">
            <ul className="space-y-2">
              <li><span className="text-cyan-400">•</span> Blockchain / Web3</li>
              <li><span className="text-cyan-400">•</span> IoT (Internet of Things)</li>
              <li><span className="text-cyan-400">•</span> AR/VR (Unity, ARCore/ARKit)</li>
            </ul>
          </TechCard>

        </div>

        {/* --- FINAL CTA & FOOTER --- */}
        <div className="mt-32 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-12 leading-tight">
            Let's Create Something<br />
            Extraordinary Together.
          </h2>
          <button className="group bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-bold py-4 px-10 rounded-full inline-flex items-center gap-3 transition-all shadow-lg hover:shadow-cyan-500/50 text-lg mb-20">
            Start Your Project
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 group-hover:translate-x-1 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>

          {/* Footer Links */}
          <ul className="flex justify-center gap-8 text-gray-400 text-sm font-medium mb-8">
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">HOME</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">ABOUT</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">TECHNOLOGIES</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">SERVICES</li>
            <li className="hover:text-cyan-400 cursor-pointer transition-colors">CONTACT US</li>
          </ul>

          {/* Copyright */}
          <p className="text-gray-500 text-xs">
            © 2023 TechTech. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
};

// --- HELPER COMPONENT FOR CARDS ---
const TechCard = ({ title, children }) => (
  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors group relative overflow-hidden">
    <h3 className="text-xl font-bold mb-6 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <div className="text-gray-300 text-sm leading-relaxed relative z-10">
      {children}
    </div>
    {/* Subtle background icon effect */}
    <div className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-cyan-500/10 transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    </div>
  </div>
);

export default TechEcosystemSection;