"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full transition-colors duration-300">
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes techFlow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-tech-shimmer {
                    background-size: 200% auto;
                    animation: techFlow 6s linear infinite;
                }
            `}} />

            <div className={`absolute inset-0 h-16 bg-white/70 dark:bg-[#09090b]/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 -z-10 transition-opacity duration-200 ${isOpen ? "opacity-0" : "opacity-100"
                }`} />

            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between relative z-50">

                <Link
                    href="/"
                    className="text-xl md:text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-950 via-blue-600 to-gray-950 dark:from-white dark:via-blue-400 dark:to-white animate-tech-shimmer hover:scale-[1.02] transition-transform duration-300 shrink-0"
                >
                    Suhaib<span className="text-blue-600 dark:text-blue-400">.dev</span>
                </Link>

                <div className="hidden md:flex items-center gap-6">
                    <NavLink href="/">Home</NavLink>
                    <NavLink href="/projects">Projects</NavLink>

                    <ThemeToggle />

                    <Link
                        href="/contact"
                        className="px-5 py-2 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                    >
                        Contact Me
                    </Link>
                </div>

                <div className="flex md:hidden items-center gap-4">
                    <ThemeToggle />

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none p-1.5 rounded-lg transition-colors"
                        aria-label="Toggle Navigation Menu"
                    >
                        {isOpen ? (
                            <svg className="w-6 h-6 transition-transform duration-200 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            <div
                className={`absolute top-0 left-0 w-full bg-white/70 dark:bg-[#09090b]/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex flex-col items-center text-center pt-16 pb-6 px-5 gap-4 shadow-xl transition-all duration-300 ease-in-out md:hidden z-40 ${isOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
            >
                <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 dark:text-gray-300 font-semibold text-base hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 w-full mt-2"
                >
                    Home
                </Link>
                <Link
                    href="/projects"
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 dark:text-gray-300 font-semibold text-base hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1 w-full"
                >
                    Projects
                </Link>
                <Link
                    href="mailto:suhaibq55@gmail.com"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center py-2.5 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md active:scale-[0.98] mt-2"
                >
                    Contact Me
                </Link>
            </div>
        </nav>
    );
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
        href={href}
        className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium text-sm relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 dark:after:bg-blue-400 hover:after:w-full after:transition-all after:duration-300"
    >
        {children}
    </Link>
);

export default Navbar;