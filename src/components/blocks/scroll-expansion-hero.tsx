import ScrollExpandMedia from "./scroll-expand-media";

const heroImages = [
    "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800&q=80", // Forest/nature
    "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80", // Green leaves
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=80", // Plant close-up
    "https://images.unsplash.com/photo-1525498128493-380d1990a112?w=800&q=80", // Tropical plants
];

export default function ScrollExpansionHero() {
    return (
        <ScrollExpandMedia
            images={heroImages}
            title="Discover Plants Around You"
            subtitle="Scroll to explore details and identify species"
        />
    );
}
