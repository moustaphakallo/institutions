"use client";

import { useState } from "react";
import { PageShell } from "@/components/site";

const projects = [
  [
    "Formation",
    "Programme de formation pour jeunes diplômés",
    "Formation de 50 jeunes diplômés aux techniques de construction moderne.",
    "Conakry",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Froid",
    "Installation de climatisation centrale",
    "Installation et maintenance dans un immeuble de bureaux.",
    "Conakry",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Agro-alimentaire",
    "Aménagement d'une unité de transformation",
    "Transformation du riz guinéen à Dinguiraye.",
    "Dinguiraye",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "BTP",
    "Construction d'un complexe résidentiel",
    "Construction d'un ensemble de logements à Hamdallaye.",
    "Hamdallaye",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
  ],
];

export default function Realisations() {
  const [filter, setFilter] = useState("Toutes");

  const visible =
    filter === "Toutes" ? projects : projects.filter((p) => p[0] === filter);

  return (
    <PageShell>
      <section
        className="hero compact"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">Portfolio</div>
            <h1>Nos réalisations</h1>
            <p>Un aperçu de nos projets en Guinée.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters">
            {["Toutes", "BTP", "Agro-alimentaire", "Froid", "Formation"].map(
              (item) => (
                <button
                  key={item}
                  className={`filter ${filter === item ? "active" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ),
            )}
          </div>

          <div className="grid-3">
            {visible.map(([cat, title, desc, location, image]) => (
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
                  <small>⌖ {location}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
