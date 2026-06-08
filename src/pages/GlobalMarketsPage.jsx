import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gm1 from "../assets/gm1.png";
import gm2 from "../assets/gm2.png";
import gm3 from "../assets/gm3.png";
import gm4 from "../assets/gm4.png";
import gm5 from "../assets/gm5.png";
import grapeSeasonImg from "../assets/grapes export season.png";
import marketTrendImg from "../assets/market trend.png";
import packagingImg from "../assets/packaging solution.png";
import supplyChainImg from "../assets/supply chain.png";
import "../styles/story-pages.css";

const heroSlides = [gm1, gm2, gm3, gm4, gm5];

const marketSections = [
  {
    title: "Grape Export Season",
    image: grapeSeasonImg,
    text: "Indian table grapes move through a focused export season where planning, quality checks and market timing matter. Buyers need consistent varieties, reliable volume and cold-chain coordination for each shipment window.",
    points: [
      "Season planning for key export months",
      "Variety guidance for destination markets",
      "Pre-dispatch quality and packing coordination",
    ],
  },
  {
    title: "Market Trends",
    image: marketTrendImg,
    text: "Global buyers are looking for dependable sourcing partners who can provide fresh produce with quality documentation, traceability and predictable communication across the shipment cycle.",
    points: [
      "Demand insights across import markets",
      "Buyer-focused sourcing and documentation",
      "Product planning for fresh produce categories",
    ],
  },
  {
    title: "Packaging Solutions",
    image: packagingImg,
    text: "Packaging is planned around product safety, freshness and buyer requirements. Carton formats, cold-chain readiness and shelf presentation are aligned before dispatch.",
    points: [
      "Carton and pouch formats for export handling",
      "Cold-chain friendly packaging decisions",
      "Shelf-ready presentation for global buyers",
    ],
  },
  {
    title: "Supply Chain Updates",
    image: supplyChainImg,
    text: "Export supply chains depend on farm coordination, packhouse readiness, reefer planning, port movement and customer communication. Our process keeps each stage visible and controlled.",
    points: [
      "Reefer and logistics planning",
      "Port and dispatch coordination",
      "Delivery updates from farm to customer",
    ],
  },
];

export default function GlobalMarketsPage() {
  return (
    <main className="story-page">
      <section className="story-hero story-hero--slider">
        <div className="story-hero__slider" aria-hidden="true">
          {[...heroSlides, ...heroSlides].map((slide, index) => (
            <img
              key={`${slide}-${index}`}
              src={slide}
              alt=""
              className="story-hero__slide-image"
            />
          ))}
        </div>
        <div className="story-hero__content">
          <p className="story-eyebrow">Global Markets</p>
          <h1 className="story-hero__title">Market Knowledge For Reliable Fresh Produce Exports</h1>
          <p className="story-hero__text">
            Explore export season planning, market demand, packaging decisions and supply-chain updates for
            global fresh produce buyers.
          </p>
          <Link to="/request-quote" className="story-button">
            Connect With Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="story-section story-section--soft">
        <div className="story-section__inner markets-grid">
          {marketSections.map((section) => (
            <article className="market-detail" key={section.title}>
              <img src={section.image} alt={section.title} loading="lazy" />
              <div>
                <p className="story-eyebrow">Insights & Knowledge</p>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
