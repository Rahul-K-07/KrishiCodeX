"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ScrollExpandMediaProps {
    images: string[];
    title: string;
    subtitle: string;
}

export default function ScrollExpandMedia({ images, title, subtitle }: ScrollExpandMediaProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Transform values for expansion
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.8]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8], [1, 1, 0.5, 0]);
    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

    return (
        <div ref={containerRef} className="relative h-[200vh] w-full bg-gradient-to-b from-emerald-950 via-emerald-900 to-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Background Images with Parallax */}
                <motion.div
                    className="absolute inset-0 grid grid-cols-2 gap-2 p-4"
                    style={{ scale, opacity }}
                >
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            className="relative overflow-hidden rounded-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                        >
                            <img
                                src={image}
                                alt={`Plant ${index + 1}`}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Text Overlay */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4"
                    style={{ opacity: textOpacity, y }}
                >
                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white text-center mb-6 drop-shadow-2xl"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        {title}
                    </motion.h1>
                    <motion.p
                        className="text-xl md:text-2xl lg:text-3xl text-emerald-100 text-center max-w-2xl drop-shadow-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        {subtitle}
                    </motion.p>

                    {/* Scroll Indicator */}
                    <motion.div
                        className="absolute bottom-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                    >
                        <motion.div
                            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                            <div className="w-1 h-2 bg-white rounded-full" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Vignette Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 pointer-events-none" />
            </div>
        </div>
    );
}
