import { PageShell } from "@/components/site";

const news = [
  [
    "Lancement d'engagement pour la politique QHSSE",
    "DTK Corporation engage ses équipes dans une démarche zéro accident.",
    "20 novembre 2026",
    "https://images.unsplash.com/photo-1581092160607-ee227e9a8b17?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Inscription ouvertes aux formations",
    "Les inscriptions aux nouvelles sessions pratiques sont ouvertes.",
    "20 novembre 2026",
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "DTK Corporation lance son programme de transformation du riz",
    "Une nouvelle unité est mise en place en Haute Guinée.",
    "20 novembre 2026",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
  ],
];

export default function News() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="hero compact">
        <img
          src="https://images.unsplash.com/photo-1504714146340-959ca07e1f38?auto=format&fit=crop&w=1800&q=85"
          alt="Actualités DTK Corporation"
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
            <div className="eyebrow">Blog</div>
            <h1>Actualités</h1>
            <p>L'actualité de DTK Corporation.</p>
          </div>
        </div>
      </section>

      {/* ACTUALITES */}
      <section className="section">
        <div className="container">
          <div className="grid-3">
            {news.map(([title, desc, date, image]) => (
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
                  <small>▣ {date}</small>

                  <h3 style={{ marginTop: 12 }}>{title}</h3>

                  <p>{desc}</p>

                  <span className="card-link">Lire la suite →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
