import { Map, Brain, LineChart } from "lucide-react";

export interface Project {
    id: number;
    slug: string;
    title: string;
    description: string;
    fullAbstract: string;
    icon: any; // Using any for Lucide icon component type
}

export const projects: Project[] = [
    {
        id: 1,
        slug: "niche-atlas",
        title: "Niche Atlas",
        description: "Geospatial plant suitability mapping using clustering and ecological trait modeling.",
        fullAbstract: `### Abstract
        
The modern agricultural and botanical sectors are currently grappling with the dual challenge of managing massive volumes of information and the inherent fragmentation of biological data. Information regarding plant traits, ecological adaptations, and environmental preferences is often stored in unstructured, descriptive formats across diverse repositories, which significantly hinders the ability of researchers and agriculturists to derive actionable insights.

This research introduces NicheAtlas, an intelligent web-based analytical platform designed to unify, cluster, and visualize multidimensional plant data to guide suitability assessments. By leveraging advanced machine learning techniques, including Principal Component Analysis (PCA) for dimensionality reduction and K-Means clustering for species grouping, the system identifies hidden ecological patterns within a curated dataset of diverse plant species.

The framework integrates a robust Flask-based backend with an interactive frontend powered by Plotly.js, allowing users to perform real-time trait-wise comparative analysis and exploratory pattern discovery. Experimental results demonstrate that the clustering engine effectively groups botanically similar species, while the dynamic dashboard enhances data interpretability for sustainable cultivation and biodiversity conservation.

Through this integrated approach, NicheAtlas bridges the gap between raw botanical records and modern data visualization, providing a scalable decision-support tool for climate-smart agriculture and ecosystem management. The system represents a transformative step toward digital botany, empowering stakeholders with clear visual summaries and AI-assisted recommendations to navigate the complexities of plant diversity and environmental resilience in a rapidly changing global climate.`,
        icon: Map,
    },
    {
        id: 2,
        slug: "crop-recommendation-engine",
        title: "Crop Recommendation Engine",
        description: "AI-based soil and climate crop selection using machine learning and soil feature modeling.",
        fullAbstract: `### Abstract

Embracing artificial intelligence (AI) within agriculture as a pathway to increase production, utilize resources sustainably, and farm more efficiently represents an incredible opportunity. This paper presents a data-driven crop recommendation system that utilizes machine learning algorithms on soil datasets associated with specific regions.

The model evaluates soil characteristics including pH, nitrogen, phosphorus, and potassium to determine crops that are optimal under varying environmental conditions. After examining multiple predictive algorithms, the study found that Random Forest achieved the highest performance for crop classification.

By shifting from intuition-driven decision making to empirical data, the system increases certainty and enhances efficiency in crop selection and planning. The model adapts to seasonal and soil subfertility variations, enabling real-time advisory for farmers as the crop cycle progresses.

This AI-based solution demonstrates significant potential for improving agricultural precision, resource efficiency, and farm productivity. As a modular design, it integrates seamlessly with monitoring systems, data-management tools, and regional advisory platforms. The study concludes with implications for agronomists, farmers, and policy stakeholders, alongside commentary on continuous improvement of the system (ISBN — 978-93-7298-127-8).`,
        icon: Brain,
    },
    {
        id: 3,
        slug: "agricultural-decision-support-system",
        title: "Agricultural Decision Support System",
        description: "Context-aware AI platform integrating diary data, ML models, and generative reasoning for farm decision support.",
        fullAbstract: `### Abstract

This research presents a comprehensive Agricultural Decision Support System (ADSS) designed to bridge the gap between complex agronomic data and actionable on-farm decision-making. In the face of climate variability and fluctuating market conditions, traditional, static advisory models often fail to provide the real-time, context-specific guidance required for modern sustainable farming.

Our system integrates a multi-layered architecture comprising a digital farm diary, predictive machine learning models, and a generative reasoning engine. The digital diary module captures granular, longitudinal data regarding daily farm operations, soil health parameters, and local microclimatic conditions. This data powers an ensemble of machine learning algorithms trained to forecast pest incidence, nutrient depletion, and yield potential with high localized accuracy.

Central to the ADSS is a generative reasoning module utilizing large language models (LLMs) fine-tuned on agricultural domain knowledge. This engine synthesizes quantitative predictions from the ML layer with qualitative agronomic heuristics to generate "human-readable," explainable recommendations. This hybrid approach allows the system to not only suggest *what* actions to take—such as specific fertilizer applications or pest interventions—but also explain *why*, thereby building user trust and educational value.

Validation trials conducted across diverse cropping systems indicate that the ADSS significantly improves input use efficiency and risk mitigation compared to conventional advisory methods. By providing context-aware, temporally relevant intelligence, the platform empowers farmers to move from reactive troubleshooting to proactive, data-driven farm management, ultimately fostering long-term resilience and productivity.`,
        icon: LineChart,
    }
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find(project => project.slug === slug);
}
