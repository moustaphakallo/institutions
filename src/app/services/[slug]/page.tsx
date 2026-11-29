import Link from "next/link";
import { PageShell } from "@/components/site";

const services: Record<
  string,
  { title: string; description: string; image: string }
> = {
  btp: {
    title: "BTP — Bâtiment et Travaux Publics",
    description:
      "Construction et rénovation de bâtiments, infrastructures et travaux publics en Guinée.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=85",
  },
  "agro-alimentaire": {
    title: "Agro-alimentaire — Valorisation du riz",
    description:
      "Transformation et valorisation du riz guinéen et des produits agricoles locaux.",
    image:
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=1800&q=85",
  },
  formation: {
    title: "Formation — Jeunes diplômés et professionnels",
    description:
      "Formations pratiques de deux à trois mois destinées aux jeunes diplômés et aux professionnels.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=85",
  },
  elevage: {
    title: "Élevage",
    description:
      "Activités d'élevage et valorisation des produits issus de l'économie agricole locale.",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1800&q=85",
  },
  froid: {
    title: "Froid & Climatisation",
    description:
      "Vente, installation, maintenance et dépannage de climatisation.",
    image:
      "https://images.unsplash.com/photo-1631545806609-4f7d0e6b1a20?auto=format&fit=crop&w=1800&q=85",
  },
};

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services[slug] || services.btp;

  return (
    <PageShell>
      <section className="hero compact">
        <img
          src={service.image}
          alt={service.title}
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
            <div className="eyebrow">Nos expertises</div>
            <h1>{service.title}</h1>
            <p>{service.description}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="copy">
            <div className="eyebrow">DTK Corporation</div>
            <h2>Une solution adaptée à vos besoins</h2>

            <p>
              {service.description} Nous combinons expertise locale, méthode
              professionnelle et suivi rigoureux.
            </p>

            <Link className="button button-primary" href="/contact">
              Demander un devis →
            </Link>
          </div>

          <div className="stats">
            <div className="stat">
              <strong>Qualité</strong>
              <span>Exigences maîtrisées</span>
            </div>

            <div className="stat">
              <strong>Sécurité</strong>
              <span>Interventions responsables</span>
            </div>

            <div className="stat">
              <strong>Suivi</strong>
              <span>Accompagnement complet</span>
            </div>

            <div className="stat">
              <strong>Local</strong>
              <span>Expertise guinéenne</span>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
