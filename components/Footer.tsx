export function Footer() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="container">
        <div className="footer-top">
          <div>
            <span className="brand">Sunny Franks</span>
            <p style={{ maxWidth: "480px" }}>
              Rolling joy across the city with sizzling classics, seasonal specials, and a crew that remembers your
              favorite toppings.
            </p>
            <div className="newsletter">
              <label htmlFor="email">
                Join our sunshine list
                <br />
                <small>Get weekly routes, secret sauces, and first dibs on new combos.</small>
              </label>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                <button className="btn btn-primary" type="button">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div>
            <h3 id="footer-title">Cart Hours</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
              <li>
                <strong>Golden Hour</strong>
                <br />
                Wed–Fri • 4:00 – 7:30 PM
              </li>
              <li>
                <strong>Late Night Glow</strong>
                <br />
                Sat • 7:00 – 11:00 PM
              </li>
              <li>
                <strong>Brunch Pop-Up</strong>
                <br />
                Sun • 11:00 AM – 2:00 PM
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sunny Franks Cart Co. All rights reserved.</span>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#menu">Menu</a>
            <a href="#specials">Specials</a>
            <a href="#schedule">Schedule</a>
            <a href="#contact">Book</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
