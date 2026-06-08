import { Droplets, Handshake, Leaf, PackageCheck, Sprout, TrendingDown, Users } from "lucide-react";
import { sustainabilityItems } from "../../data/homeContent";

const icons = [Droplets, Users, Sprout, TrendingDown, PackageCheck, Handshake];

export default function Sustainability() {
  return (
    <section className="corp-section sustainability" aria-labelledby="sustain-heading">
      <div className="corp-section__inner">
        <h2 id="sustain-heading" className="corp-section__title">
          Sustainability &amp; Responsibility
        </h2>
        <p className="corp-section__subtitle sustainability__subtitle">
          Building a sustainable future through responsible sourcing, environmental stewardship, and long-term
          partnerships with farming communities.
        </p>

        <div className="sustainability__grid">
          {sustainabilityItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <article key={item.title} className="sustainability__card">
                <div className="sustainability__icon">
                  <Icon strokeWidth={1.75} />
                </div>
                <h3 className="sustainability__title">{item.title}</h3>
                <p className="sustainability__sub">{item.subtitle}</p>
                <p className="sustainability__desc">{item.desc}</p>
              </article>
            );
          })}
        </div>

        <p className="sustainability__closing">
          At Faina Universal Co., sustainability is not a separate initiative-it is an integral part of how
          we source, grow, handle, and deliver products to global markets while creating long-term value for
          our partners, communities, and the environment.
        </p>
      </div>
    </section>
  );
}
