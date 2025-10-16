export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-card">
          <span className="pill">Gourmet Hot Dogs • Sun-drenched Vibes</span>
          <h1 className="hero-title" id="hero-title">
            Sizzle under the sun with Sunny Franks
          </h1>
          <p className="hero-description">
            Roll up to the city&apos;s happiest hot dog cart for brioche buns, seared franks, bold toppings,
            and friendly banter. Follow the aroma, stay for the golden hour glow.
          </p>
          <div className="hero-badges" role="list">
            <span className="hero-badge" role="listitem">
              Crafted daily
            </span>
            <span className="hero-badge" role="listitem">
              Punch card perks
            </span>
            <span className="hero-badge" role="listitem">
              Vegan options
            </span>
          </div>
          <div className="cta-actions">
            <a className="cta-primary" href="#schedule">
              Track the cart
            </a>
            <a className="cta-secondary" href="#menu">
              Explore the menu
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <strong>12</strong>
              <span>signature toppings</span>
            </div>
            <div className="stat-card">
              <strong>4</strong>
              <span>weekly locations</span>
            </div>
            <div className="stat-card">
              <strong>98%</strong>
              <span>happy cravings</span>
            </div>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div className="hero-image" aria-hidden="true" />
          <div className="floating-sign">
            Grand Opening <small>Fri 4 PM</small>
          </div>
        </div>
      </div>
    </section>
  );
}
