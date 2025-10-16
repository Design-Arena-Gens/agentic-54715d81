export function CTASection() {
  return (
    <section className="container" aria-labelledby="cta-title">
      <div className="cta-banner" id="contact">
        <div className="badge-inline">Cart, catering & events</div>
        <strong id="cta-title">Bring Sunny Franks to your next sunlit gathering</strong>
        <p className="tagline">
          From waterfront weddings to rooftop happy hours, our mobile kitchen rolls in with curated dogs,
          sparkling lemonades, and a soundtrack your guests will crave.
        </p>
        <div className="cta-actions">
          <a className="cta-primary" href="mailto:hello@sunnyfranks.com">
            Book the cart
          </a>
          <a className="cta-secondary" href="tel:+1234567890">
            Talk catering
          </a>
        </div>
      </div>
    </section>
  );
}
