"use client";

import { motion } from 'framer-motion';

export default function Philosophy() {
    return (
        <section className="w-full max-w-[1200px] px-6 py-16 mx-auto">
            <div className="flex flex-col gap-12 @container">
                <div className="flex flex-col gap-6 max-w-[800px]">
                    <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-primary text-sm font-bold uppercase tracking-[0.2em]"
                    >
                        Approach
                    </motion.h3>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold leading-tight tracking-tight"
                    >
                        Blending brutalist minimalism with sophisticated animations to create digital experiences that leave a lasting impression.
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: "code", title: "Clean Code", text: "Structured, scalable, and performance-optimized development using React, Tailwind, and Next.js." },
                        { icon: "brush", title: "Creative Design", text: "Aesthetic and functional interfaces that prioritize user experience and brand identity." },
                        { icon: "terminal", title: "Modern Tech", text: "Utilizing the latest industry standards to build future-proof and robust web applications." }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                            className="group flex flex-col gap-6 rounded-xl border border-slate-200/10 dark:border-slate-800 bg-white/5 dark:bg-slate-900/50 p-8 hover:border-primary/50 transition-all"
                        >
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                <span className="material-symbols-outlined">{item.icon}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <h4 className="text-xl font-bold">{item.title}</h4>
                                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{item.text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
