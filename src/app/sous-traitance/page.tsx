import Link from "next/link";
import { PageShell } from "@/components/site";

export default function Subcontracting() {
  return (
    <PageShell>
      <section
        className="hero compact"
        style={{ position: "relative", overflow: "hidden" }}
      >
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85"
          alt="Collaboration et sous-traitance générale"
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

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-content">
            <div className="eyebrow">Collaboration</div>
            <h1>Sous-traitance générale</h1>
            <p>
              Cadre juridique clair, assurances professionnelles, équipe
              qualifiée.
            </p>
            <Link className="button button-light" href="/contact">
              Confier une mission
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="copy">
            <div className="eyebrow">Notre approche</div>
            <h2>Un partenaire de confiance pour vos missions</h2>
            <p>
              Nous travaillons en sous-traitance dans les domaines du BTP, de
              l'agro-alimentaire, de la formation, de l'élevage et du froid et
              de la climatisation.
            </p>
          </div>

          <div className="card card-body">
            <h3>Domaines ouverts</h3>

            {[
              "BTP — Bâtiment et Travaux Publics",
              "Agro-alimentaire",
              "Formation",
              "Élevage",
              "Froid / Climatisation",
            ].map((item, i) => (
              <p
                key={item}
                style={{
                  borderBottom: "1px solid #edf0f4",
                  padding: "12px 0",
                  margin: 0,
                  color: "#17243b",
                }}
              >
                {i + 1}. {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section pale">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Comment ça marche</div>
            <h2>Un processus simple et transparent</h2>
          </div>

          <div className="process">
            {[
              [
                "Décrivez",
                "Remplissez le formulaire dédié avec les détails de votre mission.",
              ],
              [
                "Échange",
                "Nous analysons vos besoins et proposons un cadre clair.",
              ],
              [
                "Exécution",
                "Nos équipes interviennent selon les standards convenus.",
              ],
              ["Livraison", "Nous assurons remise, suivi et contrôle qualité."],
            ].map(([title, text], i) => (
              <div className="process-card" key={title}>
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Prêt à collaborer ?</h2>
        <p>
          Confiez-nous votre mission. Cadre juridique clair, équipes qualifiées,
          réponse rapide.
        </p>
        <Link className="button button-light" href="/contact">
          Démarrer une mission
        </Link>
      </section>
    </PageShell>
  );
}
