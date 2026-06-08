import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe2,
  Leaf,
  PackageCheck,
  Recycle,
  SearchCheck,
  ShieldCheck,
  Sprout,
  TestTube2,
  UsersRound,
  Waves,
  Wheat,
} from "lucide-react";
import cultivationHero from "../assets/cultivation.png";
import storyHeroVideo from "../assets/about page vedio.mp4";
import farmImg from "../assets/farm.png";
import farmingImg from "../assets/farming.png";
import grapesImg from "../assets/GRAPES.png";
import harvestImg from "../assets/harvesting.png";
import qualityImg from "../assets/Quality Inspection.png";
import packingImg from "../assets/packing.png";
import labImg from "../assets/examinelab.png";
import PT from "../assets/PT.png";
import WI from "../assets/WI.png";
import CP from "../assets/CP.png";

import "../styles/story-pages.css";

const cultivationJourney = [
  {
    title: "Farm Selection",
    heading: "Carefully Selected Growing Regions",
    text: "We partner with growers in strategically selected agricultural regions known for favorable climatic conditions, fertile soils, and proven cultivation expertise.",
    highlights: ["Traceable sourcing", "Experienced growers", "Quality-focused farming"],
    image: farmImg,
    icon: Sprout,
  },
  {
    title: "Soil Management",
    heading: "Building Quality from the Ground Up",
    text: "Healthy soil forms the foundation of premium produce. Through ongoing soil assessments and nutrient management programs, we support sustainable crop development.",
    highlights: ["Soil health monitoring", "Nutrient optimization", "Sustainable land practices"],
    image: farmingImg,
    icon: Globe2,
  },
  {
    title: "Pruning & Training",
    heading: "Optimizing Plant Performance",
    text: "Proper canopy management improves sunlight exposure, airflow, and fruit uniformity, supporting superior crop quality.",
    highlights: ["Better fruit development", "Improved airflow", "Enhanced productivity"],
    image: PT,
    icon: Wheat,
  },
  {
    title: "Irrigation Management",
    heading: "Precision Water Management",
    text: "Efficient irrigation systems help maintain crop health while promoting responsible use of natural resources.",
    highlights: ["Water efficiency", "Controlled irrigation", "Sustainable resource use"],
    image: WI,
    icon: Waves,
  },
  {
    title: "Crop Protection",
    heading: "Protecting Every Harvest",
    text: "Integrated crop management practices help maintain healthy crops while supporting food safety and quality objectives.",
    highlights: ["Crop health monitoring", "Preventive measures", "International compliance"],
    image: CP,
    icon: ShieldCheck,
  },
  {
    title: "Residue Monitoring",
    heading: "Meeting Global Requirements",
    text: "Regular testing and monitoring programs help ensure compliance with international market standards.",
    highlights: ["Food safety focus", "Quality assurance", "Market-specific compliance"],
    image: labImg,
    icon: TestTube2,
  },
  {
    title: "Harvesting",
    heading: "Harvested at Peak Freshness",
    text: "Produce is harvested at the ideal maturity stage to preserve freshness, flavor, and shelf life.",
    highlights: ["Optimal maturity", "Superior freshness", "Export-ready quality"],
    image: harvestImg,
    icon: Sprout,
  },
  {
    title: "Quality Inspection",
    heading: "Quality Checked at Every Stage",
    text: "Each batch undergoes comprehensive inspections to ensure consistency and compliance with buyer specifications.",
    highlights: ["Size grading", "Visual inspection", "Product consistency"],
    image: qualityImg,
    icon: SearchCheck,
  },
  {
    title: "Packing & Export",
    heading: "Prepared for Global Markets",
    text: "Advanced packing procedures and efficient logistics ensure products reach customers in optimal condition.",
    highlights: ["Export-grade packaging", "Cold chain integration", "Global distribution"],
    image: packingImg,
    icon: PackageCheck,
  },
];

const partnerFocus = [
  {
    title: "Water Conservation",
    text: "Efficient irrigation techniques and water-saving practices for a sustainable future.",
    icon: Waves,
  },
  {
    title: "Farmer Development",
    text: "Training, resources and support to empower farmers and rural communities.",
    icon: UsersRound,
  },
  {
    title: "Responsible Farming",
    text: "Eco-friendly practices that support soil health, biodiversity and food safety.",
    icon: Leaf,
  },
  {
    title: "Carbon Reduction",
    text: "Cleaner practices that reduce footprint through energy, planting and handling improvements.",
    icon: Recycle,
  },
];

export default function CultivationPage() {
  return (
    <main className="story-page story-page--footer-gap cultivation-story">
      <section className="story-hero cultivation-story__hero">
        <video
          className="story-hero__video"
          src={storyHeroVideo}
          autoPlay
          muted
          loop
          playsInline
          poster={cultivationHero}
        />
        <div className="story-hero__content">
          <p className="story-eyebrow">Growing Excellence</p>
          <h1 className="story-hero__title">Excellence Begins in the Field</h1>
          <p className="story-hero__text">
            Every exceptional harvest begins with careful planning, responsible cultivation, and an unwavering
            commitment to quality.
          </p>
          <Link to="/request-quote" className="story-button">
            Request a Quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="story-section cultivation-story__intro">
        <div className="story-section__inner">
          <div className="story-section__head">
            <p className="story-eyebrow">Our Cultivation Journey</p>
            <h2>From Farm to Global Markets</h2>
          </div>

          <div className="cultivation-timeline">
            {cultivationJourney.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="cultivation-card" key={item.title}>
                  <div className="cultivation-card__media">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="cultivation-card__content">
                    <div className="cultivation-card__icon">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                   <p className="cultivation-card__step">
                         {item.title}
                  </p>
                    <h2>{item.heading}</h2>
                    <p>{item.text}</p>
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="story-section story-section--soft">
        <div className="story-section__inner">
          <div className="story-section__head">
            <p className="story-eyebrow">Why Partner With Us</p>
            <h2>Responsible Growth Practices</h2>
          </div>
          <div className="cultivation-focus">
            {partnerFocus.map((item) => {
              const Icon = item.icon;
              return (
                <article className="cultivation-focus__card" key={item.title}>
                  <div className="cultivation-focus__icon">
                    <Icon size={30} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="story-cta">
        <div className="story-cta__inner">
          <p className="story-eyebrow">Growing Quality. Delivering Trust.</p>
          <h2>Every step is guided by quality and sustainability.</h2>
          <p>
            From cultivation to export, every step of our journey is guided by quality, sustainability, and a
            commitment to serving global markets.
          </p>
          <Link to="/request-quote" className="story-button story-button--gold">
            Request a Quote <ArrowRight size={18} />
          </Link>
          <Link to="/request-quote" className="story-button">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
