export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  imageUrl: string;
  uses: string[];
  habitat: string;
}

export const plants: Plant[] = [
  {
    id: "neem",
    name: "Neem",
    scientificName: "Azadirachta indica",
    description: "Neem is a tree in the mahogany family Meliaceae. It is one of two species in the genus Azadirachta, and is native to the Indian subcontinent and most of the countries in Africa. Neem has been used in traditional medicine for thousands of years and is known for its medicinal properties.",
    imageUrl: "/neem.png",
    uses: ["Medicinal", "Pesticide", "Cosmetics", "Traditional Medicine"],
    habitat: "Tropical and subtropical regions"
  },
  {
    id: "tulsi",
    name: "Tulsi",
    scientificName: "Ocimum tenuiflorum",
    description: "Tulsi, also known as Holy Basil, is an aromatic perennial plant in the family Lamiaceae. It is native to the Indian subcontinent and is widely cultivated throughout Southeast Asia. Tulsi is sacred in Hinduism and is used extensively in Ayurvedic medicine.",
    imageUrl: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=800&q=80",
    uses: ["Medicinal", "Religious ceremonies", "Tea", "Ayurvedic medicine"],
    habitat: "Warm tropical climates"
  },
  {
    id: "mango",
    name: "Mango",
    scientificName: "Mangifera indica",
    description: "The mango is a tropical fruit tree native to South Asia. It produces the popular mango fruit and is cultivated widely in many tropical and subtropical regions. The tree can grow up to 40 meters tall and is known for its delicious sweet fruit.",
    imageUrl: "/mango.png",
    uses: ["Food", "Traditional medicine", "Wood", "Cultural significance"],
    habitat: "Tropical and subtropical regions"
  },
  {
    id: "peepal",
    name: "Peepal",
    scientificName: "Ficus religiosa",
    description: "Peepal, also known as the sacred fig or bodhi tree, is a large evergreen tree native to the Indian subcontinent. It is considered sacred in Hinduism, Buddhism, and Jainism. The tree is known for releasing oxygen even at night.",
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&q=80",
    uses: ["Religious significance", "Medicinal", "Shade tree", "Environmental benefits"],
    habitat: "Tropical and subtropical regions"
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis miller",
    description: "Aloe vera is a succulent plant species that is widely cultivated for agricultural and medicinal purposes. The gel from its leaves has been used for thousands of years for healing and skin care. It is easy to grow and requires minimal maintenance.",
    imageUrl: "/aloe-vera.png",
    uses: ["Skin care", "Medicinal", "Cosmetics", "Dietary supplements"],
    habitat: "Arid and semi-arid regions"
  },
  {
    id: "banana",
    name: "Banana",
    scientificName: "Musa acuminata",
    description: "The banana plant is a large herbaceous flowering plant that produces the popular banana fruit. Native to tropical regions of Southeast Asia, it is now cultivated throughout the tropics. Every part of the banana plant has uses.",
    imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&q=80",
    uses: ["Food", "Fiber", "Traditional medicine", "Animal feed"],
    habitat: "Tropical humid regions"
  },
  {
    id: "jasmine",
    name: "Jasmine",
    scientificName: "Jasminum officinale",
    description: "Jasmine is a genus of shrubs and vines in the olive family. It is widely cultivated for its characteristic fragrant flowers. Jasmine is used in perfumes, religious ceremonies, and traditional medicine across many cultures.",
    imageUrl: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=800&q=80",
    uses: ["Perfume", "Tea", "Religious ceremonies", "Ornamental"],
    habitat: "Tropical and warm temperate regions"
  },
  {
    id: "bamboo",
    name: "Bamboo",
    scientificName: "Bambusoideae",
    description: "Bamboo is a group of woody perennial grasses in the subfamily Bambusoideae. It is one of the fastest-growing plants on Earth and has numerous uses including construction, food, and textiles. Bamboo plays an important role in many ecosystems.",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80",
    uses: ["Construction", "Food", "Textiles", "Paper production"],
    habitat: "Tropical to temperate regions"
  }
];

export function getPlantById(id: string): Plant | undefined {
  return plants.find(plant => plant.id === id);
}

export function searchPlants(query: string): Plant[] {
  const lowercaseQuery = query.toLowerCase();
  return plants.filter(plant =>
    plant.name.toLowerCase().includes(lowercaseQuery) ||
    plant.scientificName.toLowerCase().includes(lowercaseQuery) ||
    plant.description.toLowerCase().includes(lowercaseQuery)
  );
}
