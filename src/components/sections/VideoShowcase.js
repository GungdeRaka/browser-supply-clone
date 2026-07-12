'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function VideoShowcase() {
    const containerRef = useRef(null);


    const { scrollYProgress } = useScroll({
        target: containerRef,


        offset: ["start end", "center center"]
    });

    const rotateX = useTransform(scrollYProgress, [0, 0.9], [40, 0]);

    // const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

    const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

    return (

        <section
            ref={containerRef}
            className="relative z-10 border-x border-mauve-800/90 w-4/6 pb-20 pt-10 flex flex-col items-center justify-center mx-auto"
            style={{ perspective: '1200px' }}
        >

            <motion.div
                style={{
                    rotateX,
                    // scale,
                    opacity,
                    transformStyle: "preserve-3d"
                }}

                className=" max-w-full mx-4 overflow-hidden rounded-lg border border-white/10 bg-[#111113] shadow-2xl"
            >
                {/* 
          Placeholder Video. 
          Pastikan kamu menaruh file video asli di folder public 
        */}
                <div className="relative aspect-video w-full bg-zinc-900">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover opacity-90"
                    >
                        {/* Ganti src dengan nama file video kamu yang ada di folder public */}
                        <source src="/hero-section-video.mp4" type="video/mp4" />
                        Browser Anda tidak mendukung tag video.
                    </video>

                    {/* Efek gradient overlay (Opsional, untuk menyatu dengan background) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
            </motion.div>
            <hr className='w-screen border border-mauve-800/90 mt-6' />
            <div className='grid grid-cols-3 w-full'>
                <div className='flex flex-col items-center justify-center w-full h-40'>
                    <p className='text-4xl text-white font-serif'>6+</p>
                    <span className='text-base text-mauve-400/90 font-sans mt-3'>Years building sites</span>
                </div>
                <div className='flex flex-col items-center justify-center w-full  border-x border-mauve-800/90 h-40'>
                    <p className='text-4xl text-white font-serif'>2,000+</p>
                    <span className='text-base text-mauve-400/90 font-sans mt-3'>Templates sold</span>
                </div>
                <div className='flex flex-col items-center justify-center w-full h-40'>
                    <p className='text-4xl text-white font-serif'>5/5</p>
                    <span className='text-base text-mauve-400/90 font-sans mt-3'>Template rating</span>
                </div>
            </div>
            <hr className='w-screen border border-mauve-800/90'/>
        </section>
    );
}