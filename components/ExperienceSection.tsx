import { features } from "@/lib/siteData";

export function ExperienceSection() {
  return (
    <section className="container" aria-labelledby="experience-title">
      <span className="pill">Cart Culture</span>
      <h2 className="section-title" id="experience-title">
        The Sunny experience
      </h2>
      <p className="section-subtitle">
        More than a quick bite—it&apos;s a golden hour ritual with curated music, playful pairings, and a
        welcoming crew.
      </p>
      <div className="four-grid" role="list">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title} role="listitem">
            <span aria-hidden="true">{feature.icon}</span>
            <strong>{feature.title}</strong>
            <p>{feature.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
