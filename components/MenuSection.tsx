import { menu } from "@/lib/siteData";

export function MenuSection() {
  return (
    <section className="container" id="menu" aria-labelledby="menu-title">
      <span className="pill">Menu</span>
      <h2 className="section-title" id="menu-title">
        Signature carts & craveables
      </h2>
      <p className="section-subtitle">
        Every dog arrives sizzling with heritage franks, artisan buns, and toppings crafted in-house by our
        culinary crew.
      </p>
      <div className="menu-grid" role="list">
        {menu.map((item) => (
          <article className="menu-card" key={item.name} role="listitem">
            <header>
              <h3>{item.name}</h3>
            </header>
            <p>{item.description}</p>
            <div className="menu-meta">
              <div>
                {item.tags.map((tag) => (
                  <span key={tag} className="badge">
                    {tag}
                  </span>
                ))}
              </div>
              <strong>{item.price}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
