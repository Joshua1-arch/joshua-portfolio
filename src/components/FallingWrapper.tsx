"use client";

import { motion } from "framer-motion";
import React from "react";

export const FallingWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94], // Smooth ease-out
            }}
            className="w-full"
        >
            {children}
        </motion.div>
    );
};
