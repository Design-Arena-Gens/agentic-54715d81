import { specials } from "@/lib/siteData";

export function SpecialsSection() {
  return (
    <section className="container" id="specials" aria-labelledby="specials-title">
      <span className="pill">This Week&apos;s Glow</span>
      <h2 className="section-title" id="specials-title">
        Cart-only exclusives
      </h2>
      <p className="section-subtitle">
        Seasonal flair and sunset combos crafted for our rotating stops. Catch them before they roll away.
      </p>
      <div className="grid grid-2" role="list">
        {specials.map((special) => (
          <article className="special-card" key={special.name} role="listitem">
            <div className="badge-inline">Chef curated</div>
            <h3>{special.name}</h3>
            <p>{special.description}</p>
            <div className="menu-meta" style={{ marginTop: "2rem" }}>
              <span className="special-price">{special.price}</span>
              <span>{special.availability}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
