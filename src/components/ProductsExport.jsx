import { useState } from "react";

import { Link } from "react-router-dom";

import { ArrowRight, Download } from "lucide-react";

import { exportProducts } from "../data/products";

import { downloadAllBrochures } from "../utils/downloadBrochures";



function ProductFlipCard({ product }) {

  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const detailLink = `/products/${product.id}`;



  const handleCardClick = () => {

    setFlipped((f) => !f);
    setClicked(true);

  };

  const isFlipped = clicked ? flipped : hovered;



  return (

    <article

      className={`flip-card${isFlipped ? " flip-card--flipped" : ""}${clicked ? " flip-card--clicked" : ""}`}

      onClick={handleCardClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        if (!flipped) setClicked(false);
      }}

      onKeyDown={(e) => {

        if (e.key === "Enter" || e.key === " ") {

          e.preventDefault();

          setFlipped((f) => !f);
          setClicked(true);

        }

      }}

      role="button"

      tabIndex={0}

      aria-label={`${product.title} — tap to flip card`}

    >

      <div className="flip-card__inner">

        <div className="flip-card__face flip-card__face--front">

          <img src={product.image} alt={product.title} className="flip-card__image" loading="lazy" />

          <div className="flip-card__front-shade" />

          <h3 className="flip-card__title">{product.title}</h3>

        </div>



        <div className="flip-card__face flip-card__face--back">

          <h3 className="flip-card__back-title">{product.title}</h3>

          <p className="flip-card__desc">{product.description}</p>

          <Link

            to={detailLink}

            className="flip-card__link"

            onClick={(e) => e.stopPropagation()}

          >

            View All Products

            <ArrowRight size={16} />

          </Link>

        </div>

      </div>

    </article>

  );

}



export default function ProductsExport() {

  return (

    <section className="products-export" id="products" aria-labelledby="products-export-heading">

      <div className="products-export__inner">

        <h2 id="products-export-heading" className="products-export__heading">

          Our Products <span className="products-export__heading-accent">(Export)</span>

        </h2>



        <div className="products-export__grid">

          {exportProducts.map((product) => (

            <ProductFlipCard key={product.id} product={product} />

          ))}

        </div>



        <div className="products-export__actions">

          <Link to="/products/export" className="products-export__cta">

            Explore Full Product Range

            <ArrowRight size={18} />

          </Link>

          <button onClick={downloadAllBrochures} className="products-export__cta products-export__cta--outline" type="button">

            <Download size={18} />

            Download Brochure

          </button>

        </div>

      </div>

    </section>

  );

}
