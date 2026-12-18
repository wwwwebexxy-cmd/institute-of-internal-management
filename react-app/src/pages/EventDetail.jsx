import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { upcomingEvents, events, otherPrograms } from '../data/eventsData';
import { galleryImages as sharedGalleryImages } from '../data/galleryData';
import '../styles/EventDetail.css';

function EventDetail() {
  const { slug } = useParams();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [failedGalleryImages, setFailedGalleryImages] = useState({});

  const allEvents = useMemo(() => {
    const merged = [...upcomingEvents, ...events, ...otherPrograms];
    const seen = new Set();
    return merged.filter((item) => {
      const key = item.slug?.trim();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const event = useMemo(
    () => allEvents.find((e) => e.slug === slug || e.slug?.trim() === slug?.trim()),
    [allEvents, slug]
  );

  const eventGallery = useMemo(() => {
    if (!event) return [];
    if (event.gallery && event.gallery.length > 0) return event.gallery;
    const total = sharedGalleryImages.length;
    if (total === 0) return [];
    const startIndex = (Math.abs(Number(event.id) || 0) * 4) % total;
    return Array.from({ length: Math.min(4, total) }, (_, i) => sharedGalleryImages[(startIndex + i) % total]);
  }, [event]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll <= 0) return;
      setScrollProgress((window.scrollY / totalScroll) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    if (!lightboxSrc) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxSrc(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxSrc]);

  if (!event) {
    return (
      <div className="ed-page">
        <div className="ed-shell" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
          <div className="ed-card text-center">
            <h2 className="ed-section-title" style={{ marginBottom: '12px' }}>Event Not Found</h2>
            <p className="ed-description" style={{ marginBottom: '20px' }}>
              The event you are looking for could not be found.
            </p>
            <Link to="/events" className="ed-btn-primary">
              <i className="bi bi-arrow-left"></i>
              Back to Events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (event.isComingSoon) {
    return (
      <div className="ed-page">
        <title>{`${event.title} | Coming Soon | Team Ikigai`}</title>
        <div className="ed-shell" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
          <div className="ed-card text-center">
            <span className="ed-category-badge" style={{ marginBottom: '14px' }}>Coming Soon</span>
            <h1 className="ed-section-title" style={{ marginBottom: '12px' }}>{event.title}</h1>
            <p className="ed-description" style={{ marginBottom: '24px' }}>
              Details for this upcoming event will be announced soon. Stay tuned!
            </p>
            <Link to="/events" className="ed-btn-primary">
              <i className="bi bi-arrow-left"></i>
              Back to Events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const heroImageUrl = event.image ? encodeURI(event.image) : '';
  const visibleGallery = eventGallery.filter((img) => !failedGalleryImages[img]);
  const whatsappLink = `https://wa.me/917356260002?text=${encodeURIComponent(
    `Hello, I'm interested in the event: ${event.title}`
  )}`;

  return (
    <div className="ed-page">
      <title>{`${event.title} | Team Ikigai Event`}</title>
      <meta
        name="description"
        content={
          event.description
            ? `${event.description.slice(0, 155)}...`
            : `Explore the details, schedule, highlights, and photo gallery for the ${event.title} event by Team Ikigai.`
        }
      />

      {/* Scroll Progress */}
      <div className="ed-progress-bar" style={{ width: `${scrollProgress}%` }} />

      <div className="ed-shell">
        {/* HERO */}
        <header
          className="ed-hero"
          style={heroImageUrl ? { backgroundImage: `url("${heroImageUrl}")` } : undefined}
        >
          <div className="ed-hero-overlay" />

          <div className="ed-hero-inner">
            <Link to="/events" className="ed-back-link">
              <i className="bi bi-arrow-left"></i>
              Back to Events
            </Link>

            <div className="row align-items-center g-4">
              <div className="col-12 col-lg-7">
                {event.category && (
                  <span className="ed-category-badge">{event.category}</span>
                )}

                <h1 className="ed-hero-title">{event.title}</h1>

                {event.tagline && (
                  <p className="ed-hero-tagline">{event.tagline}</p>
                )}

                {(event.date || event.location) && (
                  <div className="ed-meta-pills">
                    {event.date && (
                      <div className="ed-meta-pill">
                        <i className="bi bi-calendar3"></i>
                        <span>{event.date}</span>
                      </div>
                    )}
                    {event.location && (
                      <div className="ed-meta-pill">
                        <i className="bi bi-geo-alt"></i>
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="ed-hero-actions">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn-primary"
                  >
                    <i className="bi bi-whatsapp"></i>
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>

              {heroImageUrl && (
                <div className="col-12 col-lg-5">
                  <div className="ed-hero-poster-wrap">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="ed-hero-poster"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ABOUT & OVERVIEW */}
        <section className="ed-section">
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-7">
              <div className="ed-card">
                <div className="ed-section-header">
                  <span className="ed-eyebrow">Event Overview</span>
                  <h2 className="ed-section-title">About the Event</h2>
                </div>

                <p className="ed-description">{event.description}</p>

                {event.aim && (
                  <div className="ed-aim-box">
                    <h3 className="ed-aim-title">Our Aim</h3>
                    <p className="ed-aim-text">{event.aim}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="ed-why-card">
                <div>
                  <h3 className="ed-why-title">Why Join?</h3>
                  <p className="ed-why-text">
                    Be part of a transformative Team Ikigai experience designed to
                    foster community bonding, personal growth, and positive social
                    impact.
                  </p>
                </div>

                <div className="ed-info-list">
                  {event.category && (
                    <div className="ed-info-row">
                      <i className="bi bi-tag-fill"></i>
                      <span>{event.category}</span>
                    </div>
                  )}
                  {event.date && (
                    <div className="ed-info-row">
                      <i className="bi bi-calendar-event-fill"></i>
                      <span>{event.date}</span>
                    </div>
                  )}
                  {event.location && (
                    <div className="ed-info-row">
                      <i className="bi bi-geo-alt-fill"></i>
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        {event.highlights && event.highlights.length > 0 && (
          <section className="ed-section">
            <div className="ed-section-header">
              <span className="ed-eyebrow">What to Expect</span>
              <h2 className="ed-section-title">Event Highlights</h2>
            </div>

            <div className="row g-3 g-md-4">
              {event.highlights.map((h, i) => (
                <div key={i} className="col-12 col-sm-6 col-lg-4">
                  <div className="ed-highlight-card">
                    <span className="ed-highlight-icon">
                      <i className={`bi ${h.icon || 'bi-check-circle-fill'}`}></i>
                    </span>
                    <h3 className="ed-highlight-title">{h.text}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ROADMAP */}
        {event.parts && event.parts.length > 0 && (
          <section className="ed-section">
            <div className="ed-section-header">
              <span className="ed-eyebrow">Program Flow</span>
              <h2 className="ed-section-title">Event Roadmap</h2>
            </div>

            <div className="row g-3 g-md-4">
              {event.parts.map((p, i) => (
                <div key={p.id || i} className="col-12 col-sm-6 col-lg-4">
                  <div className="ed-roadmap-card">
                    <div className="ed-roadmap-top">
                      <span className="ed-step-num">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {p.status && (
                        <span
                          className={`ed-status-badge ${
                            p.status.toLowerCase() === 'completed'
                              ? 'is-completed'
                              : 'is-upcoming'
                          }`}
                        >
                          {p.status}
                        </span>
                      )}
                    </div>
                    <h3 className="ed-roadmap-title">{p.title}</h3>
                    <p className="ed-roadmap-desc">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GALLERY */}
        {visibleGallery.length > 0 && (
          <section className="ed-section">
            <div className="ed-section-header ed-section-header-row">
              <div>
                <span className="ed-eyebrow">Memories</span>
                <h2 className="ed-section-title">Event Gallery</h2>
              </div>
              <Link to="/gallery" className="ed-gallery-more-link">
                View Full Gallery <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="row g-2 g-md-3">
              {visibleGallery.map((img, i) => (
                <div key={img} className="col-6 col-md-3">
                  <button
                    type="button"
                    className="ed-gallery-tile"
                    onClick={() => setLightboxSrc(img)}
                    aria-label={`View ${event.title} photo ${i + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${event.title} Gallery Image ${i + 1}`}
                      className="ed-gallery-img"
                      loading="lazy"
                      onError={() =>
                        setFailedGalleryImages((prev) => ({ ...prev, [img]: true }))
                      }
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="ed-section">
          <div className="ed-cta">
            <h2 className="ed-cta-title">Ready to Join?</h2>
            <p className="ed-cta-text">
              Start your journey with Team Ikigai today. Reach out on WhatsApp to
              participate or learn more.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn-primary"
            >
              <i className="bi bi-whatsapp"></i>
              WhatsApp Now
            </a>
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="ed-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            className="ed-lightbox-close"
            aria-label="Close image preview"
            onClick={() => setLightboxSrc(null)}
          >
            &times;
          </button>
          <img
            src={lightboxSrc}
            alt={event.title}
            className="ed-lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default EventDetail;
