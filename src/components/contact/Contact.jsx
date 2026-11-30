
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  modelType: "",
  budget: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = `Model Enquiry from ${formData.name}`;

    const body = `
Hello Aminga Studios,

I would like to make an enquiry about a miniature model.

Name: ${formData.name}
Email: ${formData.email}
Model Type: ${formData.modelType || "Not specified"}
Budget: ${formData.budget || "Not specified"}

Project Details:
${formData.message}

I look forward to hearing from you.

Thank you,
${formData.name}
`;

    const mailtoLink =
      `mailto:vincentonditi111@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <div className="contact-eyebrow">
            <span>GET IN TOUCH</span>
            <i />
          </div>

          <h1>
            Let's Bring Your
            <br />
            <em>Ideas to Life.</em>
          </h1>

          <p>
            Every remarkable miniature begins with an idea.
            Tell us what you have in mind, and let's explore
            how we can bring it to life through thoughtful
            craftsmanship and attention to detail.
          </p>

          <div className="contact-hero-note">
            <span className="contact-note-line" />
            <span>WE'D LOVE TO HEAR FROM YOU</span>
          </div>
        </div>

        <div className="contact-hero-decoration">
          <span>AMINGA</span>
          <span>STUDIOS</span>
          <div />
          <small>CRAFTED IN MINIATURE</small>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-main">

        {/* LEFT INFORMATION */}
        <div className="contact-information">
          <div className="contact-eyebrow">
            <span>START A CONVERSATION</span>
            <i />
          </div>

          <h2>
            Have a model
            <br />
            <em>in mind?</em>
          </h2>

          <p className="contact-intro">
            Whether you have a finished design, a collection of
            inspiration images or just the beginning of an idea,
            we're ready to listen.
          </p>

          <div className="contact-detail">
            <span className="contact-detail-label">EMAIL US</span>

            <a href="mailto:vincentonditi111@gmail.com">
              vincentonditi111@gmail.com
              <span>↗</span>
            </a>
          </div>

          <div className="contact-divider" />

          <div className="contact-detail">
            <span className="contact-detail-label">WHAT CAN WE CREATE?</span>

            <ul className="contact-services">
              <li>Residential miniature models</li>
              <li>Custom architectural scale models</li>
              <li>Miniature display pieces</li>
              <li>Personalised model projects</li>
            </ul>
          </div>

          <div className="contact-quote">
            <span>“</span>
            <p>
              Big ideas deserve to be seen from a different perspective.
            </p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span>01 — YOUR DETAILS</span>
            <h3>Tell us about your idea.</h3>
            <p>
              Complete the details below and we'll help you take
              the next step.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name *</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="model-type">What would you like made?</label>
                <select
                  id="model-type"
                  name="modelType"
                  value={formData.modelType}
                  onChange={handleChange}
                >
                  <option value="">Select model type</option>
                  <option value="Residential miniature model">
                    Residential miniature model
                  </option>
                  <option value="Custom architectural scale model">
                    Architectural scale model
                  </option>
                  <option value="Miniature display piece">
                    Miniature display piece
                  </option>
                  <option value="Personalised miniature">
                    Personalised miniature
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-budget">Estimated Budget</label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select a budget range</option>
                  <option value="Below KSh 10,000">
                    Below KSh 10,000
                  </option>
                  <option value="KSh 10,000 – 30,000">
                    KSh 10,000 – 30,000
                  </option>
                  <option value="KSh 30,000 – 60,000">
                    KSh 30,000 – 60,000
                  </option>
                  <option value="KSh 60,000 – 100,000">
                    KSh 60,000 – 100,000
                  </option>
                  <option value="Above KSh 100,000">
                    Above KSh 100,000
                  </option>
                  <option value="Not sure yet">
                    Not sure yet
                  </option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Tell us about your project *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Describe your idea, the model you have in mind, preferred dimensions, details or anything else you'd like us to know..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Your Enquiry
              <span>↗</span>
            </button>

            <p className="contact-form-note">
              Your email application will open with your enquiry prepared
              for sending.
            </p>
          </form>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="contact-closing">
        <div className="contact-closing-inner">
          <div className="contact-eyebrow">
            <span>THE ART OF MINIATURE</span>
            <i />
          </div>

          <h2>
            Small in Scale.
            <br />
            <em>Remarkable in Detail.</em>
          </h2>

          <p>
            Discover the care, creativity and craftsmanship
            behind every Aminga Studios creation.
          </p>

          <Link to="/craftsmanship" className="contact-closing-link">
            Explore Our Craftsmanship <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Contact;
