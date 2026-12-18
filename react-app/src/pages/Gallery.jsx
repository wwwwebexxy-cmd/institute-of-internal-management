import React, { useEffect, useMemo, useState } from 'react';
import { galleryItems } from '../data/galleryData';
import '../styles/Gallery.css';

function Gallery() {
  const [failedImages, setFailedImages] = useState({});
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleItems = useMemo(
    () => galleryItems.filter((item) => !failedImages[item.src]),
    [failedImages]
  );

  const activeItem =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visibleItems.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visibleItems.length]);

  return (
    <>
      <title>Captured Moments | Team Ikigai Gallery</title>
      <meta name="description" content="View photos and memories of Team Ikigai's community activities, social service events, summer camps, and cultural gatherings in Pandikkad." />

      {/* Inner Banner */}
      <div className="breadcumb-area-gallery">
        <div className="breadcrumb-overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-content">
                <h1>Captured Moments</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="img-gallery">
        <div className="container">
          <div className="ao-section-content">
            <div className="row g-2 g-sm-3 g-md-4">
              {visibleItems.map((item, index) => (
                <div key={item.src} className="col-6 col-md-4">
                  <button
                    type="button"
                    className="ao-our-classes-bx gallery-card"
                    onClick={() => setActiveIndex(index)}
                    aria-label={item.alt}
                  >
                    <img
                      src={item.src}
                      className="gallery-img"
                      alt={item.alt}
                      loading={index < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.src]: true }))
                      }
                    />
                    {item.eventTitle && (
                      <span className="gallery-caption-chip">{item.eventTitle}</span>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            aria-label="Close image preview"
            onClick={() => setActiveIndex(null)}
          >
            &times;
          </button>

          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
            }}
          >
            &#8249;
          </button>

          <div className="gallery-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="gallery-lightbox-img"
            />
          </div>

          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % visibleItems.length);
            }}
          >
            &#8250;
          </button>

          <div className="gallery-lightbox-meta" onClick={(e) => e.stopPropagation()}>
            {activeItem.eventTitle || 'Team Ikigai Moment'}
            <span className="gallery-lightbox-count">
              {activeIndex + 1} / {visibleItems.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;
