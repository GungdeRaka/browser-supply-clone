'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function TemplateShowcase() {
  // Array of Objects untuk data template (Skalabel dan mudah di-maintain)
  const templates = [
    { 
      id: 1, 
      title: 'Selene', 
      img: '/images/selene-template.avif',
      category: 'AI SAAS', 
      price: '$129 USD', 
      isNew: true 
    },
    { 
      id: 2, 
      title: 'Zenna', 
      img: '/images/zenna-template.avif',
      category: 'YOGA STUDIO', 
      price: '$129 USD', 
      isNew: false 
    },
    { 
      id: 3, 
      title: 'Traction', 
      category: 'SMMA',
      img: '/images/traction-template.avif', 
      price: '$129 USD', 
      isNew: false 
    },
  ];

  return (
    // Tambahkan 'relative' pada section induk agar bubble oranye tidak keluar jalur
    <section className="relative pt-24 flex flex-col border-x border-mauve-800/90 w-4/6 mx-auto">
      
      
      <div className="absolute left-[-35%] top-[50%] h-[800px] w-[300px] rounded-full bg-linear-30 from-amber-200 to-rose-900 blur-[50px] rotate-18 overflow-hidden opacity-60 pointer-events-none" />

      {/* Bagian Header dengan Animasi Scroll Reveal */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.6, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 px-6 pb-10"
      >
        <div className="max-w-2xl">
          <h2 className="text-5xl md:text-6xl lg:text-[64px] font-serif leading-tight tracking-tight text-white">
            Premium templates <br />
            <span className="italic">built</span> to drive <span className="italic">results</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 font-sans leading-relaxed max-w-xl">
            Pick a template, swap in your content, and go live. Your business website can be up and running this afternoon.
          </p>
        </div>

        {/* Tombol CTA "View all" */}
        <button className="group flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 font-medium text-black transition-all hover:bg-zinc-200 active:scale-95">
          <div className="relative flex h-5 items-start overflow-hidden">
            <div className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1/2">
              <span className="flex h-5 items-center text-sm">View all</span>
              <span className="flex h-5 items-center text-sm">View all</span>
            </div>
          </div>
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </motion.div>

      {/* Grid Area */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 border-t border-white/5 divide-y md:divide-y-0 md:divide-x divide-white/5">
        {templates.map((tpl) => (
          <div 
            key={tpl.id} 
            className="group/box px-8 py-10 transition-colors duration-500 hover:bg-white/2  flex flex-col justify-center gap-8"
          >
            {/* Kontainer Gambar (Terangkat saat hover) */}
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-zinc-800/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-black/50 cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-600 font-sans text-sm">
                <Image 
                  src={tpl.img} 
                  alt={tpl.title} 
                  width={500} 
                  height={500} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Kontainer Teks (Judul, Badge, Kategori, Harga) */}
            <div className="flex flex-col gap-2">
              {/* Baris Judul & Badge */}
              <div className="flex items-center gap-3">
                <h3 className="text-3xl font-serif text-white">{tpl.title}</h3>
                
                {/* Render Badge "NEW" secara kondisional */}
                {tpl.isNew && (
                  <span className="rounded bg-green-900/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-green-500 border border-green-800/50">
                    New
                  </span>
                )}
              </div>
              
              {/* Baris Kategori & Harga */}
              <div className="text-xs font-medium text-zinc-400 tracking-wide uppercase flex items-center">
                {tpl.category} 
                <span className="mx-2.5 text-zinc-600">•</span> 
                {tpl.price}
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}