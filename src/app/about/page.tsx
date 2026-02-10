"use client";

import React from 'react';
import GlassCard from '@/components/GlassCard';

export default function AboutPage() {
  const generations = [
    {
      title: "First Generation",
      step: "1940 - 1956",
      desc: "Characterized by Vacuum Tubes. These computers were enormous, expensive, and consumed massive amounts of electricity. Example: ENIAC.",
      icon: "🧪",
      color: "from-red-600 to-orange-600"
    },
    {
      title: "Second Generation",
      step: "1956 - 1963",
      desc: "The era of Transistors. Smaller, faster, and more energy-efficient. This period saw the development of COBOL and FORTRAN.",
      icon: "📻",
      color: "from-blue-600 to-cyan-500"
    },
    {
      title: "Third Generation",
      step: "1964 - 1971",
      desc: "Integrated Circuits (IC) changed everything. Computers became accessible to a mass audience for the first time via keyboards and monitors.",
      icon: "🔳",
      color: "from-purple-600 to-fuchsia-500"
    },
    {
      title: "Fourth Generation",
      step: "1971 - Present",
      desc: "Microprocessors (VLSI) put thousands of circuits onto a single silicon chip. This led to the birth of the Personal Computer (PC).",
      icon: "💻",
      color: "from-emerald-500 to-teal-400"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-8xl font-black mb-6 perspective-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 bg-clip-text text-transparent">
            THE HISTORY
          </h1>
          <div className="inline-block px-6 py-2 glass-morphism rounded-full border border-cyan-500/30">
            <p className="text-cyan-400 font-mono text-sm tracking-tighter">ARCHIVE_LOG: EVOLUTION_OF_MACHINES</p>
          </div>
        </div>

        {/* Explanatory Note on Evolution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-white">From Abacus to <span className="text-purple-500">AI</span></h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              The evolution of computers is a journey of <strong>miniaturization</strong> and <strong>power</strong>. 
              It began with mechanical aids like the Abacus and evolved into Charles Babbage's visionary 
              "Analytical Engine." However, the true digital revolution started with the transition from 
              physical gears to electronic pulses.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Today, we stand on the brink of the <strong>Fifth Generation</strong>, where Artificial Intelligence 
              and Quantum Computing are redefining the limits of what a machine can "think" and solve.
            </p>
            <div className="flex gap-4">
               <div className="h-1 w-20 bg-cyan-500 rounded-full"></div>
               <div className="h-1 w-10 bg-purple-500 rounded-full"></div>
               <div className="h-1 w-5 bg-orange-500 rounded-full"></div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-[40px] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative glass-morphism p-4 rounded-[40px] border border-white/10 overflow-hidden">
              <img src="/n1.jpeg" alt="Evolution of Tech" className="rounded-[30px] w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>

        

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {generations.map((gen, index) => (
            <GlassCard 
              key={index}
              title={gen.title}
              description={gen.desc}
              icon={gen.icon}
              step={gen.step}
              gradientBorder={gen.color}
            />
          ))}
        </div>

        {/* Technical Specification Section */}
        <div className="mt-24 p-8 md:p-12 glass-morphism rounded-[40px] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl font-black">0101</div>
          <h3 className="text-3xl font-black mb-8 text-white uppercase tracking-widest">Key Innovations</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
             {['Binary Logic', 'Silicon Chips', 'GUI', 'The Internet', 'Neural Nets'].map((tech) => (
               <div key={tech} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors">
                 <span className="text-xs font-mono text-cyan-400">{tech}</span>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
}