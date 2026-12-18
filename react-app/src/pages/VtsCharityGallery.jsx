import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/VtsCharity.css';

const VtsCharityGallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryImages = Array.from({ length: 14 }, (_, i) => ({
    id: i + 1,
    url: `https://media.raihsuite.com/RS0002/web/VTS-Charity/gallery/charity-gallery-${i + 1}.jpg`,
    alt: `VTS Charity Moment ${i + 1}`
  }));

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.classList.add('vts-lightbox-active');
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.classList.remove('vts-lightbox-active');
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
    <div className="vts-page">
      {/* Standalone Gallery Section */}
      <section className="vts-gallery-section" style={{ paddingTop: '180px' }}>
        <div className="vts-gallery-blobs">
          <div className="vts-gallery-blob blob-1"></div>
          <div className="vts-gallery-blob blob-2"></div>
        </div>
        <div className="vts-container">
          {/* Back to Charity Page Header */}
          <div className="vts-gallery-header" style={{ marginBottom: '80px' }}>
            <Link to="/ikigai-vts-charity" className="vts-gallery-back-link" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--vts-forest)',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '25px',
              transition: 'color 0.3s'
            }}>
              <span className="material-symbols-outlined">arrow_back</span>
              <span>Back to VTS Charity</span>
            </Link>
            
            <h2 className="vts-malayalam-title">
              <span className="vts-title-line-1">സ്നേഹചിത്രങ്ങളുടെ സമ്പൂർണ്ണ ശേഖരം</span>
              <span className="vts-title-line-2" style={{ display: 'block', fontSize: '2.5rem', marginTop: '10px' }}>Complete Charity Gallery</span>
              <div className="vts-title-decoration"></div>
            </h2>
            <p className="vts-gallery-subtitle" style={{ marginTop: '20px' }}>
              Every moment represents a story of hope, a shared smile, and a community coming together.
            </p>
          </div>

          {/* Full Grid (14 Images) */}
          <div className="vts-gallery-grid">
            {galleryImages.map((img, index) => (
              <div 
                key={img.id} 
                className={`vts-gallery-item item-${img.id}`}
                onClick={() => openLightbox(index)}
              >
                <div className="vts-gallery-img-wrap">
                  <img src={img.url} alt={img.alt} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="vts-lightbox-overlay" onClick={closeLightbox}>
          <button className="vts-lightbox-close" onClick={closeLightbox} aria-label="Close Lightbox">
            <span className="material-symbols-outlined">close</span>
          </button>
          
          <button className="vts-lightbox-arrow arrow-left" onClick={prevLightboxImage} aria-label="Previous Image">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          
          <div className="vts-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="vts-lightbox-img-wrap">
              <img 
                src={galleryImages[lightboxIndex].url} 
                alt={galleryImages[lightboxIndex].alt} 
                className="vts-lightbox-img" 
              />
            </div>
            <div className="vts-lightbox-caption">
              <span className="vts-lightbox-counter">Moment {lightboxIndex + 1} of {galleryImages.length}</span>
              <p className="vts-lightbox-alt">{galleryImages[lightboxIndex].alt}</p>
            </div>
          </div>
          
          <button className="vts-lightbox-arrow arrow-right" onClick={nextLightboxImage} aria-label="Next Image">
            <span className="material-symbols-outlined">arrow_forward_ios</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default VtsCharityGallery;
