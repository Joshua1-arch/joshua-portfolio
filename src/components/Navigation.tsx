"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useTheme } from "next-themes";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants: Variants = {
        closed: {
            opacity: 0,
            scale: 0.95,
            transition: {
                duration: 0.2,
                ease: "easeInOut"
            }
        },
        open: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.2,
                ease: "easeInOut"
            }
        }
    };

    const linkVariants: Variants = {
        closed: { y: 20, opacity: 0 },
        open: (i: number) => ({
            y: 0,
            opacity: 1,
            transition: {
                delay: i * 0.1,
                duration: 0.4,
                ease: "easeOut"
            }
        })
    };

    // Prevent hydration mismatch
    if (!mounted) {
        return (
            <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-center">
                <div className="glass-nav flex items-center justify-between w-full max-w-[960px] px-6 py-3 rounded-full border border-slate-200/20 dark:border-slate-700/30 shadow-xl relative">
                    <div className="flex items-center gap-3 relative z-50">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="size-8 text-primary transition-transform group-hover:rotate-12">
                                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
                                </svg>
                            </div>
                            <span className="text-xl font-bold tracking-tight">Joshua</span>
                        </Link>
                    </div>
                </div>
            </nav>
        )
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-center">
            <div className="glass-nav flex items-center justify-between w-full max-w-[960px] px-6 py-3 rounded-full border border-slate-200/20 dark:border-slate-700/30 shadow-xl relative">
                <div className="flex items-center gap-3 relative z-50">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="size-8 text-primary transition-transform group-hover:rotate-12">
                            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight">Joshua</span>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <a className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="#portfolio">Portfolio</a>
                    <a className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="#about">About</a>
                    <a className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="#contact">Contact</a>

                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-all"
                    >
                        <span className="material-symbols-outlined text-sm">
                            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                        </span>
                    </button>
                </div>

                <div className="hidden md:block">
                    <a href="#contact" className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 inline-block cursor-pointer">
                        Let's Talk
                    </a>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4 relative z-50">
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                    >
                        <span className="material-symbols-outlined text-sm">
                            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                        </span>
                    </button>
                    <button
                        className="size-10 flex items-center justify-center text-foreground"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined text-3xl">
                            {isOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial="closed"
                            animate="open"
                            exit="closed"
                            variants={menuVariants}
                            className="absolute top-16 right-0 w-full bg-background-light dark:bg-[#101122] border border-slate-200/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl md:hidden overflow-hidden origin-top-right glass-nav"
                        >
                            <div className="flex flex-col gap-6 items-center pt-4">
                                {['Portfolio', 'About', 'Contact'].map((item, i) => (
                                    <motion.div
                                        key={item}
                                        custom={i}
                                        variants={linkVariants}
                                    >
                                        <a
                                            href={`#${item.toLowerCase()}`}
                                            className="text-2xl font-bold hover:text-primary transition-colors cursor-pointer"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {item}
                                        </a>
                                    </motion.div>
                                ))}
                                <motion.div
                                    variants={linkVariants}
                                    custom={3}
                                    className="w-full pt-4"
                                >
                                    <a
                                        href="#contact"
                                        className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl text-lg font-bold flex items-center justify-center transition-all cursor-pointer"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Let's Talk
                                    </a>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
