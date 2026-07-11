'use client';

import React from 'react';

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-md px-6 py-4">
            <div className="mx-auto flex max-w-7xl items-center justify-between">

                {/* Logo */}
                <div className="flex items-center space-x-2 text-white font-medium tracking-tight cursor-pointer">
                    {/* Icon SVG tiruan logo browser.supply */}
                    <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                    <span className="text-base font-semibold">Browser.supply</span>
                </div>

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center space-x-8">
                    <a href="#templates" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200">
                        Templates
                    </a>
                    <a href="#live-examples" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200">
                        Live examples
                    </a>
                    <a href="#support" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200">
                        Support
                    </a>
                    <a href="#blog" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200">
                        Blog
                    </a>
                </nav>

                {/* Social Icons & CTA Button */}
                <div className="flex items-center space-x-5">
                    {/* Icon X (Twitter) */}
                    <a href="https://x.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>

                    {/* Icon YouTube */}
                    <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                    </a>

                    {/* Button Bundle */}
                    <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white border border-zinc-800 hover:bg-zinc-850 active:scale-98 transition-all duration-200">
                        Bundle
                    </button>
                </div>

            </div>
        </header>
    );
}