"use client";

import { Linkedin, Twitter, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section id="contact" className="w-full max-w-[1000px] px-6 py-24 mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
                <div className="flex flex-col gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-4"
                    >
                        <h2 className="text-4xl md:text-5xl font-black">Let's Connect</h2>
                        <p className="text-slate-500 text-lg">
                            Have a project in mind or just want to chat? Design is a conversation, and I'm ready to listen.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col gap-4"
                    >
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">mail</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold uppercase text-slate-400">Email</span>
                                <a href="mailto:hello@joshua.com" className="font-bold hover:text-primary transition-colors">hello@joshua.com</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">share</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold uppercase text-slate-400">Socials</span>
                                <div className="flex gap-4 text-sm font-bold">
                                    <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
                                        <Linkedin size={20} />
                                    </a>
                                    <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
                                        <Twitter size={20} />
                                    </a>
                                    <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
                                        <Github size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.form
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col gap-4 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl"
                >
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Name</label>
                        <input type="text" className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3 outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</label>
                        <input type="email" className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3 outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</label>
                        <textarea rows={4} className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3 outline-none focus:border-primary transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button type="submit" className="mt-2 w-full bg-primary text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-95">
                        Send Message
                    </button>
                </motion.form>
            </div>
        </section>
    );
}
