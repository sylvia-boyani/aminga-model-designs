import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

import heroImage from "../../assets/images/4.jpeg";
import detailImage from "../../assets/images/35.jpeg";
import modelImage from "../../assets/images/36.jpeg";
import designerPortrait from "../../assets/images/19.jpeg";
import designerCraft from "../../assets/images/20.jpeg";

function About() {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div
          className="about-hero-image"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <div className="about-eyebrow">
            <span>GET TO KNOW US</span>
            <i />
          </div>

          <h1>
            Where Architectural
            <br />
            Vision <em>Takes Shape.</em>
          </h1>

          <p>
            We transform architectural ideas into carefully crafted physical
            scale models that bring designs to life.
          </p>

          <a href="#story" className="about-gold-button">
            Discover Our Story <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="about-hero-bottom">
          <span>AMINGA STUDIOS</span>
          <span>01 — OUR STORY</span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story" id="story">
        <div className="about-story-image">
          <img
            src={detailImage}
            alt="Architectural model detail"
            loading="lazy"
          />
          <div className="about-image-caption">
            <span>THE ART OF ARCHITECTURAL MODEL MAKING</span>
          </div>
        </div>

        <div className="about-story-content">
          <div className="about-eyebrow">
            <span>OUR STORY</span>
            <i />
          </div>

          <h2>
            Turning ideas into
            <br />
            <em>something tangible.</em>
          </h2>

          <p>
            Architecture begins with an idea — a vision of spaces, structures
            and possibilities. At Aminga Studios, we believe those ideas
            deserve to be experienced beyond drawings and screens.
          </p>

          <p>
            We create physical architectural scale models that give form to
            design concepts. Through thoughtful construction and attention to
            detail, we help make architectural visions easier to see, explore
            and appreciate.
          </p>

          <p>
            Every model is an opportunity to bring a design closer to reality,
            one carefully crafted detail at a time.
          </p>

          <div className="about-story-signature">
            <span />
            <small>AMINGA STUDIOS</small>
          </div>
        </div>
      </section>

      {/* THE DESIGNER */}
      <section className="about-designer">
        <div className="about-designer-inner">
          <div className="about-designer-content">
            <div className="about-eyebrow">
              <span>THE DESIGNER</span>
              <i />
            </div>

            <h2>
              Meet Aminga,
              <br />
              <em>Founder &amp; Lead Model Maker.</em>
            </h2>

            <p>
              Driven by a fascination with spatial proportion, light, and
              tactile materials, Aminga founded Aminga Studios to bridge the
              gap between architectural drawings and physical reality.
            </p>

            <p>
              With a background rooted in architectural design and hands-on
              fabrication, he approaches every commission with a sculptor&apos;s
              eye and an engineer&apos;s discipline—translating blueprints into
              scale models that command attention in client presentations and
              exhibitions.
            </p>

            <blockquote className="about-designer-quote">
              &ldquo;A scale model lets people walk around an idea before a
              single foundation stone is laid.&rdquo;
            </blockquote>

            <div className="about-story-signature">
              <span />
              <small>AMINGA — PRINCIPAL DESIGNER</small>
            </div>
          </div>

          <div className="about-designer-media">
            <div className="designer-primary-image">
              <img
                src={designerPortrait}
                alt="Aminga, Founder and Lead Architectural Model Maker"
                loading="lazy"
              />
            </div>

            <div className="designer-secondary-image">
              <img
                src={designerCraft}
                alt="Aminga crafting an architectural scale model"
                loading="lazy"
              />
              <span>IN THE STUDIO</span>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="about-section-heading">
          <div className="about-eyebrow">
            <span>WHAT GUIDES US</span>
            <i />
          </div>

          <h2>
            Our approach to
            <br />
            <em>every detail.</em>
          </h2>

          <p>
            Good model making is about more than building a miniature structure.
            It is about communicating the vision behind the architecture.
          </p>
        </div>

        <div className="about-values-grid">
          <article className="about-value-card">
            <span className="value-number">01</span>
            <div className="value-symbol">✦</div>
            <h3>Precision</h3>
            <p>
              Careful construction and considered details help ensure each
              model represents its architectural concept clearly.
            </p>
          </article>

          <article className="about-value-card">
            <span className="value-number">02</span>
            <div className="value-symbol">◇</div>
            <h3>Creativity</h3>
            <p>
              We approach each project as an opportunity to translate an
              individual architectural vision into a physical form.
            </p>
          </article>

          <article className="about-value-card">
            <span className="value-number">03</span>
            <div className="value-symbol">✧</div>
            <h3>Craftsmanship</h3>
            <p>
              We value the thought, patience and attention that go into creating
              a well-presented architectural model.
            </p>
          </article>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="about-services">
        <div className="about-services-image">
          <img
            src={modelImage}
            alt="Architectural scale model"
            loading="lazy"
          />
        </div>

        <div className="about-services-content">
          <div className="about-eyebrow">
            <span>WHAT WE DO</span>
            <i />
          </div>

          <h2>
            Architecture,
            <br />
            <em>made tangible.</em>
          </h2>

          <p>
            We focus on physical architectural scale models that help
            communicate the form, layout and character of a proposed design.
          </p>

          <div className="about-service-list">
            <div>
              <span>01</span>
              <h3>Residential Architectural Models</h3>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>

            <div>
              <span>02</span>
              <h3>Commercial Building Models</h3>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>

            <div>
              <span>03</span>
              <h3>Custom Architectural Models</h3>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>

            <div>
              <span>04</span>
              <h3>Architectural Presentation Models</h3>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="about-cta">
        <div className="about-cta-content">
          <div className="about-eyebrow">
            <span>LET&apos;S BUILD YOUR VISION</span>
            <i />
          </div>

          <h2>
            Every great structure
            <br />
            begins with <em>a vision.</em>
          </h2>

          <p>
            Have an architectural project in mind? Let&apos;s discuss how we can
            bring it to life through a carefully crafted scale model.
          </p>

          <a
            href="mailto:vincentonditi111@gmail.com"
            className="about-gold-button"
          >
            Get in Touch <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <Link to="/" className="about-logo">
          <span>AMINGA</span>
          <small>STUDIOS</small>
        </Link>

        <p>Architectural models, thoughtfully crafted.</p>

        <a href="mailto:vincentonditi111@gmail.com">
          vincentonditi111@gmail.com
        </a>

        <div className="about-footer-bottom">
          <span>© {new Date().getFullYear()} Aminga Studios.</span>
          <Link to="/">Back to Home ↑</Link>
        </div>
      </footer>
    </div>
  );
}

export default About;