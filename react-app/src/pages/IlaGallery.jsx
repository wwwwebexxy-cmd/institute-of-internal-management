import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/IlaEvent.css';

const IlaGallery = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const galleryImages = Array.from({ length: 13 }, (_, i) => ({
    id: i + 1,
    url: `https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-${i + 1}.jpeg`,
    alt: `ILA Festival Moment ${i + 1}`
  }));

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.classList.add('ila-lightbox-active');
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.classList.remove('ila-lightbox-active');
  };

  const nextLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <div className="ila-page">
      {/* Header */}
      <header className={`ila-header ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="ila-header-container">
          <div className="ila-logo">
            <a href="/events/ILA"><img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="ILA Logo" /></a>
          </div>

          <button className="ila-mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>

          <nav className={`ila-nav ${isMenuOpen ? 'open' : ''}`}>
            <div className="nav-links-wrapper">
              <a href="/events/ILA" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="/events/ILA#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="/events/ILA#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="/events/ILA#speakers" onClick={() => setIsMenuOpen(false)}>Speakers</a>
              <a href="/events/ILA#schedule" onClick={() => setIsMenuOpen(false)}>Schedule</a>
              <a href="/events/ILA#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</a>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Gallery Section */}
      <section className="ila-section" style={{ paddingTop: '150px', minHeight: '80vh' }}>
        <div className="ila-container">
          <div style={{ marginBottom: '40px' }}>
            <Link to="/events/ILA" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--ila-green-deep)',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              transition: 'color 0.3s'
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>arrow_back</span>
              <span>Back to ILA Festival</span>
            </Link>
          </div>

          <div className="ila-section-header-modern" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="ila-hero-tag">A Look Back</span>
            <h2 className="ila-section-title-modern">Event <span>Gallery</span></h2>
          </div>

          <div className="ila-full-gallery-grid">
            {galleryImages.map((img, idx) => (
              <div className="gallery-item" key={img.id} onClick={() => openLightbox(idx)} style={{ cursor: 'pointer' }}>
                <img src={img.url} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="ila-lightbox-overlay" onClick={closeLightbox}>
          <button className="ila-lightbox-close" onClick={closeLightbox} aria-label="Close Lightbox">
            <span className="material-symbols-outlined">close</span>
          </button>
          
          <button className="ila-lightbox-arrow arrow-left" onClick={prevLightboxImage} aria-label="Previous Image">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          
          <div className="ila-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="ila-lightbox-img-wrap">
              <img 
                src={galleryImages[lightboxIndex].url} 
                alt={galleryImages[lightboxIndex].alt} 
                className="ila-lightbox-img" 
              />
            </div>
            <div className="ila-lightbox-caption">
              <span className="ila-lightbox-counter">Moment {lightboxIndex + 1} of {galleryImages.length}</span>
              <p className="ila-lightbox-alt">{galleryImages[lightboxIndex].alt}</p>
            </div>
          </div>
          
          <button className="ila-lightbox-arrow arrow-right" onClick={nextLightboxImage} aria-label="Next Image">
            <span className="material-symbols-outlined">arrow_forward_ios</span>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="ila-footer">
        <div className="ila-container">
          <div className="ila-footer-top">
            <div className="footer-logos">
              <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="ILA Logo" className="footer-logo-main" />
            </div>
            
            <p className="footer-intro-text">
              Team Ikigai is an organization dedicated to enriching the quality of life through leadership, art, and literature.
            </p>
          </div>

          <div className="ila-footer-grid-centered">
            <div className="footer-nav-col">
              <h4 className="footer-header-accent">NAVIGATION</h4>
              <div className="footer-links-list">
                <a href="/events/ILA#about">About</a>
                <a href="/events/ILA#features">Features</a>
                <a href="/events/ILA#speakers">Speakers</a>
                <a href="/events/ILA#schedule">Schedule</a>
                <a href="/events/ILA#gallery">Gallery</a>
              </div>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-header-accent">SUPPORT</h4>
              <div className="footer-links-list">
                <a href="mailto:info@teamikigai.com">info@teamikigai.com</a>
                <a href="/">Main Website</a>
                <p className="footer-address-simple">Pandikkad, Malappuram</p>
              </div>
            </div>
          </div>

          <div className="ila-footer-bottom-centered">
            <p>&copy; 2026 Team Ikigai. All rights reserved.</p>
          </div>
        </div>

        <button className="scroll-to-top-btn" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <span className="material-symbols-outlined">north</span>
        </button>
      </footer>
    </div>
  );
};

export default IlaGallery;
