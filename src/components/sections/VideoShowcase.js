'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function VideoShowcase() {
    const containerRef = useRef(null);


    const { scrollYProgress } = useScroll({
        target: containerRef,


        offset: ["start end", "end end"]
    });

    const rotateX = useTransform(scrollYProgress, [0, 1], [25, 0]);

    // const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

    const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

    return (

        <section
            ref={containerRef}
            className="relative z-10 pt-5 flex flex-col items-center justify-center mx-auto"
            style={{ perspective: '1200px' }}
        >

            <motion.div
                style={{
                    rotateX,
                    // scale,
                    opacity,
                    transformStyle: "preserve-3d"
                }}

                className=" max-w-full mx-4 overflow-hidden rounded-md border border-white/10 bg-[#111113] shadow-2xl"
            >
                <div className="relative aspect-video w-full bg-zinc-900">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover opacity-90"
                    >
                        <source src="/hero-section-video.mp4" type="video/mp4" />
                        Browser Anda tidak mendukung tag video.
                    </video>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
            </motion.div>
            <div className='grid grid-cols-2 lg:grid-cols-3 w-full border-t border-mauve-800/90 mt-4 '>
                <div className='flex flex-col border-r border-mauve-800/90 items-center justify-center w-full h-40'>
                    <p className='text-4xl text-white font-serif'>6+</p>
                    <span className='text-sm lg:text-base text-mauve-400/90 font-sans mt-3'>Years building sites</span>
                </div>
                {/* <div className=' h-40 md:hidden'/> */}
                <div className='flex lg:hidden flex-col items-center justify-center w-full h-40'>
                    <p className='text-4xl text-white font-serif'>5/5</p>
                    <span className='text-sm lg:text-base text-mauve-400/90 font-sans mt-3'>Template rating</span>
                </div>
                <div className='flex flex-col col-span-2 lg:col-span-1 items-center lg:border-0 border-t border-mauve-800/90 justify-center w-full h-40'>
                    <p className='text-4xl text-white font-serif'>2,000+</p>
                    <span className='text-sm lg:text-base text-mauve-400/90 font-sans mt-3'>Templates sold</span>
                </div>
                <div className='lg:flex hidden flex-col border-l border-mauve-800/90 items-center justify-center  w-full h-40'>
                    <p className='text-4xl text-white font-serif'>5/5</p>
                    <span className='text-sm lg:text-base text-mauve-400/90 font-sans mt-3'>Template rating</span>
                </div>
            </div>

        </section>
    );
}