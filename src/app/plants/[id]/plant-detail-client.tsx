"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { Plant } from "@/lib/plant-data";
import { Button } from "@/components/ui/button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

interface PlantDetailClientProps {
    plant: Plant;
}

export default function PlantDetailClient({ plant }: PlantDetailClientProps) {
    // Configuration for the hierarchical attributes
    // In a real app, this data would come from the plant object. 
    // Creating a mapping structure here with example values as requested.
    const attributeCategories = [
        {
            category: "Identification",
            attributes: [
                { label: "Crop Common Name", value: plant.name, tooltip: "The generally accepted common name for the crop." },
                { label: "Scientific Name", value: plant.scientificName, tooltip: "The formal binomial nomenclature." },
                { label: "Family Name", value: "Lamiaceae (Example)", tooltip: "The botanical family to which the crop belongs." },
                { label: "Alternate Name", value: "Holy Basil (Example)", tooltip: "Other local or regional names." },
                { label: "Crop Category", value: "Medicinal / Herb", tooltip: "Classification based on usage (e.g., Cereal, Pulse, Medicinal)." },
                { label: "Purpose", value: "Ayurvedic Medicine, Tea", tooltip: "The primary economic or subsistence use." }
            ]
        },
        {
            category: "Ecology & Climate",
            attributes: [
                { label: "Agro Ecological Suitability", value: plant.habitat, tooltip: "Regions or zones where the crop grows best." },
                { label: "Rainfall Annual Range", value: "600 - 1000 mm", tooltip: "Required annual precipitation in millimeters." },
                { label: "Temperature Range Celsius", value: "20°C - 35°C", tooltip: "Optimal temperature range for growth." },
                { label: "Day Length Requirement", value: "Short Day", tooltip: "Photoperiod sensitivity (Short/Long/Day Neutral)." },
                { label: "Altitude Range MSL", value: "0 - 1000m", tooltip: "Suitable elevation range above mean sea level." },
                { label: "Cold Tolerance", value: "Low", tooltip: "Ability to withstand low temperatures or frost." }
            ]
        },
        {
            category: "Soil & Land",
            attributes: [
                { label: "Soil Classification", value: "Red Loam / Sandy Loam", tooltip: "Type of soil best suited for the crop." },
                { label: "Soil Texture", value: "Well-drained, friable", tooltip: "Physical composition of the soil (sand, silt, clay)." },
                { label: "Soil pH Range", value: "6.0 - 7.5", tooltip: "Optimal soil acidity/alkalinity range." },
                { label: "Soil Optimal Conditions", value: "High organic matter", tooltip: "Specific soil conditions for maximum yield." },
                { label: "Waterlogging Tolerance", value: "Susceptible", tooltip: "Ability to survive in water-saturated soil." },
                { label: "Field Preparation Details", value: "Plough 2-3 times, fine tilth", tooltip: "Steps to prepare the land before sowing/planting." }
            ]
        },
        {
            category: "Propagation",
            attributes: [
                { label: "Propagation Method", value: "Seed / Stem Cuttings", tooltip: "How the plant is reproduced (Seeds, Vegetative)." },
                { label: "Nursery Care", value: "Shade regulation required", tooltip: "Care instructions for young saplings/seedlings." },
                { label: "Planting Spacing", value: "45cm x 30cm", tooltip: "Recommended distance between plants and rows." },
                { label: "Planting Instructions", value: "Sow at 1-2cm depth", tooltip: "Specific guidelines for sowing or transplanting." },
                { label: "Rooting Hormone", value: "IBA 500ppm (Optional)", tooltip: "Growth regulators to encourage root development." },
                { label: "Layering Period", value: "N/A", tooltip: "Time required for air layering if applicable." }
            ]
        },
        {
            category: "Nutrients",
            attributes: [
                { label: "Recommended Fertilizer Dose", value: "90:45:45 NPK kg/ha", tooltip: "Standard dosage of Nitrogen, Phosphorus, Potassium." },
                { label: "Organic Manure Recommendations", value: "FYM 10 t/ha", tooltip: "Types and quantities of organic matter needed." },
                { label: "Soil Nutrient Status Threshold", value: "Maintain high N", tooltip: "Critical nutrient levels to watch for." },
                { label: "Nutrient Deficiency Correction", value: "Foliar spray of Micronutrients", tooltip: "Measures to correct specific deficiencies." }
            ]
        },
        {
            category: "Water Management",
            attributes: [
                { label: "Irrigation Method", value: "Drip / Sprinkler", tooltip: "Recommended techniques for watering." },
                { label: "Irrigation Frequency Days", value: "5-7 Days", tooltip: "How often to water based on weather/soil." },
                { label: "Irrigation Recommendation", value: "Critical at flowering", tooltip: "Key stages where water stress must be avoided." },
                { label: "Water Saving Potential", value: "High with mulch", tooltip: "Potential to reduce water usage." }
            ]
        },
        {
            category: "Crop Protection",
            attributes: [
                { label: "Pest Disease Common Name", value: "Leaf Roller, Blight", tooltip: "Common pests and diseases affecting the crop." },
                { label: "Organic Pest Control Method", value: "Neem Oil 3%", tooltip: "Non-chemical methods for pest management." },
                { label: "Name of chemical", value: "Azadirachtin", tooltip: "Approved chemical control agents." },
                { label: "Dose ha", value: "2 ml/litre", tooltip: "Application rate for control agents." }
            ]
        },
        {
            category: "Yield & Harvest",
            attributes: [
                { label: "Yield Expectation", value: "10 - 15 t/ha", tooltip: "Estimated production per unit area." },
                { label: "Yield Unit", value: "Tonnes/Hectare", tooltip: "Unit of measurement for yield." },
                { label: "Harvest Method", value: "Manual Picking", tooltip: "Technique used for harvesting." },
                { label: "Post Harvest Effect", value: "Dried in shade", tooltip: "Handling requirements immediately after harvest." }
            ]
        },
        {
            category: "Intercropping",
            attributes: [
                { label: "Intercrop Type", value: "Compatible with Legumes", tooltip: "Types of crops suitable for growing alongside." },
                { label: "Compatible Intercrops", value: "Beans, Grams", tooltip: "Specific species that grow well together." },
                { label: "Multiple Cropping Schedule", value: "Coconut-Banana-Ginger", tooltip: "Rotational or mixed cropping calendar." }
            ]
        }
    ];

    return (
        <TooltipProvider>
            <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-zinc-950 dark:to-black">
                {/* Hero Section */}
                <div className="relative h-[50vh] overflow-hidden">
                    <img
                        src={plant.imageUrl}
                        alt={plant.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    <div className="absolute inset-0 flex flex-col justify-end">
                        <div className="max-w-7xl mx-auto px-4 pb-12 w-full">
                            <Link href="/">
                                <Button variant="ghost" className="text-white hover:text-emerald-200 mb-6 pl-0 hover:bg-transparent">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Home
                                </Button>
                            </Link>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-2">
                                    {plant.name}
                                </h1>
                                <p className="text-2xl md:text-3xl text-emerald-200 italic font-light">
                                    {plant.scientificName}
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="max-w-4xl mx-auto px-4 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-12"
                    >
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Description</h2>
                        <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed border-l-4 border-emerald-500 pl-4">
                            {plant.description}
                        </p>
                    </motion.div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">Plant Attributes</h2>

                        <Accordion type="multiple" defaultValue={["item-0", "item-1"]} className="w-full space-y-4">
                            {attributeCategories.map((category, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                >
                                    <AccordionItem
                                        value={`item-${idx}`}
                                        className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 overflow-hidden shadow-sm"
                                    >
                                        <AccordionTrigger className="px-6 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors text-lg font-semibold text-emerald-800 dark:text-emerald-400">
                                            {category.category}
                                        </AccordionTrigger>
                                        <AccordionContent className="px-6 pb-6 pt-2">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                                                {category.attributes.map((attr, attrIdx) => (
                                                    <div key={attrIdx} className="group">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                                                {attr.label}
                                                            </span>
                                                            <Tooltip>
                                                                <TooltipTrigger>
                                                                    <Info className="w-3.5 h-3.5 text-zinc-400 hover:text-emerald-500 transition-colors" />
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p className="max-w-xs text-xs">{attr.tooltip}</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </div>
                                                        <div className="text-base font-medium text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-1 group-hover:border-emerald-200 dark:group-hover:border-emerald-800 transition-colors">
                                                            {attr.value}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                </motion.div>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </TooltipProvider>
    );
}
