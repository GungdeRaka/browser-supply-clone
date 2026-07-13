import React from 'react';
import Image from 'next/image'; // Pastikan untuk meng-import komponen Image

export default function Hero() {
    return (
        <section className="relative mx-4 md:mx-auto z-10 flex flex-col items-center justify-center pt-20 pb-24 px-4 text-center border-x border-gray-800/90 md:w-1/2 lg:w-4/6 -mt-12">
            
<div className="absolute md:top-[-250px] lg:top-[-450px] lg:left-52 left-1 md:-left-1/2 -translate-x-1/2 md:w-[120vw] w-[200vw] md:h-[120vh] h-[200vh] -z-10 pointer-events-none opacity-80 blur-2xl">
    <Image
        src="/images/bg-decor/silk-white-orange.avif"
        alt="Background Decoration"
        fill // Gunakan fill alih-alih width & height statis untuk background
        priority 
        className="object-cover object-center -rotate-90"
        sizes="100vw"
    />
</div>

            {/* 1. Kicker (Badge) */}
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-3 py-1.5 backdrop-blur-md">
                {/* Icon Framer */}
                <svg
                    className="w-3.5 h-3.5 text-zinc-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
                </svg>
                <span className="text-[11px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
                    Framer Templates
                </span>
            </div>

            {/* 2. Main Heading (H1) */}
            <h1 className="mt-8 text-6xl lg:text-7xl  font-medium tracking-tight text-white leading-[1.05] md:max-w-2/3 lg:max-w-4xl font-serif">
                Webs<i>i</i>te te<i>m</i>pla<i>t</i>es <br />
                d<i>e</i>si<i>g</i>n<i>e</i>d to co<i>n</i>ve<i>r</i>t
            </h1>

            {/* 3. Subheading */}
            <p className="mt-8 max-w-96 text-lg text-zinc-400 leading-relaxed font-sans">
                Launch your online business today using an easy-to-customize Framer website template without writing a single line of code.
            </p>

            {/* 4. CTA Button (dengan efek slot machine) */}
            <button className="group mt-10 inline-flex items-center justify-center rounded-lg w-full bg-white px-8 py-3.5 text-base font-medium text-black transition-all hover:bg-zinc-200 active:scale-95 cursor-pointer">
                <div className="relative flex h-6 items-start overflow-hidden">
                    <div className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-1/2">
                        <span className="flex h-6 items-center">Browse templates</span>
                        <span className="flex h-6 items-center">Browse templates</span>
                    </div>
                </div>
            </button>

        </section>
    );
}