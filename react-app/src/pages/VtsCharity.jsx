import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/VtsCharity.css';

const VtsCharity = () => {
  const [lightboxItem, setLightboxItem] = useState(null);

  const vocationCourses = [
    'Tailoring',
    'Office Administration',
    'Social Media Marketing',
    'CCTV Installation',
    'Welding Course'
  ];

  const pillars = [
    {
      icon: 'school',
      title: 'വിദ്യാകിരണം',
      subtitle: 'Education Support',
      description:
        'അർഹരായ വിദ്യാർത്ഥികൾക്ക് പഠന സാമഗ്രികൾ നൽകിക്കൊണ്ട് അവരുടെ വലിയ സ്വപ്നങ്ങൾക്ക് ചിറകേകാൻ..'
    },
    {
      icon: 'work',
      title: 'തൊഴിൽ കരുത്ത്',
      subtitle: 'Skill & Career Empowerment',
      description:
        'യുവജനങ്ങൾക്ക് സൗജന്യ തൊഴിൽ പരിശീലനവും പരീക്ഷാ കോഴ്സുകളും നൽകി അവരെ സ്വയംപര്യാപ്തരാക്കാൻ..'
    },
    {
      icon: 'accessible_forward',
      title: 'പുതുജീവൻ',
      subtitle: 'Mobility & Care',
      description:
        'ചലനശേഷി നഷ്ടപ്പെട്ട സഹോദരങ്ങൾക്ക് കൃത്രിമ കൈകാലുകൾ വിതരണം ചെയ്തുകൊണ്ട് അവരെ ജീവിതത്തിലേക്ക് തിരികെ നടത്താൻ..'
    }
  ];

  const programmes = [
    {
      icon: 'school',
      title: 'സ്കൂൾ കിറ്റ് വിതരണം',
      subtitle: 'Annual school kit distribution for deserving students'
    },
    {
      icon: 'work',
      title: 'തൊഴിലധിഷ്ഠിത കോഴ്സുകളിൽ പരിശീലനം',
      subtitle: 'Job-oriented skill training programs for youth',
      courses: vocationCourses
    },
    {
      icon: 'history_edu',
      title: 'മത്സര പരീക്ഷാ പരിശീലനം (PSC, SSC, UPSC Etc.)',
      subtitle: 'Competitive exam coaching and mentorship support'
    },
    {
      icon: 'accessible_forward',
      title: 'കൃത്രിമ കൈ/കാൽ (ആർട്ടിഫിഷ്യൽ ലിമ്പ്) വിതരണം',
      subtitle: 'Artificial limb & mobility aid assistance'
    }
  ];

  const equipmentIds = Array.from({ length: 15 }, (_, i) => i + 1);

  const galleryImages = Array.from({ length: 14 }, (_, i) => ({
    id: i + 1,
    url: `https://media.raihsuite.com/RS0002/web/VTS-Charity/gallery/charity-gallery-${i + 1}.jpg`,
    alt: `VTS Charity Moment ${i + 1}`
  }));

  const displayImages = galleryImages.slice(0, 6);

  const openGalleryLightbox = (index) => {
    setLightboxItem({ type: 'gallery', index });
    document.body.classList.add('vts-lightbox-active');
  };

  const openEquipmentLightbox = (id) => {
    setLightboxItem({
      type: 'equipment',
      url: `https://media.raihsuite.com/RS0002/web/VTS-Charity/equipment-${id}.jpg`,
      alt: `Support Equipment #${String(id).padStart(2, '0')}`
    });
    document.body.classList.add('vts-lightbox-active');
  };

  const closeLightbox = () => {
    setLightboxItem(null);
    document.body.classList.remove('vts-lightbox-active');
  };

  const nextLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxItem((prev) =>
      prev?.type === 'gallery'
        ? { ...prev, index: (prev.index + 1) % displayImages.length }
        : prev
    );
  };

  const prevLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxItem((prev) =>
      prev?.type === 'gallery'
        ? {
            ...prev,
            index: (prev.index - 1 + displayImages.length) % displayImages.length
          }
        : prev
    );
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxItem) return;
      if (e.key === 'Escape') closeLightbox();
      if (lightboxItem.type === 'gallery') {
        if (e.key === 'ArrowRight') {
          setLightboxItem((prev) =>
            prev?.type === 'gallery'
              ? { ...prev, index: (prev.index + 1) % displayImages.length }
              : prev
          );
        }
        if (e.key === 'ArrowLeft') {
          setLightboxItem((prev) =>
            prev?.type === 'gallery'
              ? {
                  ...prev,
                  index:
                    (prev.index - 1 + displayImages.length) % displayImages.length
                }
              : prev
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, displayImages.length]);

  const activeLightboxMedia =
    lightboxItem?.type === 'gallery'
      ? displayImages[lightboxItem.index]
      : lightboxItem;

  const whatsappSupportUrl =
    'https://wa.me/919747623207?text=' +
    encodeURIComponent(
      'Hello, I would like to know more about Ikigai-VTS Charity Foundation initiatives and support.'
    );

  return (
    <div className="vts-page">
      <title>Ikigai-VTS Charity Foundation | കാരുണ്യ സംഗമം 2026</title>
      <meta
        name="description"
        content="Ikigai-VTS Charity Foundation initiatives supporting education, vocational skill training, competitive exam coaching, and medical mobility equipment in Pandikkad, Malappuram."
      />

      {/* Hero Section */}
      <section className="vts-hero-section">
        <div className="vts-container">
          <div className="vts-hero-frame">
            <img
              src="https://media.raihsuite.com/RS0002/web/VTS-Charity/charity-hero.png"
              alt="Ikigai-VTS Charity 2026 Banner"
              className="vts-hero-img-full"
            />
          </div>

          <div className="vts-quick-bar">
            <a href="#vts-programmes" className="vts-quick-pill">
              <span className="material-symbols-outlined">volunteer_activism</span>
              <span>Programmes</span>
            </a>
            <a href="#vts-equipments" className="vts-quick-pill">
              <span className="material-symbols-outlined">medical_services</span>
              <span>Medical Aids</span>
            </a>
            <a href="#vts-gallery" className="vts-quick-pill">
              <span className="material-symbols-outlined">photo_library</span>
              <span>Moments</span>
            </a>
            <a
              href={whatsappSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vts-quick-pill is-accent"
            >
              <i className="bi bi-whatsapp"></i>
              <span>Contact for Support</span>
            </a>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vts-vision-modern">
        <div className="vts-container">
          <div className="vts-vision-header">
            <span className="vts-section-eyebrow">
              <span className="material-symbols-outlined">favorite</span>
              <span>Ikigai-VTS Charity Foundation</span>
            </span>
            <h1 className="vts-malayalam-title">
              <span className="vts-title-line-1">കാരുണ്യത്തിന്റെ കരങ്ങൾ കോർക്കാം..</span>
              <span className="vts-title-line-2">ഒരു പുഞ്ചിരിക്കായി.!</span>
              <div className="vts-title-decoration"></div>
            </h1>
          </div>

          <div className="vts-vision-showcase">
            <div className="vts-vision-story">
              <div className="vts-story-quote-mark" aria-hidden="true">
                <span className="material-symbols-outlined">format_quote</span>
              </div>
              <p className="vts-intro-greeting">പ്രിയപ്പെട്ടവരേ,</p>
              <p className="vts-intro-body">
                നമ്മുടെ കരുതലിൽ മാറ്റം വരുന്നത് ഒരു വ്യക്തിയുടെ ജീവിതമല്ല, മറിച്ച് ഒരു
                തലമുറയുടെ ഭാവിയാണ്. പഠനം പാതിവഴിയിലായ കുഞ്ഞുങ്ങൾ, സ്വപ്നങ്ങൾ കാണാൻ
                മടിക്കുന്ന ഉദ്യോഗാർത്ഥികൾ, പരാശ്രയമില്ലാതെ ചലിക്കാൻ കൊതിക്കുന്ന
                മനുഷ്യർ.. അവർക്കായി സ്നേഹത്തിന്റെ തണലൊരുക്കാൻ.. ഇക്കിഗായ്-VTS ചാരിറ്റി
                ഫൗണ്ടേഷൻ വീണ്ടും ഒരുങ്ങുന്നു.
              </p>
              <div className="vts-story-tags">
                <span>
                  <span className="material-symbols-outlined">school</span>
                  Education
                </span>
                <span>
                  <span className="material-symbols-outlined">work</span>
                  Livelihood
                </span>
                <span>
                  <span className="material-symbols-outlined">accessible_forward</span>
                  Mobility
                </span>
              </div>
            </div>

            <div className="vts-vision-invite-panel">
              <div className="vts-invite-icon-circle">
                <span className="material-symbols-outlined">volunteer_activism</span>
              </div>
              <span className="vts-invite-kicker">കാരുണ്യ സംഗമം 2026</span>
              <p className="vts-invite-message">
                "കാരുണ്യ സംഗമം 2026" -ലേക്ക് നിങ്ങളെ ഓരോരുത്തരെയും സ്നേഹപൂർവ്വം
                ക്ഷണിക്കുന്നു.
              </p>
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vts-invite-cta"
              >
                <i className="bi bi-whatsapp"></i>
                <span>Join Hands With Us</span>
              </a>
            </div>
          </div>

          <div className="vts-vision-grid">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`vts-vision-card is-pillar-${idx + 1}`}
              >
                <div className="vts-vision-card-top">
                  <div className="vts-vision-icon-wrap">
                    <span className="material-symbols-outlined">{pillar.icon}</span>
                  </div>
                  <span className="vts-pillar-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="vts-vision-card-content">
                  <span className="vts-pillar-tag">{pillar.subtitle}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes Section */}
      <section className="vts-programmes" id="vts-programmes">
        <div className="vts-container">
          <div className="vts-section-heading-center">
            <span className="vts-section-eyebrow">
              <span className="material-symbols-outlined">diversity_1</span>
              <span>Welfare Initiatives</span>
            </span>
            <h2 className="vts-section-title">
              Our Core <span className="vts-text-highlight">Programmes</span>
            </h2>
            <p className="vts-section-subtitle">
              Focused charity initiatives empowering students, job seekers, and
              differently-abled community members.
            </p>
          </div>

          <div className="vts-programmes-grid">
            {programmes.map((prog, idx) => (
              <div key={prog.title} className="vts-programme-card">
                <div className="vts-programme-top">
                  <div className="vts-programme-icon">
                    <span className="material-symbols-outlined">{prog.icon}</span>
                  </div>
                  <span className="vts-programme-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="vts-programme-title">{prog.title}</h3>
                <p className="vts-programme-sub">{prog.subtitle}</p>
                {prog.courses && (
                  <div className="vts-course-pills">
                    {prog.courses.map((course) => (
                      <span key={course} className="vts-course-pill">
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPMENTS SECTION */}
      <section className="vts-equipments" id="vts-equipments">
        <div className="vts-container">
          <div className="vts-equip-header">
            <div className="vts-equip-eyebrow">
              <span className="material-symbols-outlined">handyman</span>
              <span>Support Resources</span>
            </div>
            <h2 className="vts-equip-title">
              Available Supporting
              <span className="vts-equip-title-highlight"> Equipments</span>
            </h2>
            <p className="vts-section-subtitle">
              Medical care and mobility equipment available free of cost for
              patients in need. Tap any item to enlarge.
            </p>
            <div className="vts-equip-title-bar"></div>
          </div>

          <div className="vts-equip-pure-gallery">
            {equipmentIds.map((id) => (
              <button
                key={id}
                type="button"
                className="vts-equip-gallery-item"
                onClick={() => openEquipmentLightbox(id)}
                aria-label={`View Support Equipment ${id}`}
              >
                <div className="vts-equip-img-wrap">
                  <img
                    src={`https://media.raihsuite.com/RS0002/web/VTS-Charity/equipment-${id}.jpg`}
                    alt={`Support Equipment ${id}`}
                    loading="lazy"
                  />
                  <span className="vts-equip-zoom-pill" aria-hidden="true">
                    <span className="material-symbols-outlined">zoom_in</span>
                  </span>
                </div>
              </button>
            ))}

            <a
              href={whatsappSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vts-equip-request-card"
            >
              <div className="vts-equip-request-icon">
                <span className="material-symbols-outlined">support_agent</span>
              </div>
              <h3>Need Medical Aid?</h3>
              <p>Reach out to request equipment support for a patient.</p>
              <span className="vts-equip-request-cta">
                Enquire Now <span className="material-symbols-outlined">arrow_forward</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="vts-gallery-section" id="vts-gallery">
        <div className="vts-gallery-blobs">
          <div className="vts-gallery-blob blob-1"></div>
          <div className="vts-gallery-blob blob-2"></div>
        </div>
        <div className="vts-container">
          <div className="vts-gallery-header">
            <span className="vts-gallery-tag">Moments of Hope</span>
            <h2 className="vts-malayalam-title vts-gallery-title">
              <span className="vts-title-line-1">കാരുണ്യ വഴികളിലെ സ്നേഹചിത്രങ്ങൾ</span>
              <div className="vts-title-decoration"></div>
            </h2>
            <p className="vts-gallery-subtitle">
              A glimpse into the lives we've touched, the dreams we've
              supported, and the smiles we've shared.
            </p>
          </div>

          <div className="vts-gallery-grid">
            {displayImages.map((img, index) => (
              <div
                key={img.id}
                className={`vts-gallery-item item-${img.id}`}
                onClick={() => openGalleryLightbox(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGalleryLightbox(index);
                  }
                }}
              >
                <div className="vts-gallery-img-wrap">
                  <img src={img.url} alt={img.alt} loading="lazy" />
                  <div className="vts-gallery-hover-badge">
                    <span className="material-symbols-outlined">zoom_out_map</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="vts-gallery-footer-action">
            <Link to="/ikigai-vts-charity/gallery" className="vts-gallery-btn">
              <span>View All 14 Moments</span>
              <span className="material-symbols-outlined">arrow_right_alt</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SUPPORT CTA BAND */}
      <section className="vts-cta-section">
        <div className="vts-container">
          <div className="vts-cta-banner">
            <div className="vts-cta-copy">
              <span className="vts-cta-eyebrow">Support & Assistance</span>
              <h2>Need Help or Want to Contribute?</h2>
              <p>
                Connect with the Ikigai-VTS Charity Foundation team for medical
                equipment requests, educational support, or volunteering.
              </p>
            </div>
            <div className="vts-cta-actions">
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vts-cta-btn is-primary"
              >
                <i className="bi bi-whatsapp"></i>
                <span>WhatsApp Support</span>
              </a>
              <a href="tel:+919747623207" className="vts-cta-btn is-secondary">
                <span className="material-symbols-outlined">call</span>
                <span>+91 97476 23207</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && activeLightboxMedia && (
        <div
          className="vts-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <button
            className="vts-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close Lightbox"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {lightboxItem.type === 'gallery' && (
            <button
              className="vts-lightbox-arrow arrow-left"
              onClick={prevLightboxImage}
              aria-label="Previous Image"
            >
              <span className="material-symbols-outlined">arrow_back_ios_new</span>
            </button>
          )}

          <div
            className="vts-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vts-lightbox-img-wrap">
              <img
                src={activeLightboxMedia.url}
                alt={activeLightboxMedia.alt}
                className="vts-lightbox-img"
              />
            </div>
            <div className="vts-lightbox-caption">
              {lightboxItem.type === 'gallery' && (
                <span className="vts-lightbox-counter">
                  Moment {lightboxItem.index + 1} of {displayImages.length}
                </span>
              )}
              <p className="vts-lightbox-alt">{activeLightboxMedia.alt}</p>
            </div>
          </div>

          {lightboxItem.type === 'gallery' && (
            <button
              className="vts-lightbox-arrow arrow-right"
              onClick={nextLightboxImage}
              aria-label="Next Image"
            >
              <span className="material-symbols-outlined">arrow_forward_ios</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default VtsCharity;
