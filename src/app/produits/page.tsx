import { PageShell } from "@/components/site";

const products = [
  [
    "Agro-alimentaire",
    "Riz guinéen — Qualité supérieure",
    "Riz cultivé localement, sélectionné pour sa qualité.",
    "Sac 25 kg",
    "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Élevage",
    "Viande fraîche",
    "Poulets et viandes élevés en Guinée.",
    "À la commande",
    "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Agro-alimentaire",
    "Riz étuvé",
    "Riz étuvé selon un procédé traditionnel.",
    "Sac 5 kg / 10 kg",
    "https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Élevage",
    "Volaille fermière",
    "Poulets fermiers élevés avec soin.",
    "Par lot",
    "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Agro-alimentaire",
    "Farine de riz guinéen",
    "Farine locale pour pâtisseries et préparations.",
    "Poche 1 kg",
    "https://images.unsplash.com/photo-1587556930721-df0a0c1d9f5e?auto=format&fit=crop&w=900&q=85",
  ],
];

export default function Products() {
  return (
    <PageShell>
      <section
        className="hero compact"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">Catalogue</div>
            <h1>Nos produits</h1>
            <p>
              Produits agro-alimentaires et de l'élevage, valorisés en Guinée.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {products.map(([cat, title, desc, pack, image]) => (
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
                  <span className="eyebrow">{cat}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <small>{pack}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
