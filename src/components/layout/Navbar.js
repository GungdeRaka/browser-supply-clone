'use client';

import React from 'react';
import Image from 'next/image';

// Komponen Reusable untuk Animasi Teks Bergulir
const NavItem = ({ label, href }) => {
  return (
    <a href={href} className="group relative flex h-5 items-start overflow-hidden">
      <div className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1/2">
        <span className="flex h-5 items-center text-lg font-medium text-white">{label}</span>
        <span className="flex h-5 items-center text-lg font-medium text-white">{label}</span>
      </div>
    </a>
  );
};

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      
      <div 
        className="absolute inset-0 h-28 pointer-events-none bg-linear-to-b bg-gray-500/5 to-transparent via-transparent backdrop-blur-md"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
        }}
      />

      {/* Kontainer Utama Konten (Relative agar berada di atas efek blur) */}
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-x-15 px-6 pt-4 pb-6">
        
        {/* Logo dengan Animasi Bergulir */}
        <div className="group flex items-center space-x-2 text-white font-medium tracking-tight cursor-pointer">
          <Image 
            src="/images/browser-supply-white-logo.avif" 
            alt="Browser.supply Logo" 
            width={24} 
            height={24} 
            className="w-5 h-5 object-contain"
          />
          <div className="relative flex h-6 items-start overflow-hidden">
            <div className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1/2">
              <span className="flex h-6 items-center text-md font-semibold">Browser.supply</span>
              <span className="flex h-6 items-center text-md font-semibold">Browser.supply</span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavItem label="Templates" href="#templates" />
          <NavItem label="Live examples" href="#live-examples" />
          <NavItem label="Support" href="#support" />
          <NavItem label="Blog" href="#blog" />
        </nav>

        {/* Social Icons & CTA Button */}
        <div className="flex items-center space-x-5">
          <a href="https://x.com" target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white transition-colors duration-300">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white transition-colors duration-300">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>

          {/* Button Bundle dengan Animasi Bergulir */}
          <button className="group flex items-center justify-center rounded-md bg-[#1a1a1a] px-6 py-4 text-md font-semibold text-white hover:bg-[#2a2a2a] active:scale-95 transition-all duration-300">
            <div className="relative flex h-5 items-start overflow-hidden">
              <div className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1/2">
                <span className="flex h-5 items-center">Bundle</span>
                <span className="flex h-5 items-center">Bundle</span>
              </div>
            </div>
          </button>
        </div>

      </div>
    </header>
  );
}