import React from "react";
import { Link } from "react-router-dom";
import "./Craftsmanship.css";

import craftHeroImg from "../../assets/images/13.jpeg";
import craftDetailImg from "../../assets/images/14.jpeg";

const pillars = [
  {
    number: "01",
    title: "Exact Scale & Proportion",
    description:
      "Every elevation, setback, and massing line is translated from architectural plans into disciplined scale geometry.",
  },
  {
    number: "02",
    title: "Tactile Materials",
    description:
      "Balanced combinations of timber, acrylic, museum board, and fine landscaping give each model weight and clarity.",
  },
  {
    number: "03",
    title: "Clean Hand Finishing",
    description:
      "Crisp edges, deliberate lighting accents, and tidy bases ensure each piece presents cleanly in client reviews.",
  },
];

function Craftsmanship() {
  return (
    <div className="craft-page">
      {/* HERO */}
      <section className="craft-page-hero">
        <div className="craft-page-eyebrow">
          <span>CRAFTSMANSHIP</span>
          <i />
        </div>

        <h1>
          Built with Precision,
          <br />
          <em>Shaped by Hand.</em>
        </h1>

        <p>
          Every scale model at Aminga Studios is crafted to make architectural
          form, depth, and spatial intent immediately clear.
        </p>
      </section>

      {/* SPLIT SHOWCASE (IMAGES 13 & 14) */}
      <section className="craft-page-split">
        <div className="craft-page-media">
          <figure className="craft-frame craft-frame-primary">
            <img
              src={craftHeroImg}
              alt="Architectural scale model craftsmanship — view 13"
            />
          </figure>

          <figure className="craft-frame craft-frame-secondary">
            <img
              src={craftDetailImg}
              alt="Architectural scale model detail — view 14"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="craft-page-copy">
          <div className="craft-page-eyebrow">
            <span>THE STANDARD</span>
            <i />
          </div>

          <h2>
            Details that hold up
            <br />
            <em>up close.</em>
          </h2>

          <p>
            A strong architectural model rewards both a wide glance across a
            room and a closer look at its joints, roof lines, and site context.
            We focus on clean execution so nothing distracts from the design.
          </p>

          <Link to="/gallery" className="craft-page-link">
            Explore the Gallery <span>→</span>
          </Link>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="craft-page-pillars">
        <div className="craft-pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="craft-pillar-card">
              <span>{pillar.number}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* COMPACT CTA */}
      <section className="craft-page-cta">
        <div className="craft-cta-inner">
          <h2>
            Have a project ready to <em>take form?</em>
          </h2>
          <Link to="/#contact" className="craft-cta-button">
            Get in Touch <span>↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Craftsmanship;