"use client";

import { useMemo } from "react";

const navItems = [
  { label: "Menu", href: "#menu" },
  { label: "Specials", href: "#specials" },
  { label: "Schedule", href: "#schedule" },
  { label: "Contact", href: "#contact" }
];

export function Header() {
  const phone = useMemo(() => {
    return "tel:+1234567890";
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          Sunny Franks
        </a>
        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="btn btn-primary" href={phone}>
            Call the Cart
          </a>
        </nav>
      </div>
    </header>
  );
}
