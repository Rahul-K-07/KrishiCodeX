"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/project-data";

export default function ProjectsSection() {
    return (
        <section id="projects" className="min-h-screen bg-white dark:bg-zinc-950 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                        Projects
                    </h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Agricultural intelligence tools for smart farming and decision making
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => {
                        const Icon = project.icon;
                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Link href={`/projects/${project.slug}`} className="block h-full">
                                    <Card className="group h-full hover:shadow-2xl transition-all duration-300 border-zinc-200 dark:border-zinc-800 overflow-hidden cursor-pointer">
                                        <CardHeader>
                                            <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                            </div>
                                            <CardTitle className="text-xl font-bold text-zinc-900 dark:text-white flex items-center justify-between">
                                                {project.title}
                                                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-500 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                                {project.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
