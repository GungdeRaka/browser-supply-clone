'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Benefits() {
  const logos = [
    { name: 'LemonSqueezy', src: '/images/logos/lemonsqueezy.png' },
    { name: 'PayPal', src: '/images/logos/paypal.png' },
    { name: 'Cal.com', src: '/images/logos/cal.png' },
    { name: 'Stripe', src: '/images/logos/stripe.png' },
    { name: 'Gumroad', src: '/images/logos/gumroad.png' },
  ];

  // Motion variants for container and items
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative w-full flex flex-col pt-12 pb-16">
      
      {/* Background radial glow */}
      <div className="absolute right-[-20%] top-[40%] h-[600px] w-[600px] rounded-full bg-white/[0.02] blur-[120px] pointer-events-none" />
      <div className="absolute left-[-20%] bottom-[20%] h-[500px] w-[500px] rounded-full bg-emerald-500/[0.01] blur-[100px] pointer-events-none" />

      {/* 1. Header (Headline & Subtitle) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center px-6 pb-16 max-w-3xl mx-auto"
      >
        {/* Kicker Tag */}
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-3.5 py-1.5 backdrop-blur-md rounded-full mb-6">
          <span className="text-[10px] font-bold tracking-widest text-zinc-300 uppercase">
            Benefits
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white tracking-tight leading-[1.1] w-full">
          P<span className="italic">r</span>ofess<span className="italic">i</span>o<span className="italic">n</span>al we<span className="italic">b</span>si<span className="italic">t</span>e, li<span className="italic">v</span>e be<span className="italic">f</span>o<span className="italic">r</span>e t<span className="italic">h</span>e w<span className="italic">ee</span>ke<span className="italic">n</span>d
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-sm md:text-base text-zinc-400 font-sans font-light leading-relaxed max-w-xl">
          Go live with a website that&apos;s premium just like your business. No code, no budget, just a few hours.
        </p>
      </motion.div>

      {/* 2. Bento Grid Area */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-150px' }}
        className="relative z-10 grid grid-cols-1 lg:grid-cols-3 border-t border-b border-white/5 divide-y lg:divide-y-0 lg:divide-x divide-white/5"
      >
        {/* Left Column: No Coding required */}
        <motion.div
          variants={itemVariants}
          className="group/card p-8 md:p-10 flex flex-col justify-between gap-10 hover:bg-white/[0.01] transition-all duration-500"
        >
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl md:text-3xl font-serif text-white leading-tight">
              No coding or design experience required
            </h3>
            <p className="text-zinc-400 text-sm md:text-base font-sans font-light leading-relaxed">
              Easily make edits, customize colors, and swap content so you don&apos;t have to start from scratch.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 bg-zinc-900/60 shadow-2xl shadow-black/80 hover:-translate-y-1.5 transition-transform duration-500">
            <video
              src="/videos/no-code-editor.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Middle Column: Convert More + Pricing (Split Vertically) */}
        <div className="flex flex-col divide-y divide-white/5">
          {/* Top Half: Convert More */}
          <motion.div
            variants={itemVariants}
            className="group/card p-8 md:p-10 flex flex-col justify-center gap-6 h-1/2 hover:bg-white/[0.01] transition-all duration-500"
          >
            {/* Logos horizontal flow */}
            <div className="flex flex-wrap items-center gap-3">
              {logos.map((logo) => (
                <div
                  key={logo.name}
                  className="relative w-11 h-11 rounded-xl overflow-hidden border border-white/10 bg-zinc-900/50 flex items-center justify-center p-2 hover:scale-110 hover:border-white/20 transition-all duration-300"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Convert More kicker */}
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-emerald-400 uppercase mt-2">
              <svg
                className="w-3.5 h-3.5 fill-none stroke-current"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
              <span>Convert more</span>
            </div>

            <h3 className="text-xl md:text-2xl font-serif text-white leading-tight">
              Designed to turn web visitors into customers.
            </h3>
          </motion.div>

          {/* Bottom Half: Price Comparison */}
          <motion.div
            variants={itemVariants}
            className="group/card p-8 md:p-10 flex flex-col justify-center gap-6 h-1/2 hover:bg-white/[0.01] transition-all duration-500"
          >
            <h3 className="text-xl md:text-2xl font-serif text-white leading-tight">
              Building a high-quality website shouldn&apos;t cost you a fortune.
            </h3>

            <div className="flex flex-col gap-3">
              {/* Agency card */}
              <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-zinc-950/40">
                <div className="text-xs text-zinc-400 uppercase tracking-wider font-semibold font-sans">
                  Web designer / Agency
                </div>
                <div className="text-sm font-medium text-zinc-300 font-sans">
                  $5,000 – $20,000
                </div>
              </div>

              {/* Framer template card */}
              <div className="relative overflow-hidden flex items-center justify-between p-4 rounded-xl border border-emerald-500/25 bg-emerald-950/10 shadow-lg shadow-emerald-500/5">
                <div className="absolute -right-8 -bottom-8 w-20 h-20 rounded-full bg-emerald-500/10 blur-xl pointer-events-none" />
                <div className="text-xs text-emerald-400 uppercase tracking-wider font-bold font-sans">
                  Framer template
                </div>
                <div className="text-base font-bold text-white font-sans">
                  Starting at $99
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Video Tutorials */}
        <motion.div
          variants={itemVariants}
          className="group/card p-8 md:p-10 flex flex-col justify-between gap-10 hover:bg-white/[0.01] transition-all duration-500"
        >
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 bg-zinc-900/60 shadow-2xl shadow-black/80 hover:-translate-y-1.5 transition-transform duration-500">
            <video
              src="/videos/video-tutorials.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-2xl md:text-3xl font-serif text-white leading-tight">
              Step-by-step video tutorials included
            </h3>
            <p className="text-zinc-400 text-sm md:text-base font-sans font-light leading-relaxed">
              Each template comes with guided tutorials to help you from customization to launch.
            </p>
          </div>
        </motion.div>
      </motion.div>

    </section>
  );
}
