"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = [
    ["/", "Accueil"],
    ["/a-propos", "À propos"],
    ["/sous-traitance", "Sous-traitance générale"],
    ["/produits", "Produits"],
    ["/realisations", "Réalisations"],
    ["/actualites", "Actualités"],
    ["/partenaires", "Partenaires"],
    ["/contact", "Contact"],
  ];
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div>
            <a href="mailto:moustaphakallo547@gmail.com">
              ✉ moustaphakallo547@gmail.com
            </a>
            <a href="tel:+224661615859">☎ +224 661 61 58 59</a>
          </div>
          <div>
            <a href="#">f</a>
            <a href="#">in</a>
            <a href="#">◎</a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Link className="brand" href="/">
            <span className="brand-mark">
              <span>DTK</span>
            </span>
            <span>
              DTK<small>CORPORATION SARL</small>
            </span>
          </Link>
          <nav className={`nav ${open ? "open" : ""}`}>
            {links.map(([href, label]) => (
              <Link
                key={href}
                className={pathname === href ? "active" : ""}
                href={href}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button" aria-label="Changer de thème">
              ☾
            </button>
            <Link className="button button-primary" href="/contact">
              Nous contacter
            </Link>
            <button
              className="icon-button menu-button"
              aria-label="Menu"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand" style={{ color: "#fff", marginBottom: 16 }}>
            <span className="brand-mark" style={{ borderColor: "#fff" }}>
              <span>DTK</span>
            </span>
            <span>
              DTK<small>CORPORATION SARL</small>
            </span>
          </div>
          <p>Ensemble, construisons un avenir durable</p>
          <p>
            DTK Corporation SARL, une entreprise multisectorielle engagée pour
            le développement durable de la Guinée.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <div className="footer-links">
            <Link href="/">Accueil</Link>
            <Link href="/a-propos">À propos</Link>
            <Link href="/sous-traitance">Sous-traitance générale</Link>
            <Link href="/produits">Produits</Link>
            <Link href="/realisations">Réalisations</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h4>Nos services</h4>
          <div className="footer-links">
            <Link href="/services/btp">BTP</Link>
            <Link href="/services/agro-alimentaire">Agro-alimentaire</Link>
            <Link href="/services/formation">Formation</Link>
            <Link href="/services/elevage">Élevage</Link>
            <Link href="/services/froid">Froid & Climatisation</Link>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <p>
            ✉ moustaphakallo547@gmail.com
            <br />☎ +224 661615859
            <br />⌖ Hamdallaye, Route du Niger, Conakry
          </p>
          <Link
            className="button"
            style={{ background: "#25d366", color: "#fff" }}
            href="https://wa.me/224661615859"
            target="_blank"
          >
            WhatsApp
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 DTK Corporation SARL. Tous droits réservés.</span>
          <span>Mentions légales · Politique de confidentialité</span>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
