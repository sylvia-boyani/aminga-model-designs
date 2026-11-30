import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

import heroImage from "../../assets/images/edit-home.png";
import modelOne from "../../assets/images/twoV.jpeg";
import modelTwo from "../../assets/images/four.jpeg";
import modelThree from "../../assets/images/six.jpeg";
import detailImage from "../../assets/images/three.jpeg";

const models = [
  {
    number: "01",
    title: "Architectural Expression",
    category: "Residential Model",
    image: modelOne,
  },
  {
    number: "02",
    title: "Contemporary Living",
    category: "Modern Architecture",
    image: modelTwo,
  },
  {
    number: "03",
    title: "Designed in Detail",
    category: "Architectural Model",
    image: modelThree,
  },
];

function Home() {
  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div
          className="hero-background"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow">
            <span>ARCHITECTURAL MODEL MAKING</span>
            <i />
          </div>

          <h1>
            Bringing Architectural
            <br />
            Visions <em>to Life.</em>
          </h1>

          <p>
            Exceptional miniature architectural models,
            <br className="desktop-break" />
            crafted with precision and attention to detail.
          </p>

          <div className="hero-actions">
            <a href="#models" className="gold-button">
              Explore Our Models <span aria-hidden="true">→</span>
            </a>

            <a href="#craftsmanship" className="text-link">
              Discover Our Craft
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-index">
            <span />
            01 — PRECISION
          </div>

          <div className="hero-signature">AMINGA STUDIOS</div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section section-container" id="about">
        <div className="intro-label">
          <span className="section-eyebrow">THE ART OF MODEL MAKING</span>
          <span className="gold-line" />
        </div>

        <div className="intro-content">
          <h2>
            More than a model.
            <br />
            <em>A vision brought to life.</em>
          </h2>

          <p>
            At Aminga Studios, we transform architectural ideas into detailed
            physical scale models. Every structure is carefully crafted to
            communicate the design, character and vision behind a space.
          </p>

          <Link to="/about" className="underlined-link">
            Discover Our Story <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* SELECTED MODELS */}
      <section className="models-section" id="models">
        <div className="section-container models-layout">
          <div className="models-intro">
            <div className="section-eyebrow">SELECTED WORK</div>

            <h2>
              Models that make
              <br />
              <em>an impression.</em>
            </h2>

            <p>
              A curated collection of architectural models, showcasing design,
              detail and craftsmanship.
            </p>

            <a href="#contact" className="underlined-link">
              Discuss Your Project <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="models-grid">
            {models.map((model) => (
              <article className="model-card" key={model.number}>
                <div className="model-image">
                  <img
                    src={model.image}
                    alt={`${model.title} — ${model.category}`}
                    loading="lazy"
                  />
                  <span className="model-number">{model.number}</span>

                  <div className="model-overlay">
                    <span>AMINGA STUDIOS</span>
                  </div>
                </div>

                <div className="model-info">
                  <div>
                    <h3>{model.title}</h3>
                    <p>{model.category}</p>
                  </div>

                  <span className="model-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CRAFTSMANSHIP */}
      <section className="craft-section" id="craftsmanship">
        <div className="craft-image">
          <img
            src={detailImage}
            alt="Close-up of architectural scale model craftsmanship"
            loading="lazy"
          />
        </div>

        <div className="craft-content">
          <div className="section-eyebrow">OUR CRAFT</div>

          <h2>
            Small in scale.
            <br />
            <em>Exceptional in detail.</em>
          </h2>

          <p>
            From the first concept to the final presentation, we bring
            architectural designs to life through careful construction,
            thoughtful detailing and precision in every element.
          </p>

          <a href="#process" className="underlined-link">
            Learn About Our Process <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="process-section section-container" id="process">
        <div className="process-heading">
          <div className="section-eyebrow">HOW WE WORK</div>

          <h2>
            A vision. A process.
            <br />
            <em>A remarkable result.</em>
          </h2>

          <p>
            Every model begins with an idea. We work through each stage with
            care to create a detailed physical representation of your
            architectural vision.
          </p>
        </div>

        <div className="process-grid">
          <article className="process-card">
            <span>01</span>
            <h3>Understanding the Vision</h3>
            <p>
              We begin by understanding the architectural concept, drawings and
              project requirements.
            </p>
          </article>

          <article className="process-card">
            <span>02</span>
            <h3>Design & Construction</h3>
            <p>
              We carefully develop the structure, materials and individual
              architectural details.
            </p>
          </article>

          <article className="process-card">
            <span>03</span>
            <h3>Finishing & Presentation</h3>
            <p>
              We refine the details and bring the completed architectural model
              together.
            </p>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="section-eyebrow">
            LET&apos;S CREATE SOMETHING EXCEPTIONAL
          </div>

          <h2>
            Have a vision?
            <br />
            <em>Let&apos;s bring it to life.</em>
          </h2>

          <p>
            Tell us about your architectural project and let&apos;s explore how
            we can turn your ideas into a beautifully crafted physical model.
          </p>

          <a
            href={`https://wa.me/254726958375?text=${encodeURIComponent(
            "Hello Aminga Studios, I would like to start a conversation about a physical architectural scale model."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-button">Start a Conversation <span aria-hidden="true">→</span>
           </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="brand-logo footer-logo">
          <span>AMINGA STUDIOS</span>
          <small>DESIGNS</small>
        </a>

        <p>Architectural models, thoughtfully crafted.</p>

        <a href="mailto:vincentonditi111@gmail.com">
          vincentonditi111@gmail.com  
        </a>
        <p>
          Lavington Mall 6th floor. P.O Box -74801-00200. Nairobi, Kenya
        </p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AMINGA STUDIOS.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default Home;