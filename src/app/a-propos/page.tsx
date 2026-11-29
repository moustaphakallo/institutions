import Link from "next/link";
import { PageShell } from "@/components/site";

export default function About() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="hero compact">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85"
          alt="Bureaux de DTK Corporation"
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
            <div className="eyebrow">À propos</div>
            <h1>À propos de DTK Corporation</h1>
            <p>
              Une entreprise guinéenne engagée pour le développement durable.
            </p>
          </div>
        </div>
      </section>

      {/* NOTRE HISTOIRE */}
      <section className="section">
        <div className="container split">
          <div className="split-image">
            <img
              src="https://images.unsplash.com/photo-1521790797524-b2497295b8a0?auto=format&fit=crop&w=1000&q=85"
              alt="Équipe professionnelle"
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div className="copy">
            <div className="eyebrow">Notre histoire</div>
            <h2>Bâtir aujourd'hui, pour demain</h2>

            <p>
              DTK Corporation SARL est une entreprise multisectorielle
              spécialisée dans le BTP, l'agro-alimentaire, la formation,
              l'élevage et le froid. Nous contribuons au développement
              économique de la Guinée.
            </p>

            <p>
              Notre approche repose sur la rigueur, la proximité avec nos
              partenaires et une vision de long terme.
            </p>

            <Link className="button button-primary" href="/contact">
              Nous contacter →
            </Link>
          </div>
        </div>
      </section>

      {/* NOS VALEURS */}
      <section className="section pale">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Nos valeurs</div>
            <h2>Les piliers de notre engagement</h2>
          </div>

          <div className="grid-3">
            {[
              ["Intégrité", "Nous agissons avec transparence et honnêteté."],
              ["Innovation", "Nous recherchons des solutions adaptées."],
              [
                "Engagement",
                "Nous sommes pleinement responsables de nos missions.",
              ],
              [
                "Durabilité",
                "Nous développons des projets bénéfiques pour les générations futures.",
              ],
              ["Qualité", "Nous visons l'excellence dans chaque réalisation."],
              ["Proximité", "Nous restons à l'écoute de nos partenaires."],
            ].map(([title, text]) => (
              <div className="card card-body" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
