"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Leaf, Search } from "lucide-react";

export default function AdvancedSearch() {
    return (
        <section id="advanced-search" className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950 py-20 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 mb-6">
                        <Search className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                        Advanced Identification
                    </h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Answer questions to identify unknown plants
                    </p>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-8">
                        <div className="space-y-6">
                            {/* Leaf Shape */}
                            <div className="space-y-2">
                                <Label htmlFor="leaf-shape" className="text-base font-medium">
                                    Leaf Shape
                                </Label>
                                <Select>
                                    <SelectTrigger id="leaf-shape" className="h-12">
                                        <SelectValue placeholder="Select leaf shape" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="oval">Oval</SelectItem>
                                        <SelectItem value="linear">Linear</SelectItem>
                                        <SelectItem value="heart">Heart-shaped</SelectItem>
                                        <SelectItem value="lobed">Lobed</SelectItem>
                                        <SelectItem value="compound">Compound</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Flower Color */}
                            <div className="space-y-2">
                                <Label htmlFor="flower-color" className="text-base font-medium">
                                    Flower Color
                                </Label>
                                <Select>
                                    <SelectTrigger id="flower-color" className="h-12">
                                        <SelectValue placeholder="Select flower color" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="white">White</SelectItem>
                                        <SelectItem value="yellow">Yellow</SelectItem>
                                        <SelectItem value="red">Red</SelectItem>
                                        <SelectItem value="pink">Pink</SelectItem>
                                        <SelectItem value="purple">Purple</SelectItem>
                                        <SelectItem value="blue">Blue</SelectItem>
                                        <SelectItem value="orange">Orange</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Plant Type */}
                            <div className="space-y-2">
                                <Label htmlFor="plant-type" className="text-base font-medium">
                                    Plant Type
                                </Label>
                                <Select>
                                    <SelectTrigger id="plant-type" className="h-12">
                                        <SelectValue placeholder="Select plant type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="tree">Tree</SelectItem>
                                        <SelectItem value="shrub">Shrub</SelectItem>
                                        <SelectItem value="herb">Herb</SelectItem>
                                        <SelectItem value="vine">Vine</SelectItem>
                                        <SelectItem value="grass">Grass</SelectItem>
                                        <SelectItem value="succulent">Succulent</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Habitat */}
                            <div className="space-y-2">
                                <Label htmlFor="habitat" className="text-base font-medium">
                                    Habitat
                                </Label>
                                <Select>
                                    <SelectTrigger id="habitat" className="h-12">
                                        <SelectValue placeholder="Select habitat" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="tropical">Tropical</SelectItem>
                                        <SelectItem value="subtropical">Subtropical</SelectItem>
                                        <SelectItem value="temperate">Temperate</SelectItem>
                                        <SelectItem value="arid">Arid/Desert</SelectItem>
                                        <SelectItem value="aquatic">Aquatic</SelectItem>
                                        <SelectItem value="mountainous">Mountainous</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Submit Button */}
                            <Button className="w-full h-12 text-base bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-600">
                                <Leaf className="w-5 h-5 mr-2" />
                                Identify Plant
                            </Button>
                        </div>
                    </div>

                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg border border-emerald-200 dark:border-emerald-800"
                    >
                        <p className="text-sm text-emerald-800 dark:text-emerald-200">
                            <strong>Tip:</strong> Select as many characteristics as you can identify to get the most accurate results.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
