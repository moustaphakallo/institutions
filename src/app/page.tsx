import Link from "next/link";
import { PageShell } from "@/components/site";

const services = [
  [
    "btp",
    "BTP",
    "Construction et rénovation de bâtiments, infrastructures et travaux publics en Guinée.",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "agro-alimentaire",
    "Agro-alimentaire",
    "Transformation et valorisation du riz guinéen et des produits agricoles locaux.",
    "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "formation",
    "Formation",
    "Formations pratiques de deux à trois mois pour jeunes diplômés et professionnels.",
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "elevage",
    "Élevage",
    "Activités d'élevage et valorisation des produits issus de l'économie agricole locale.",
    "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "froid",
    "Froid & Climatisation",
    "Vente, installation, maintenance et dépannage de climatisation.",
    "https://images.unsplash.com/photo-1631545806609-4f7d0e6b1a20?auto=format&fit=crop&w=900&q=85",
  ],
];

export default function Home() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=88"
          alt="Bâtiment moderne"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        />

        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">
              Professionnalisme · Qualité · Satisfaction
            </div>
            <h1>Professionnalisme, Qualité, Satisfaction</h1>
            <p>
              Une entreprise guinéenne multisectorielle au service des
              particuliers, des entreprises et des institutions.
            </p>
            <Link className="button button-primary" href="/contact">
              Découvrir nos services →
            </Link>
          </div>
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="section">
        <div className="container split">
          <div className="copy">
            <div className="eyebrow">DTK Corporation SARL</div>
            <h2>Une entreprise guinéenne, plurielle et engagée</h2>
            <p>
              DTK Corporation SARL intervient dans le BTP, l'agro-alimentaire,
              la formation, l'élevage, le froid et la climatisation avec un
              engagement fort sur la qualité et la sécurité.
            </p>
            <Link className="button button-primary" href="/a-propos">
              En savoir plus →
            </Link>
          </div>

          <div className="stats">
            <div className="stat">
              <strong>6</strong>
              <span>Domaines d'expertise</span>
            </div>
            <div className="stat">
              <strong>4</strong>
              <span>Villes d'intervention</span>
            </div>
            <div className="stat">
              <strong>3</strong>
              <span>Mois de formation</span>
            </div>
            <div className="stat">
              <strong>10+</strong>
              <span>Compétences clés</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section pale">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Nos expertises</div>
            <h2>Six domaines d'intervention</h2>
            <p>
              Des solutions adaptées pour accompagner les particuliers, les
              entreprises et les institutions en Guinée.
            </p>
          </div>

          <div className="grid-3">
            {services.map(([slug, title, description, image]) => (
              <article className="card" key={slug}>
                <div className="card-image">
                  <img
                    src={image}
                    alt={title}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div className="card-body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link className="card-link" href={`/services/${slug}`}>
                    Découvrir →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="dark-section">
        <div className="container">
          <div className="section-heading" style={{ color: "#fff" }}>
            <div className="eyebrow">Nos engagements</div>
            <h2>Politique QHSSE</h2>
            <p style={{ color: "#d0daf1" }}>
              Trois principes au cœur de notre démarche.
            </p>
          </div>

          <div className="feature-grid">
            <div className="feature">
              <div className="feature-icon">✓</div>
              <h3>Zéro accident</h3>
              <p>La sécurité est une priorité dans nos opérations.</p>
            </div>

            <div className="feature">
              <div className="feature-icon">◆</div>
              <h3>Zéro dommage</h3>
              <p>Nous protégeons nos équipements et l'environnement.</p>
            </div>

            <div className="feature">
              <div className="feature-icon">★</div>
              <h3>Zéro compromis sur la qualité</h3>
              <p>Chaque réalisation répond à nos exigences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* REALISATIONS */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Portfolio</div>
            <h2>Nos réalisations</h2>
            <p>Un aperçu de projets menés en Guinée.</p>
          </div>

          <div className="grid-3">
            {[
              [
                "Programme de formation pour jeunes diplômés",
                "Formation",
                "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
              ],
              [
                "Installation de climatisation centrale",
                "Froid",
                "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85",
              ],
              [
                "Aménagement d'une unité de transformation",
                "Agro-alimentaire",
                "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
              ],
            ].map(([title, category, image]) => (
              <article className="card" key={title}>
                <div className="card-image">
                  <img
                    src={image}
                    alt={title}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div className="card-body">
                  <span className="eyebrow">{category}</span>
                  <h3>{title}</h3>
                  <Link className="card-link" href="/realisations">
                    Découvrir →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOUS-TRAITANCE */}
      <section className="cta">
        <h2>Besoin de sous-traitance ?</h2>
        <p>
          DTK Corporation travaille en sous-traitance dans tous ses domaines
          d'expertise.
        </p>
        <Link className="button button-light" href="/sous-traitance">
          Découvrir la sous-traitance →
        </Link>
      </section>
    </PageShell>
  );
}
