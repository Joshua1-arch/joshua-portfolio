"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="w-full max-w-[1200px] px-6 py-12 md:py-24 mx-auto">
            <div className="relative overflow-hidden rounded-xl md:rounded-xl">
                <div
                    className="flex min-h-[520px] flex-col md:flex-row gap-8 bg-cover bg-center bg-no-repeat items-end md:items-center justify-between p-8 md:p-16 border border-slate-200/10"
                    data-alt="Modern abstract dark background with blue glowing highlights"
                    style={{ backgroundImage: 'linear-gradient(rgba(16, 17, 34, 0.6) 0%, rgba(16, 17, 34, 0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCqFoUmQGagR3TXUrj0IicAuihLlsEKAEHxHIimpTI60mzpkGGsJF25f3Mt9Kigf9DfG-UbplUZOwC370Ww1pkYbbZX03P7DxuVLyb145YL6Yt5nnLHiXVuhVzKxfmi-vFQib7dC-NS1PjyEP0YJGi9IyLdLaGEKcaVGXX5UxRzdWEsHsy6UDr31c06BuGxVIQVD5_rElRXBiZSEbg589mBFOlz29tiQk-dsZJZKr5BxQ2nfLwPKevY0UIub4L1KrNAkF902EKiIqjI")' }}
                >
                    <div className="flex flex-col gap-6 max-w-2xl w-full md:w-3/5 z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest">Available for projects</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-gradient-flow animate-float pb-2">
                                Hello, I'm Joshua
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <h2 className="text-xl md:text-2xl font-light text-slate-300 leading-relaxed animate-float" style={{ animationDelay: '1s' }}>
                                Creative Developer & Designer building high-performance digital experiences with a focus on aesthetics and scalability.
                            </h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-wrap gap-4 pt-4"
                        >
                            <Link href="/portfolio" className="flex items-center justify-center gap-2 rounded-full h-14 px-8 bg-primary text-white text-base font-bold transition-all hover:scale-105 active:scale-95 animate-pulse-glow">
                                View My Portfolio
                                <span className="material-symbols-outlined">arrow_downward</span>
                            </Link>
                            <Link href="/about" className="flex items-center justify-center gap-2 rounded-full h-14 px-8 border border-white/20 text-white text-base font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95 group">
                                <span className="hover-underline-reveal">Read About Me</span>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="hidden md:block w-full md:w-2/5 relative h-[400px] lg:h-[500px]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101122] via-transparent to-transparent z-10 opacity-50"></div>
                        <Image
                            src="/images/Josh.png"
                            alt="Joshua"
                            fill
                            className="object-contain object-bottom drop-shadow-2xl animate-float"
                            style={{ animationDelay: '2s' }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
