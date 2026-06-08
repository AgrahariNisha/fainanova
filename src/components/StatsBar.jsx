import { Globe, Leaf, MapPinned, Users } from "lucide-react";
import { useCountUp, useInViewOnce } from "../hooks/useCountUp";

const stats = [
  { id: "countries", end: 25, suffix: "+", label: "Countries Served", icon: Globe },
  { id: "volume", end: 50000, suffix: " MT", label: "Annual Volume", icon: Leaf, format: true },
  { id: "farmers", text: "10K+", label: "Farmers", icon: Users },
  { id: "states", end: 8, suffix: "+", label: "States", icon: MapPinned },
];

function StatValue({ stat, animate }) {
  const count = useCountUp(stat.end, { enabled: animate });

  if (stat.text) {
    return <span className="stats-bar__value">{stat.text}</span>;
  }

  return (
    <span className="stats-bar__value">
      {animate ? `${stat.format ? count.toLocaleString("en-IN") : count}${stat.suffix}` : `0${stat.suffix}`}
    </span>
  );
}

export default function StatsBar() {
  const [ref, inView] = useInViewOnce({
    threshold: 0.5,
    rootMargin: "0px 0px -8% 0px",
  });

  return (
    <section className="stats-bar" ref={ref} aria-label="Company highlights">
      <div className="stats-bar__inner">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className="stats-bar__item">
              {index > 0 && <span className="stats-bar__divider" aria-hidden="true" />}
              <div className="stats-bar__icon-wrap">
                <Icon className="stats-bar__icon" strokeWidth={1.75} />
              </div>
              <div className="stats-bar__text">
                <StatValue stat={stat} animate={inView} />
                <span className="stats-bar__label">{stat.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
