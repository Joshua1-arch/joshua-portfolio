"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <>
            <footer className="w-full flex justify-center py-10 border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark">
                <div className="w-full max-w-[960px] px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-primary font-bold">Joshua</span>
                        <span>© 2024 Portfolio. All rights reserved.</span>
                    </div>
                    <div className="flex gap-8">
                        <Link className="hover:text-primary transition-colors" href="#">Privacy Policy</Link>
                        <Link className="hover:text-primary transition-colors" href="#">Terms of Service</Link>
                    </div>
                    <button className="size-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all" id="scrollToTop">
                        <span className="material-symbols-outlined text-sm">expand_less</span>
                    </button>
                </div>
            </footer>

            {/* FABs for direct contact */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5, staggerChildren: 0.1 }}
                className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4"
            >
                <div className="relative group flex items-center justify-end">
                    <span className="absolute right-16 px-3 py-1 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-lg shadow-xl opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap border border-slate-100 dark:border-slate-800">
                        Chat on WhatsApp
                    </span>
                    <Link
                        href="https://wa.me/1234567890"
                        target="_blank"
                        className="size-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 hover:shadow-[#25D366]/40"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                        {/* Ping effect to draw attention */}
                        <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-[#25D366]"></span>
                        </span>
                    </Link>
                </div>

                <div className="relative group flex items-center justify-end">
                    <span className="absolute right-16 px-3 py-1 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-lg shadow-xl opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap border border-slate-100 dark:border-slate-800">
                        Send an Email
                    </span>
                    <a href="mailto:hello@joshua.com" className="size-14 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 hover:shadow-primary/40 group-hover:rotate-6">
                        <span className="material-symbols-outlined text-3xl">mail</span>
                    </a>
                </div>
            </motion.div>
        </>
    );
}
