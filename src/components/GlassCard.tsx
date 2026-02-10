"use client";

import React from 'react';

interface GlassCardProps {
  title: string;
  description: string;
  icon?: string;
  gradientBorder?: string; // e.g., "from-cyan-500 to-blue-600"
  step?: string; // e.g., "Gen 1" or "1940s"
}

const GlassCard = ({ title, description, icon, gradientBorder, step }: GlassCardProps) => {
  return (
    <div className="group relative transition-all duration-500 perspective-text">
      {/* Dynamic Glow Layer - Animates on hover */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${gradientBorder || 'from-cyan-500 to-purple-600'} rounded-[2rem] blur-xl opacity-20 group-hover:opacity-60 transition duration-500`}></div>
      
      {/* Main Glass Body */}
      <div className="relative h-full glass-morphism p-8 rounded-[2rem] border border-white/10 flex flex-col justify-between 
                      hover:translate-y-[-10px] hover:rotate-x-2 hover:rotate-y-2 transition-all duration-500 ease-out
                      shadow-[20px_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
        
        {/* Background Decorative Element (Scanning Line Effect) */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-full group-hover:translate-y-[500%] transition-all duration-1000 ease-in-out"></div>

        <div>
          <div className="flex justify-between items-start mb-6">
            {/* Tech Icon */}
            <div className={`text-4xl p-3 rounded-2xl bg-gradient-to-br ${gradientBorder || 'from-cyan-500 to-blue-500'} bg-opacity-10 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
              {icon}
            </div>
            
            {/* Generation/Step Badge */}
            {step && (
              <span className="text-[10px] font-mono font-black px-3 py-1 rounded-full border border-white/20 bg-white/5 tracking-tighter text-gray-400">
                {step}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-black mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent uppercase tracking-tight">
            {title}
          </h3>
          
          <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
            {description}
          </p>
        </div>

        {/* Technical "Footer" of the Card */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse delay-75"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse delay-150"></div>
          </div>
          <span className="text-[9px] font-mono text-white/30 tracking-[0.2em] uppercase">Tech_Evolution_v3</span>
        </div>
      </div>
    </div>
  );
};

export default GlassCard;