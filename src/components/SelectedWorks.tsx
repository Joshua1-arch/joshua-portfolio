"use client";


import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

export default function SelectedWorks() {
    const projects = [
        {
            title: "Nimelssasouthwestregion",
            category: "Association",
            tech: "HTML, CSS, Javascript",
            description: "Official portal for the Medical Laboratory Students Association, featuring news, events, and student resources.",
            image: "/images/portfolio/Nimelssa.PNG",
            link: "https://nimelssasouthwestregion.com/",
            github: "#"
        },
        {
            title: "Beyond Realms LTD",
            category: "Corporate",
            tech: "Next.js",
            description: "A multi-sector corporate conglomerate website showcasing diverse business divisions in a premium interface.",
            image: "/images/portfolio/beyond-realms.PNG",
            link: "https://www.beyondrealmsltd.com/"
        },
        {
            title: "Grace Unspeakable",
            category: "Book Launch",
            tech: "React",
            description: "An elegant promotional site for the memoir 'Grace Unspeakable', focusing on storytelling and author branding.",
            image: "/images/portfolio/grace-unspeakable.PNG",
            link: "http://graceunspeakablebook.com/"
        }
    ];

    return (
        <section id="portfolio" className="w-full max-w-[1200px] px-6 py-16 mx-auto">
            <div className="flex items-end justify-between mb-12 border-b border-slate-800 pb-8">
                <div className="flex flex-col gap-2">
                    <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-primary text-sm font-bold uppercase tracking-[0.2em]"
                    >
                        Portfolio
                    </motion.h3>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl font-black"
                    >
                        Selected Works
                    </motion.h2>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="group relative overflow-hidden rounded-xl aspect-[4/3] md:aspect-[16/10] bg-slate-900 border border-slate-800 flex flex-col"
                    >
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block relative flex-grow overflow-hidden"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url('${project.image}')` }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                        </a>

                        <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full z-10 pointer-events-none">
                            <div className="flex gap-2 mb-4">
                                <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase rounded-full shadow-lg">{project.category}</span>
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase rounded-full shadow-lg border border-white/10">{project.tech}</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow-md">{project.title}</h3>
                            <p className="text-slate-200 text-sm max-w-sm line-clamp-2 mb-4 drop-shadow-sm">
                                {project.description}
                            </p>
                            <div className="flex items-center gap-4 pointer-events-auto">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-white font-bold text-sm bg-primary px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                                >
                                    <ExternalLink size={16} /> Visit Site
                                </a>
                                {project.github && (
                                    <a
                                        href={project.github as string}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-white font-bold text-sm bg-slate-800/80 backdrop-blur-sm border border-slate-700 px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
                                    >
                                        <Github size={16} /> GitHub
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

        </section>
    );
}
