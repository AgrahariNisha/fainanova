import ourValuesImg from "../../assets/dirctoroic.png";

export default function Leadership() {
  return (
    <section className="corp-section leadership" id="leadership" aria-labelledby="leadership-heading">
      <div className="corp-section__inner leadership__inner">
        <div className="leadership__photo-wrap">
          <img src={ourValuesImg} alt="Faina director message" className="leadership__photo" loading="lazy" />
        </div>
        <div className="leadership__content">
          <h2 id="leadership-heading" className="leadership__title">
            Director Message
          </h2>
          <p className="leadership__text">
            At Faina Universal, we believe that quality begins at the source and trust is built through
            consistency. Our commitment extends beyond delivering products-we strive to build long-term
            partnerships based on reliability, transparency, and shared growth.
          </p>
          <p className="leadership__text">
            Through strong relationships with growers, adherence to international quality standards, and a
            customer-focused approach, we continue to connect agricultural excellence with global markets.
          </p>
          <p className="leadership__text">
            As we grow, our focus remains unchanged: delivering superior products, creating value for our
            partners, and contributing positively to the communities we serve.
          </p>
          <p className="leadership__text">Thank you for your trust and partnership.</p>
          <p className="leadership__sign">
            [Founder / Managing Director Name]
            <span>Founder &amp; Managing Director</span>
          </p>
        </div>
      </div>
    </section>
  );
}
