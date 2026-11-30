import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

// Automatically imports all gallery images from src/assets/images
const imageModules = import.meta.glob(
  "../../assets/images/*.{jpg,jpeg,png,webp}",
  { eager: true }
);

const EXCLUDED_FILES = ["gati-logo", "v logo", "edit-home"];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const galleryItems = useMemo(() => {
    return Object.entries(imageModules)
      .filter(([path]) => {
        const lower = path.toLowerCase();
        return !EXCLUDED_FILES.some((excluded) => lower.includes(excluded));
      })
      .map(([path, mod]) => {
        const fileName = path.split("/").pop() || "";
        const baseName = fileName.replace(/\.[^/.]+$/, "");
        const numericMatch = baseName.match(/\d+/);
        const sortOrder = numericMatch ? parseInt(numericMatch[0], 10) : 9999;

        return {
          id: fileName,
          src: mod.default,
          title: `Architectural Study ${baseName.toUpperCase()}`,
          subtitle: "Handcrafted Scale Model",
          sortOrder,
        };
      })
      .sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
  }, []);

  const featuredItem = galleryItems[0];
  const masonryItems = galleryItems.slice(1);

  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  };

  const showNext = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, galleryItems.length]);

  const activeItem =
    selectedIndex !== null ? galleryItems[selectedIndex] : null;

  return (
    <div className="gallery-page">
      {/* HEADER */}
      <section className="gallery-header">
        <div className="gallery-eyebrow">
          <span>ARCHIVE &amp; PORTFOLIO</span>
          <i />
        </div>

        <h1>
          Selected Works &amp;
          <br />
          <em>Scale Models.</em>
        </h1>

        <p>
          Explore our collection of bespoke residential, commercial, and
          conceptual architectural models crafted at Aminga Studios. Click any
          piece to inspect the details up close.
        </p>
      </section>

      {/* FEATURED LARGE SHOWCASE + MASONRY GRID */}
      <section className="gallery-showcase">
        {featuredItem && (
          <article
            className="gallery-featured"
            onClick={() => setSelectedIndex(0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setSelectedIndex(0)}
          >
            <div className="gallery-featured-image">
              <img src={featuredItem.src} alt={featuredItem.title} />
              <div className="gallery-card-overlay">
                <span className="gallery-badge">FEATURED COMMISSION</span>
                <div className="gallery-card-meta">
                  <div>
                    <small>01</small>
                    <h2>{featuredItem.title}</h2>
                  </div>
                  <span className="gallery-expand-btn">Enlarge ↗</span>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* MASONRY GRID */}
        <div className="gallery-masonry">
          {masonryItems.map((item, idx) => {
            const actualIndex = idx + 1;
            const displayNumber = String(actualIndex + 1).padStart(2, "0");

            return (
              <article
                key={item.id}
                className="masonry-item"
                onClick={() => setSelectedIndex(actualIndex)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === "Enter" && setSelectedIndex(actualIndex)
                }
              >
                <div className="masonry-image-wrap">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                  />
                  <div className="masonry-overlay">
                    <span className="masonry-number">{displayNumber}</span>
                    <div className="masonry-caption">
                      <h3>{item.title}</h3>
                      <span>View Fullscreen ↗</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="gallery-footer">
        <Link to="/" className="gallery-logo">
          <span>AMINGA</span>
          <small>STUDIOS</small>
        </Link>

        <p>Architectural models, thoughtfully crafted.</p>

        <div className="gallery-footer-bottom">
          <span>© {new Date().getFullYear()} Aminga Studios.</span>
          <Link to="/">Back to Home ↑</Link>
        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      {activeItem && (
        <div
          className="lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close enlarged image"
          >
            ✕
          </button>

          {galleryItems.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                onClick={showPrev}
                aria-label="Previous image"
              >
                ‹
              </button>

              <button
                type="button"
                className="lightbox-nav lightbox-next"
                onClick={showNext}
                aria-label="Next image"
              >
                ›
              </button>
            </>
          )}

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={activeItem.src} alt={activeItem.title} />
            <div className="lightbox-caption">
              <span>
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(galleryItems.length).padStart(2, "0")}
              </span>
              <h3>{activeItem.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;