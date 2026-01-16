"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
    {
        name: "Nisanth P",
        email: "nisanth872@vidyaacademy.ac.in"
    },
    {
        name: "Rahul K",
        email: "rahulk0777111@gmail.com"
    },
    {
        name: "Rohith M",
        email: "rohithmariyil@gmail.com"
    },
    {
        name: "Arohan A R",
        email: "ararohan@gmail.com"
    },
    {
        name: "Gayathri Vennankot Govind",
        email: "gayathrivennankot@gmail.com"
    }
];

export default function AboutSection() {
    return (
        <section id="about" className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-zinc-900 dark:to-black py-20 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
                        About Us
                    </h2>
                    <p className="text-xl text-zinc-700 dark:text-zinc-300 max-w-4xl mx-auto leading-relaxed">
                        We are a student research group from the Department of Artificial Intelligence & Machine Learning, Vidya Academy of Science & Technology, Thrissur, India, working at the intersection of agriculture, data engineering, and AI-driven decision systems. Our goal is to unlock agronomic knowledge for farmers, researchers, and advisory platforms.
                    </p>
                </motion.div>

                {/* Research Team */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-16"
                >
                    <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-8 text-center">
                        Research Team
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow border-zinc-200 dark:border-zinc-800">
                                    <CardHeader>
                                        <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-white">
                                            {member.name}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <div className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                            <GraduationCap className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                                            <span>Dept. of AIML</span>
                                        </div>
                                        <div className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                                            <span>Vidya Academy of Science & Technology</span>
                                        </div>
                                        <div className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                            <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                                            <a
                                                href={`mailto:${member.email}`}
                                                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors break-all"
                                            >
                                                {member.email}
                                            </a>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Institution */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-12"
                >
                    <Card className="border-zinc-200 dark:border-zinc-800">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
                                Institution
                            </h3>
                            <div className="space-y-2 text-zinc-700 dark:text-zinc-300">
                                <p className="font-semibold text-lg">Vidya Academy of Science & Technology</p>
                                <p>Thalakottukara, Thrissur, Kerala, India</p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* KrishiCodex Project */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="space-y-8"
                >
                    <Card className="border-zinc-200 dark:border-zinc-800">
                        <CardContent className="p-8 space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
                                    Project Background — KrishiCodex
                                </h3>
                                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                    Agricultural extension literature in Kerala contains valuable cultivation knowledge but exists primarily in unstructured PDFs, making it non-searchable and unusable for digital advisory platforms. KrishiCodex converts Package of Practices data from Kerala Agricultural University into a structured, queryable knowledge archive.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                    Technical Approach
                                </h4>
                                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                    A hybrid AI-assisted pipeline using Notebook LLM, ChatGPT, and DeepSeek is used to extract, normalize, and semantically organize agronomic intelligence for digital reuse.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                    Impact
                                </h4>
                                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                    AI-assisted extraction reduces manual labor by over 70% while enhancing consistency and domain coverage. This unlocks agronomic knowledge for decision support systems, advisory chatbots, crop recommendation engines, and future autonomous agricultural agents.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                    Vision
                                </h4>
                                <p className="text-emerald-700 dark:text-emerald-400 leading-relaxed font-medium">
                                    KrishiCodex aims to serve as a canonical knowledge substrate for next-generation agricultural intelligence platforms.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
                {/* Footer Attribution */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-sm text-zinc-400 dark:text-zinc-600">
                        Data partially sourced from Kerala Agricultural University (KAU) Package of Practices. All rights reserved to respective authors and institutions.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
