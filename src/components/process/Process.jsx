
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Process.css";

const steps = [
  {
    number: "01",
    title: "Share Your Idea",
    duration: "The Beginning",
    detail:
      "Tell us what you would like brought to life. Share photographs, reference images, sketches, drawings or an existing design. Whether you have a clear concept or just an idea, we begin by understanding your vision and what you want the finished miniature model to represent.",
  },
  {
    number: "02",
    title: "Concept & Model Planning",
    duration: "Planning Stage",
    detail:
      "We discuss the model type, dimensions, scale, materials, colours and level of detail. Together, we establish the overall appearance, key features and presentation style before production begins. You receive a clear quotation and estimated completion timeline.",
  },
  {
    number: "03",
    title: "Crafting the Miniature",
    duration: "Production Stage",
    detail:
      "This is where the idea starts taking shape. We carefully cut, shape and assemble the different components, creating miniature structures, walls, roofs, windows, doors and other defining features with attention to proportion and precision.",
  },
  {
    number: "04",
    title: "Detailing & Finishing",
    duration: "Finishing Stage",
    detail:
      "We bring the miniature to life through careful detailing, colour application, textures and finishing touches. From the smallest architectural features to the overall presentation, every element is considered to create a cohesive and visually appealing model.",
  },
  {
    number: "05",
    title: "Final Review & Delivery",
    duration: "Completion",
    detail:
      "Before handover, we inspect the finished model to ensure the details, finish and presentation meet the agreed expectations. Your completed miniature is carefully packaged and prepared for collection or delivery.",
  },
];

const checklist = [
  "Reference photographs, inspiration images, sketches or drawings",
  "An idea of the model you would like us to create",
  "Preferred model dimensions or scale, if already known",
  "Any specific colours, materials or miniature details you would like included",
  "Your intended purpose and preferred completion date",
];

const faqs = [
  {
    question: "What do I need to provide to get started?",
    answer:
      "You can start with photographs, inspiration images, sketches, drawings or even a simple description of what you have in mind. If you have architectural plans or 3D renders, those can also help us understand the structure and details you would like represented.",
  },
  {
    question: "Do I need architectural drawings before ordering a model?",
    answer:
      "No. Professional drawings are helpful for certain projects, but they are not a requirement for every model. We can discuss your idea using reference photographs, sketches and other available information to establish what is possible.",
  },
  {
    question: "Can I request a custom miniature model?",
    answer:
      "Absolutely. Our models are created around individual ideas and requirements. You can discuss the type of structure, dimensions, colours, materials, level of detail and presentation style you have in mind.",
  },
  {
    question: "How long does it take to make a scale model?",
    answer:
      "Production time depends on the size, complexity, materials and level of detailing required. Once we understand your project, we provide an estimated completion timeline before work begins.",
  },
  {
    question: "Can I request changes while my model is being made?",
    answer:
      "We encourage communication throughout the making process. Progress updates help us confirm important details and address agreed adjustments where possible. Significant changes after production has started may affect the cost and completion time.",
  },
  {
    question: "Do you package and deliver completed models?",
    answer:
      "Yes. We take care to prepare completed models for safe handling and transportation. Collection or delivery arrangements can be discussed when your project is ready.",
  },
  {
    question: "Can I order a model as a gift or display piece?",
    answer:
      "Yes. A custom miniature can be a distinctive display piece, personal keepsake or thoughtful gift. We can discuss the design, presentation and finishing details to suit the occasion.",
  },
];

function Process() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <div className="process-page">

      {/* HERO */}
      <section className="process-hero">
        <div className="process-eyebrow">
          <span>HOW WE CREATE</span>
          <i />
        </div>

        <h1>
          Your Idea,
          <br />
          <em>Made Miniature.</em>
        </h1>

        <p>
          Every miniature begins with an idea. Through thoughtful planning,
          hands-on craftsmanship and attention to detail, we transform
          concepts and inspiration into beautifully finished physical
          scale models.
        </p>
      </section>

      {/* WORKFLOW + PREPARATION CHECKLIST */}
      <section className="process-main">
        <div className="process-steps-col">
          {steps.map((step) => (
            <article key={step.number} className="process-step-card">
              <div className="process-step-num">{step.number}</div>

              <div className="process-step-body">
                <div className="process-step-top">
                  <h2>{step.title}</h2>
                  <span>{step.duration}</span>
                </div>

                <p>{step.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <aside className="process-prep-box">
          <div className="process-eyebrow">
            <span>LET'S GET STARTED</span>
            <i />
          </div>

          <h2>A little inspiration goes a long way.</h2>

          <p>
            To help us understand your vision and prepare an accurate
            quotation, here are a few things you can share with us:
          </p>

          <ul className="process-checklist">
            {checklist.map((item) => (
              <li key={item}>
                <span>✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link to="/#contact" className="process-primary-btn">
            Tell Us Your Idea <span>↗</span>
          </Link>
        </aside>
      </section>

      {/* FAQ SECTION */}
      <section className="process-faq">
        <div className="process-faq-inner">

          <div className="process-faq-heading">
            <div className="process-eyebrow">
              <span>FREQUENTLY ASKED QUESTIONS</span>
              <i />
            </div>

            <h2>
              Everything you need to know
              <em> before we create.</em>
            </h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`faq-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>

                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-panel">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="process-cta">
        <div className="process-cta-inner">
          <div>
            <h3>Have an idea worth bringing to life?</h3>
            <p>
              Let's turn your inspiration into a miniature masterpiece.
            </p>
          </div>

          <div className="process-cta-actions">
            <Link
              to="/craftsmanship"
              className="process-secondary-link"
            >
              Explore Our Craftsmanship
            </Link>

            <Link to="/#contact" className="process-primary-btn">
              Start a Conversation <span>→</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Process;
