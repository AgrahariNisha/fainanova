import { certificationsPageData } from "../data/certificationsPage";
import "../styles/certifications-page.css";

function CertItem({ item }) {
  return (
    <article className="cert-board__item">
      <div className={`cert-board__logo-wrap${item.isPlaceholder ? " cert-board__logo-wrap--placeholder" : ""}`}>
        <img src={item.image} alt={item.isPlaceholder ? "" : item.name} className="cert-board__logo" loading="lazy" />
      </div>
      <h3>{item.name}</h3>
      {item.subtitle && <p>{item.subtitle}</p>}
    </article>
  );
}

function CertGroup({ category }) {
  return (
    <section className={`cert-board__group cert-board__group--${category.id}`}>
      <h2>{category.title}</h2>
      <div className="cert-board__items">
        {category.items.map((item) => (
          <CertItem key={`${category.id}-${item.name}`} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function CertificationsPage() {
  const categories = Object.fromEntries(
    certificationsPageData.categories.map((category) => [category.id, category])
  );

  return (
    <main className="cert-page">
      <section className="cert-board" aria-labelledby="certifications-title">
        <header className="cert-board__header">
          <h1 id="certifications-title">{certificationsPageData.title}</h1>
        </header>

        <div className="cert-board__layout">
          <div className="cert-board__column">
            <CertGroup category={categories.export} />
            <CertGroup category={categories.social} />
          </div>
          <div className="cert-board__column">
            <CertGroup category={categories["food-safety"]} />
            <CertGroup category={categories.field} />
          </div>
        </div>
      </section>
    </main>
  );
}
