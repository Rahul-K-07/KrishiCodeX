"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, ArrowLeft } from "lucide-react";
import { plants } from "@/lib/plant-data";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PlantsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPlants = plants.filter((plant) =>
        plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-zinc-950 dark:to-black">
            {/* Header */}
            <div className="bg-emerald-900 dark:bg-emerald-950 text-white py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <Link href="/">
                        <Button variant="ghost" className="text-white hover:text-emerald-200 mb-6">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Home
                        </Button>
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-4"
                    >
                        All Plants
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-emerald-100"
                    >
                        Explore our complete collection of plant species
                    </motion.p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-md mx-auto mb-12"
                >
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                        <Input
                            type="text"
                            placeholder="Search plants..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-12 text-base"
                        />
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 text-center">
                        Found {filteredPlants.length} plant{filteredPlants.length !== 1 ? 's' : ''}
                    </p>
                </motion.div>

                {/* Plant Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredPlants.map((plant, index) => (
                        <motion.div
                            key={plant.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                            <Link href={`/plants/${plant.id}`}>
                                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-zinc-200 dark:border-zinc-800 h-full">
                                    <div className="aspect-square relative overflow-hidden">
                                        <img
                                            src={plant.imageUrl}
                                            alt={plant.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                    <CardContent className="p-4">
                                        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                            {plant.name}
                                        </h3>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400 italic mb-2">
                                            {plant.scientificName}
                                        </p>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-500 line-clamp-2">
                                            {plant.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* No Results */}
                {filteredPlants.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-xl text-zinc-500 dark:text-zinc-400">
                            No plants found matching "{searchQuery}"
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
