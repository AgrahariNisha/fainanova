import { Link } from "react-router-dom";
import {
  ArrowRight,
  Boxes,
  Factory,
  Globe2,
  PackageCheck,
  Ship,
  Snowflake,
  Sprout,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import infraHero from "../assets/infrastructure.png";
import storyHeroVideo from "../assets/about page vedio.mp4";
import farmImg from "../assets/farm.png";
import packingImg from "../assets/packing.png";
import coldImg from "../assets/global.png";
import exportImg from "../assets/export.png";
import labImg from "../assets/examinelab.png";
import { useCountUp, useInViewOnce } from "../hooks/useCountUp";
import "../styles/story-pages.css";

const infrastructureCards = [
  {
    title: "Farms",
    text: "Our partner farms follow sustainable practices to produce premium fresh produce.",
    image: farmImg,
    icon: Sprout,
  },
  {
    title: "Packhouse",
    text: "Packhouses support sorting, grading and safe handling to maintain freshness.",
    image: packingImg,
    icon: Factory,
  },
  {
    title: "Cold Storage",
    text: "Cold storage facilities preserve produce freshness and extend shelf life.",
    image: coldImg,
    icon: Snowflake,
  },
  {
    title: "Reefer Containers",
    text: "Temperature-controlled containers support safe and efficient transport worldwide.",
    image: exportImg,
    icon: Truck,
  },
  {
    title: "Warehouses",
    text: "Storage facilities support inventory management, traceability and quick dispatch.",
    image: packingImg,
    icon: Warehouse,
  },
];

const stats = [
  { end: 10000, suffix: "+", label: "Farming Partners", text: "Strong network of trusted farms", icon: Warehouse },
  { end: 50000, suffix: "+", label: "Sq. Ft. Facility", text: "Advanced packing and processing area", icon: Boxes },
  { end: 50000, suffix: "+", label: "MT Capacity", text: "Cold storage capacity for freshness", icon: Snowflake },
  { end: 25, suffix: "+", label: "Countries", text: "Global reach with reliable exports", icon: Globe2 },
];

const flow = [
  { title: "Farm", text: "Sourcing from trusted farms", icon: Sprout },
  { title: "Transport", text: "Safe transportation to facility", icon: Truck },
  { title: "Processing", text: "Sorting, grading and checks", icon: Factory },
  { title: "Packaging", text: "Export-quality packing", icon: PackageCheck },
  { title: "Storage", text: "Cold-chain handling", icon: Snowflake },
  { title: "Export", text: "Global shipping", icon: Ship },
  { title: "Customer", text: "Freshness delivered", icon: Users },
];

function AnimatedStat({ stat, animate }) {
  const Icon = stat.icon;
  const value = useCountUp(stat.end, { enabled: animate, duration: 2400 });

  return (
    <div className="stat-tile">
      <Icon />
      <div>
        <strong>
          {value.toLocaleString("en-IN")}
          {stat.suffix}
        </strong>
        <span>{stat.label}</span>
        <p>{stat.text}</p>
      </div>
    </div>
  );
}

export default function InfrastructurePage() {
  const [statsRef, statsInView] = useInViewOnce({ threshold: 0.35, rootMargin: "0px 0px -8% 0px" });

  return (
    <main className="story-page story-page--footer-gap">
      <section className="story-hero">
        <video
          className="story-hero__video"
          src={storyHeroVideo}
          autoPlay
          muted
          loop
          playsInline
          poster={infraHero}
        />
        <div className="story-hero__content">
          <p className="story-eyebrow">Our Infrastructure</p>
          <h1 className="story-hero__title">Infrastructure Built For Global Supply</h1>
          <p className="story-hero__text">
            Our infrastructure supports quality handling, efficient processing, safe storage and reliable
            delivery of fresh produce from farms to global markets.
          </p>
          <Link to="/request-quote" className="story-button">
            Contact Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="story-section">
        <div className="story-section__inner">
          <div className="story-section__head">
            <h2>Our Infrastructure</h2>
          </div>
          <div className="feature-grid feature-grid--5">
            {infrastructureCards.map((card) => {
              const Icon = card.icon;
              return (
                <article className="image-card" key={card.title}>
                  <img src={card.image} alt={card.title} loading="lazy" />
                  <div className="image-card__body">
                    <div className="feature-card__icon">
                      <Icon size={23} />
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="stats-band" ref={statsRef}>
        <div className="stats-band__inner">
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} stat={stat} animate={statsInView} />
          ))}
        </div>
      </section>

     <section className="story-section">
  <div className="story-section__inner split-panel">
    <div className="split-panel__copy">
      <p className="story-eyebrow">Quality & Food Safety</p>
      <h2>Commitment To Excellence</h2>

      <p>
        At Faina Universal, quality is not a checkpoint — it is a continuous
        process. Every stage of our operations is guided by strict quality
        standards designed to ensure consistency, food safety, and customer
        satisfaction.
      </p>

      <p>
        Our teams work closely with growers, suppliers, and logistics partners
        to maintain the integrity of products throughout the supply chain and
        deliver produce that meets international market expectations.
      </p>

      <ul>
        <li>Hygienic handling and processing</li>
        <li>Regular quality testing and monitoring</li>
        <li>Compliance with global food safety standards</li>
        <li>Traceability from farm to final delivery</li>
      </ul>

      <Link to="/certifications" className="story-button">
        Quality Assurance <ArrowRight size={18} />
      </Link>
    </div>

    <img
      src={labImg}
      alt="Quality inspection lab"
      className="split-panel__image"
      loading="lazy"
    />
  </div>
</section>

      <section className="story-section story-section--soft">
        <div className="story-section__inner">
          <div className="story-section__head">
            <p className="story-eyebrow">End-To-End Supply Chain</p>
            <h2>Our Supply Chain Flow</h2>
          </div>
          <div className="flow-row">
            {flow.map((step) => {
              const Icon = step.icon;
              return (
                <article className="flow-step" key={step.title}>
                  <div className="flow-step__icon">
                    <Icon size={24} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="story-cta">
        <div className="story-cta__inner">
          <h2>Strong Infrastructure. Reliable Exports.</h2>
          <p>
            Our facilities and efficient processes help premium quality produce reach global markets with trust.
          </p>
          <Link to="/request-quote" className="story-button story-button--gold">
            Partner With Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
