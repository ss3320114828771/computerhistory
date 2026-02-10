"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Timeline', href: '/', color: 'from-fuchsia-600 to-purple-600' },
    { name: 'History', href: '/about', color: 'from-blue-600 to-cyan-500' },
    { name: 'Connect', href: '/contact', color: 'from-orange-500 to-red-600' }
  ];

  return (
    <nav className="fixed w-full z-[100] glass-morphism border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 via-purple-500 to-orange-500 bg-clip-text text-transparent">
          COMP_EVO
        </h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-4">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} 
              className={`px-6 py-2 rounded-xl bg-gradient-to-r ${link.color} text-white font-bold hover:scale-110 hover:-rotate-2 transition-all shadow-lg`}>
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2 bg-white/10 rounded-lg">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu - Ultra Colorful */}
      <div className={`md:hidden absolute w-full transition-all duration-500 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 flex flex-col gap-4 bg-black/90 backdrop-blur-2xl border-b border-white/10">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)}
              className={`w-full p-5 rounded-2xl bg-gradient-to-r ${link.color} text-center text-xl font-black shadow-[0_0_20px_rgba(255,255,255,0.1)]`}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}