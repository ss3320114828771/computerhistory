"use client";

import React from 'react';

export default function ContactPage() {
  const socialPlatforms = [
    { name: 'YouTube', color: 'from-red-600 to-red-800', link: '#', icon: '📺' },
    { name: 'WhatsApp', color: 'from-green-500 to-emerald-600', link: '#', icon: '💬' },
    { name: 'Facebook', color: 'from-blue-600 to-indigo-700', link: '#', icon: '👥' },
    { name: 'GitHub', color: 'from-gray-700 to-black', link: '#', icon: '🐙' },
    { name: 'Twitter', color: 'from-sky-400 to-blue-500', link: '#', icon: '🐦' }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-8xl font-black mb-4 perspective-text bg-gradient-to-r from-orange-400 via-white to-cyan-400 bg-clip-text text-transparent uppercase">
            Initialize_Contact
          </h1>
          <p className="text-gray-400 font-mono tracking-widest uppercase text-sm">
            System.Support — Reach out to the Archive
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Glass-Morphism Contact Form */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative glass-morphism p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl">
              <h2 className="text-3xl font-bold mb-8 text-white">Transmission</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyan-400 uppercase">User_Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all text-white" placeholder="Enter Name..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyan-400 uppercase">User_Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all text-white" placeholder="email@domain.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-cyan-400 uppercase">Query_Payload</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all text-white" placeholder="Describe your request..."></textarea>
                </div>
                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-black text-white tracking-widest uppercase hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-cyan-500/20">
                  Send_Packet
                </button>
              </form>
            </div>
          </div>

          {/* Directions and Info */}
          <div className="space-y-8">
            <div className="glass-morphism p-10 rounded-[40px] border border-white/10 relative overflow-hidden h-full">
              <h3 className="text-3xl font-bold mb-6 text-white">Physical_Node</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Visit the <strong>Global Tech Archive</strong>. Our museum is located in the 
                Digital District. Look for the "Poly-Glass" building near the Innovation Hub.
              </p>
              
              {/* Visual Directions Placeholder */}
              <div className="relative rounded-3xl overflow-hidden h-64 border border-white/10 group">
                <img src="/n5.jpeg" alt="Museum Location" className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <p className="text-white font-black text-xl">Sector 7-G, Silicon Valley</p>
                  <p className="text-cyan-400 text-sm font-mono italic">Directions: North of the Mainframe</p>
                </div>
                <div className="absolute top-6 right-6 p-4 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                  📍
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-colored Boxed Buttons (Social Links) */}
        <div className="text-center">
          <h3 className="text-xl font-black mb-10 text-white uppercase tracking-[0.3em]">External_Connections</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {socialPlatforms.map((social) => (
              <a
                key={social.name}
                href={social.link}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-br ${social.color} 
                text-white font-bold transition-all duration-300 hover:scale-110 hover:-rotate-3 active:scale-95
                shadow-xl border border-white/10`}
              >
                <span>{social.icon}</span>
                {social.name}
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}