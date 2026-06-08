import grapesImg from "../assets/GRAPES.png";
import packingImg from "../assets/packing.jpg";
import distributionImg from "../assets/distribution-network.jpg";
import ourValuesImg from "../assets/our-values.jpg";
import heroImg from "../assets/hero.png";
import grapeSeasonImg from "../assets/grapes export season.png";
import marketTrendImg from "../assets/market trend.png";
import packagingSolutionImg from "../assets/packaging solution.png";
import supplyChainImg from "../assets/supply chain.png";

import certGlobalgap from "../assets/certs/globalgap.png";
import certBrcgs from "../assets/certs/brcgs.jpg";
import certGrasp from "../assets/certs/grasp.png";
import certSedex from "../assets/certs/sedex.jpg";
import certApeda from "../assets/certs/apeda.png";
import certAgmark from "../assets/certs/agmark.png";
import certAeo from "../assets/certs/aeo.jpg";

export const farmJourneySteps = [
  {
    label: "Farm Selection",
    title: "Carefully Selected Farms",
    desc: "We partner with experienced growers and certified farms that follow international agricultural standards to ensure consistent quality and traceability from the very beginning.",
    image: ourValuesImg,
  },
  {
    label: "Cultivation & Crop Care",
    title: "Growing with Precision",
    desc: "Our cultivation practices focus on sustainable farming, crop health monitoring, optimized irrigation, and responsible crop protection to produce premium-quality fruits.",
    image: heroImg,
  },
  {
    label: "Harvesting",
    title: "Harvested at Peak Freshness",
    desc: "Every fruit is harvested at the ideal maturity stage to preserve freshness, flavor, and shelf life throughout the export journey.",
    image: grapesImg,
  },
  {
    label: "Sorting & Quality Inspection",
    title: "Stringent Quality Control",
    desc: "Each batch undergoes detailed inspection for size, color, firmness, and quality parameters to meet international buyer specifications.",
    image: grapesImg,
  },
  {
    label: "Packing & Pre-Cooling",
    title: "Export-Ready Packaging",
    desc: "Fresh produce is carefully packed and pre-cooled to maintain product integrity and prepare shipments for long-distance transportation.",
    image: packingImg,
  },
  {
    label: "Cold Chain Management",
    title: "Preserving Freshness",
    desc: "Temperature-controlled handling and storage ensure freshness is maintained from packhouse to destination market.",
    image: distributionImg,
  },
  {
    label: "Global Export Logistics",
    title: "Reliable Worldwide Delivery",
    desc: "With efficient logistics planning and strong shipping partnerships, we ensure timely and secure deliveries across global markets.",
    image: distributionImg,
  },
  {
    label: "Retail Distribution",
    title: "Reaching Trusted Retailers",
    desc: "Our products are distributed through importers, wholesalers, supermarkets, and retail chains across multiple countries.",
    image: grapesImg,
  },
  {
    label: "Consumer",
    title: "Freshness Delivered",
    desc: "The journey concludes with premium-quality produce reaching consumers worldwide, maintaining the freshness and quality established at the farm.",
    image: grapesImg,
  },
];

export const infrastructureStats = [
  { end: 25, suffix: "+", label: "Farms" },
  { end: 10, suffix: "+", label: "Packhouses" },
  { end: 8, suffix: "+", label: "Cold Storage" },
  { end: 100, suffix: "+", label: "Reefer Containers" },
];

export const whyChooseUs = [
  {
    title: "🌍 Global Market Expertise",
    desc: "Serving diverse international markets with an understanding of varying quality, packaging, and compliance requirements.",
  },
  {
    title: "🔍 End-to-End Traceability",
    desc: "Complete visibility throughout the supply chain, from cultivation and sourcing to final delivery.",
  },
  {
    title: "🏆 Consistent Quality",
    desc: "Strict quality monitoring and standardized processes ensure product consistency across every shipment.",
  },
  {
    title: "❄️ Cold Chain Excellence",
    desc: "Advanced handling, storage, and transportation practices designed to preserve freshness and product integrity.",
  },
  {
    title: "🤝 Customer-Centric Approach",
    desc: "Building long-term partnerships through responsiveness, flexibility, and reliable service.",
  },
  {
    title: "🚢 Efficient Global Logistics",
    desc: "Strong logistics coordination and shipping expertise to ensure smooth and timely international deliveries.",
  },
];

export const certifications = [
  { name: "GlobalG.A.P", image: certGlobalgap },
  { name: "BRCGS", image: certBrcgs },
  { name: "GRASP", image: certGrasp },
  { name: "SEDEX SMETA", image: certSedex },
  { name: "Star Export House", image: certApeda },
  { name: "AGMARK", image: certAgmark },
  { name: "AEO", image: certAeo },
];

export const sustainabilityItems = [
  {
    title: "Water Conservation",
    subtitle: "Preserving Every Drop",
    desc: "We encourage efficient irrigation practices and responsible water management techniques to optimize resource utilization while supporting sustainable agricultural growth.",
  },
  {
    title: "Farmer Development",
    subtitle: "Empowering Farming Communities",
    desc: "Through continuous engagement, knowledge sharing, and technical guidance, we help farming partners improve productivity, quality standards, and long-term profitability.",
  },
  {
    title: "Responsible Farming",
    subtitle: "Cultivating with Care",
    desc: "We promote responsible cultivation practices that focus on crop health, food safety, soil sustainability, and environmental responsibility throughout the growing cycle.",
  },
  {
    title: "Carbon Reduction",
    subtitle: "Reducing Environmental Impact",
    desc: "By optimizing logistics, improving operational efficiency, and supporting sustainable agricultural practices, we strive to minimize our environmental footprint.",
  },
  {
    title: "Sustainable Packaging",
    subtitle: "Packaging with Purpose",
    desc: "We continuously explore packaging solutions that protect product quality while supporting environmental sustainability and reducing waste.",
  },
  {
    title: "Ethical Business Practices",
    subtitle: "Integrity in Every Partnership",
    desc: "We are committed to transparency, accountability, and responsible business practices across our supply chain and stakeholder relationships.",
  },
];

export const insights = [
  {
    title: "Grape Export Season",
    desc: "Key windows, varieties and market demand for Indian table grapes.",
    image: grapeSeasonImg,
  },
  {
    title: "Market Trends",
    desc: "How global buyers are sourcing premium fresh produce from India.",
    image: marketTrendImg,
  },
  {
    title: "Packaging Solutions",
    desc: "Carton specs, cold-chain packing and shelf-ready formats.",
    image: packagingSolutionImg,
  },
  {
    title: "Supply Chain Updates",
    desc: "Port logistics, reefer planning and on-time export delivery.",
    image: supplyChainImg,
  },
];

export const footerLinks = {
  about: [
    { label: "Our Story", path: "/about" },
    { label: "Leadership", path: "/about#leadership" },
    { label: "Global Presence", path: "/#global-presence" },
  ],
  products: [
    { label: "Table Grapes", path: "/products/grapes" },
    { label: "Cavendish Banana", path: "/products/banana" },
    { label: "Tissue Culture Plant", path: "/products/import" },
  ],
  infrastructure: [
    { label: "Packhouses", path: "/infrastructure" },
    { label: "Cold Storage", path: "/infrastructure" },
    { label: "Agrostore", path: "/infrastructure" },
    { label: "Logistics", path: "/infrastructure" },
  ],
  resources: [
    { label: "Brochures", path: "/brochures/faina-grapes.pdf", external: true },
    { label: "Certifications", path: "/certifications" },
    { label: "Media", path: "/media" },
  ],
};
