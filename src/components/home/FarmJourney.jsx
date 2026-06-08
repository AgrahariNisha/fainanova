import { PackageCheck, SearchCheck, Ship, ShoppingBasket, Snowflake, Sprout, Tractor, Users, Wheat } from "lucide-react";
import { farmJourneySteps } from "../../data/homeContent";

const journeyIcons = {
  "Farm Selection": Sprout,
  "Cultivation & Crop Care": Tractor,
  Harvesting: Wheat,
  "Sorting & Quality Inspection": SearchCheck,
  "Packing & Pre-Cooling": PackageCheck,
  "Cold Chain Management": Snowflake,
  "Global Export Logistics": Ship,
  "Retail Distribution": ShoppingBasket,
  Consumer: Users,
};

export default function FarmJourney() {
  return (
    <section className="corp-section farm-journey" aria-labelledby="farm-journey-heading">
      <div className="corp-section__inner">
        <h2 id="farm-journey-heading" className="corp-section__title">
          From Farm to Global Markets
        </h2>
        <p className="corp-section__subtitle farm-journey__subtitle">
          A fully integrated process ensuring quality, traceability, and freshness at every stage of the supply chain.
        </p>

        <div className="farm-journey__track">
          <div className="farm-journey__line" aria-hidden="true" />
          <ol className="farm-journey__steps">
            {farmJourneySteps.map((step, i) => (
              <li key={step.label} className="farm-journey__step">
                <div className="farm-journey__node">
                  {(() => {
                    const Icon = journeyIcons[step.label] ?? Sprout;
                    return <Icon className="farm-journey__icon" strokeWidth={1.8} aria-hidden="true" />;
                  })()}
                  <span className="farm-journey__num">{i + 1}</span>
                </div>
                <div className="farm-journey__copy">
                  <p className="farm-journey__label">{step.label}</p>
                  <h3 className="farm-journey__step-title">{step.title}</h3>
                  <p className="farm-journey__desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
