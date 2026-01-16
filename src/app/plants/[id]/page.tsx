import { notFound } from "next/navigation";
import { getPlantById } from "@/lib/plant-data";
import PlantDetailClient from "./plant-detail-client";

interface PlantDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function PlantDetailPage({ params }: PlantDetailPageProps) {
    const { id } = await params;
    const plant = getPlantById(id);

    if (!plant) {
        notFound();
    }

    return <PlantDetailClient plant={plant} />;
}

// Generate static params for all plants
export async function generateStaticParams() {
    const { plants } = await import("@/lib/plant-data");

    return plants.map((plant) => ({
        id: plant.id,
    }));
}
