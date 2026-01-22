"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, BarChart3, Globe, Briefcase } from 'lucide-react';

const Typewriter = () => {
    const lines = [
        "> Loading assets...",
        "> Compiling skills...",
        "> Removing bugs...",
        "> Coffee intake optimized.",
        "> npm install success",
        "> sudo run make-impact",
        "> git commit -m \"changed the world\"",
        "> console.log(\"Hello Friend\")",
        "> Welcome to Joshua's World."
    ];

    const [displayedLines, setDisplayedLines] = useState<string[]>([]);
    const [currentText, setCurrentText] = useState("");
    const [lineIndex, setLineIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [blink, setBlink] = useState(true);

    // Blinking cursor
    useEffect(() => {
        const timeout2 = setInterval(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearInterval(timeout2);
    }, []);

    useEffect(() => {
        if (lineIndex >= lines.length) {
            const timeout = setTimeout(() => {
                setDisplayedLines([]);
                setCurrentText("");
                setCharIndex(0);
                setLineIndex(0);
            }, 3000); // Restart after 3 seconds
            return () => clearTimeout(timeout);
        }

        const currentLine = lines[lineIndex];

        if (charIndex < currentLine.length) {
            const timeout = setTimeout(() => {
                setCurrentText((prev) => prev + currentLine[charIndex]);
                setCharIndex((prev) => prev + 1);
            }, 10 + Math.random() * 20); // FAST typing (10-30ms)
            return () => clearTimeout(timeout);
        } else {
            // Line finished
            const timeout = setTimeout(() => {
                setDisplayedLines((prev) => [...prev, currentLine]);
                setCurrentText("");
                setCharIndex(0);
                setLineIndex((prev) => prev + 1);
            }, 200); // FAST pause (200ms)
            return () => clearTimeout(timeout);
        }
    }, [charIndex, lineIndex, lines]);

    return (
        <div className="flex flex-col font-mono text-xs md:text-sm text-primary">
            {displayedLines.map((line, i) => (
                <div key={i}>{line}</div>
            ))}
            {lineIndex < lines.length && (
                <div>
                    {currentText}
                    <span className={`${blink ? "opacity-100" : "opacity-0"}`}>|</span>
                </div>
            )}
        </div>
    );
};

export default function About() {
    const skills = [
        {
            name: "Front-end",
            icon: Code2,
            description: "Building responsive, interactive, and accessible UIs with modern frameworks."
        },
        {
            name: "Back-end",
            icon: Server,
            description: "Robust server-side logic, API development, and database management."
        },
        {
            name: "Wordpress",
            icon: Globe,
            description: "Custom themes, plugins, and CMS solutions for scalable content sites."
        },
        {
            name: "Data Analysis",
            icon: BarChart3,
            description: "Transforming raw data into actionable insights and visualizations."
        }
    ];

    const experience = [
        { role: "Senior Frontend Developer", company: "TechCorp Solutions", period: "2022 — Present" },
        { role: "Creative Developer", company: "Studio Digital", period: "2020 — 2022" },
        { role: "UI/UX Designer", company: "Freelance", period: "2018 — 2020" }
    ];

    return (
        <section id="about" className="w-full max-w-[1100px] px-6 py-24 mx-auto flex flex-col gap-20">
            {/* Header & Bio */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-6 order-2 md:order-1">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-4"
                    >
                        <div className="flex items-center gap-4">
                            <span className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                                👨‍💻
                            </span>
                            <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                                About Me
                            </h2>
                        </div>
                        <p className="text-xl leading-relaxed text-slate-600 dark:text-slate-300">
                            I'm Joshua, a developer who bridges the gap between <strong className="text-primary">creative design</strong> and <strong className="text-primary">technical engineering</strong>.
                        </p>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            With over 5 years in the industry, I don't just write code—I build digital experiences. I believe that a great application isn't just about functionality; it's about how it feels to touch, click, and interact.
                        </p>
                    </motion.div>
                </div>

                {/* Visual/Image Placeholder or Abstract Shape */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="order-1 md:order-2 relative aspect-square md:aspect-auto md:h-[400px] rounded-3xl overflow-hidden"
                >
                    {/* Terminal / Typewriter Box */}
                    <div className="absolute top-6 left-6 right-6 bottom-6 md:bottom-auto md:h-auto p-6 bg-[#0f111a]/90 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl flex flex-col justify-start items-start">
                        {/* Fake Terminal Header */}
                        <div className="flex gap-2 mb-4 w-full border-b border-white/5 pb-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="font-mono text-xs md:text-sm text-primary w-full">
                            <Typewriter />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Skills Grid */}
            <div className="flex flex-col gap-8">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl font-bold flex items-center gap-2"
                >
                    <span className="w-8 h-1 bg-primary rounded-full"></span>
                    Core Expertise
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                <skill.icon size={24} />
                            </div>
                            <h4 className="font-bold text-lg mb-2">{skill.name}</h4>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                {skill.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>


        </section>
    );
}
