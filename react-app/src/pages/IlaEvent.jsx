import React, { useState, useEffect } from 'react';
import { eventService } from '../api/eventService';
import GeometricShape from '../components/GeometricShape';
import '../styles/IlaEvent.css';

const SectionTitleDeco = ({ shapes = ['four-leaves', 'semi-circles', 'flower'] }) => (
  <div className="section-title-deco-icons">
    {shapes.map((s, i) => (
      <div key={i} className="title-icon"><GeometricShape shape={s} /></div>
    ))}
  </div>
);

const IlaEvent = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    email: '',
    phone: '',
    place: '',
    eventCategory: 'literature',
    ticketType: 'standard',
    attendees: '1',
    dietaryRequirements: 'none',
    specialRequests: '',
    subscribeNewsletter: false
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'phone') setPhoneError('');
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPhoneError('');

    // Validate required fields
    if (!formData.first_name || !formData.phone || !formData.place) {
      alert('Please fill all required fields');
      return;
    }

    // Validate mobile number (Indian format)
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s+/g, ''))) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }

    setIsLoading(true);

    try {
      const response = await eventService.registerParticipant({
        first_name: formData.first_name,
        email: formData.email,
        phone: formData.phone,
        place: formData.place
      });

      console.log('API Response:', response.data);
      setFormSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({
          first_name: '',
          email: '',
          phone: '',
          place: '',
          eventCategory: 'literature',
          ticketType: 'standard',
          attendees: '1',
          dietaryRequirements: 'none',
          specialRequests: '',
          subscribeNewsletter: false
        });
      }, 3000);

    } catch (error) {
      console.error('API Error:', error);

      // Show specific API error message
      let errorMessage = 'There was an error submitting your registration.';
      let isPhoneRelatedError = false;

      if (error.response) {
        // Server responded with error status
        if (error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.data && typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (error.response.status === 400) {
          errorMessage = 'Invalid data provided. Please check your information.';
          if (error.response.data?.phone) {
             setPhoneError(error.response.data.phone[0] || 'Invalid mobile number');
             isPhoneRelatedError = true;
          }
        } else if (error.response.status === 409) {
          errorMessage = 'This mobile number is already registered for this event.';
          setPhoneError(errorMessage);
          isPhoneRelatedError = true;
        } else if (error.response.status === 500) {
          errorMessage = 'Server error. Please try again later.';
        }
      } else if (error.request) {
        // Network error
        errorMessage = 'Network error. Please check your internet connection.';
      }

      if (!isPhoneRelatedError) {
        alert(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      title: 'LITERATURE',
      icon: 'auto_stories',
      desc: 'Stories that inspire, words that stay forever.'
    },
    {
      title: 'IDEAS',
      icon: 'lightbulb',
      desc: 'Thoughts that question, conversations that ignite.'
    },
    {
      title: 'ARTS',
      icon: 'palette',
      desc: 'Expressions that touch, connect and transform.'
    },
    {
      title: 'COMMUNITY',
      icon: 'groups',
      desc: 'Uniting dreamers, thinkers and creators.'
    }
  ];

  const speakers = [
    {
      name: 'T S Deepa',
      role: 'Chief Guest',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/T%20S%20Deepa.jpg'
    },
    {
      name: 'Dr. P Pavithran',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20P%20Pavithran.jpg'
    },
    {
      name: 'C Sathish Kumar C K',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/C%20Sathish%20Kumar%20C%20K.jpg'
    },
    {
      name: 'Dr. Gopu S Pillai',
      role: 'Moderator',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20Gopu%20S%20Pillai.jpg'
    },
    {
      name: 'Dr. Myna Umaiban',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20Myna%20Umaiban.jpg'
    },
    {
      name: 'Dr. S Sanjay',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20S%20Sanjay.jpg'
    },
    {
      name: 'Dr. Santosh Kumar Vallikkad',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20Santosh%20Kumar%20Vallikkad.jpg'
    },
    {
      name: 'Shifana P K',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Shifana%20P%20K.jpg'
    },
    {
      name: 'Dr. Anees P K',
      role: 'Moderator',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20Anees%20P%20K.jpg'
    },
    {
      name: 'Rahman Kidangayam',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Rahman%20Kidangayam.jpg'
    },
    {
      name: 'Luqman M',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Luqman%20M.jpg'
    },
    {
      name: 'Reena P G',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Reena%20P%20G.jpg'
    },
    {
      name: 'Dr. Sushama Bindu',
      role: 'Speaker',
      image: 'https://media.raihsuite.com/RS0002/web/ILA/speakers/Dr.%20Sushama%20Bindu.jpg'
    }
  ];



  return (
    <div className="ila-page">
      {/* Dynamic Background Elements */}
      <div className="ila-bg-glow-1"></div>
      <div className="ila-bg-glow-2"></div>
      <div className="ila-bg-floating-blob blob-1"></div>
      <div className="ila-bg-floating-blob blob-2"></div>
      
      {/* Brand Background Logos */}
      <div className="ila-bg-logo logo-bg-1">
        <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="" />
      </div>
      <div className="ila-bg-logo logo-bg-2">
        <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="" />
      </div>
      <div className="ila-bg-logo logo-bg-3">
        <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="" />
      </div>

      {/* Header */}
      <header className={`ila-header ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="ila-header-container">
          <div className="ila-logo">
            <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="ILA Logo" />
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
              <a href="/" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#speakers" onClick={() => setIsMenuOpen(false)}>Speakers</a>
              <a href="#schedule" onClick={() => setIsMenuOpen(false)}>Schedule</a>
              {/* <a href="#registration" onClick={() => setIsMenuOpen(false)}>Register</a> */}
              <a href="#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</a>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="ila-hero-image-only">
        <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-broucher.png" alt="ILA Hero" className="ila-hero-main-img hero-desktop" />
        <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-mobile-hero.jpg" alt="ILA Hero Mobile" className="ila-hero-main-img hero-mobile" />
        {/* <div className="ila-hero-overlay-action">
          <a href="#registration" className="ila-hero-register-btn">
            <span>Register Now</span>
            <span className="material-symbols-outlined btn-icon">arrow_forward</span>
          </a>
        </div> */}
      </section>

      {/* Redesigned Floating Gallery Vision Section with More Design Elements */}
      <section className="ila-vision-modern" id="about">
        <div className="ila-deco-dot-grid-1"></div>
        <div className="ila-deco-dot-grid-2"></div>
        <div className="ila-deco-shape-top"></div>
        
        <div className="ila-container">
          <div className="ila-vision-staggered">
            <div className="ila-vision-info-card">
              <div className="ila-accent-line"></div>
              <SectionTitleDeco shapes={['sprout', 'dots', 'avocado']} />
              <span className="ila-hero-tag">The Vision</span>
              <h2 className="ila-vision-title-modern">A Sanctuary <br /> for <span>Creators.</span></h2>
              <p className="ila-vision-text-modern">
                ILA is a curated ecosystem where the spoken word, the written verse, and the visual arts converge to ignite a cultural renaissance.
              </p>
              
              <div className="ila-vision-features-modern">
                <div className="vision-feat-item">
                  <h4>01</h4>
                  <p>Cultural Resonance & Heritage Revival</p>
                </div>
                <div className="vision-feat-item">
                  <h4>02</h4>
                  <p>Symbiotic Creative Collaborations</p>
                </div>
              </div>
            </div>

            <div className="ila-vision-visual-stack">
              <div className="visual-video-wrapper">
                <div className="visual-video-glow"></div>
                <div className="visual-video-frame">
                  <video 
                    src="https://media.raihsuite.com/RS0002/web/ILA/ila-video.mp4" 
                    autoPlay muted loop playsInline 
                  />
                </div>
              </div>

              <div className="visual-image-leaf-container">
                <div className="visual-image-frame-overlay">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-logo.png" alt="ILA Logo" />
                </div>
              </div>

              <div className="visual-quote-badge">
                <div className="badge-inner">
                  <div className="quote-mark">“</div>
                  <p>Creativity takes courage.</p>
                  <span>— Henri Matisse</span>
                </div>
              </div>
              
              <div className="visual-deco-ring"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Banner 2 */}
      <section className="ila-banner-break">
        <div className="ila-hero-full-img">
          <img src="https://media.raihsuite.com/RS0002/web/ILA/ila-broucher-2.png" alt="ILA Banner" />
        </div>
      </section>

      {/* Features Section */}
      <section className="ila-section" id="features">
        <div className="features-bg-watermark">HIGHLIGHTS</div>
        
        <div className="ila-container">
          <div className="ila-section-header-modern">
            <SectionTitleDeco shapes={['four-leaves', 'semi-circles', 'flower']} />
            <span className="ila-hero-tag">Highlights</span>
            <h2 className="ila-section-title-modern">Festival <span>Experiences</span></h2>
          </div>
          <div className="ila-features-grid">
            {features.map((f, i) => (
              <div className="ila-feature-card" key={i}>
                <div className="ila-feature-icon">
                  <span className="material-symbols-outlined">{f.icon}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <div className="feature-card-accent"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section className="ila-speakers-section" id="speakers">
        <div className="speakers-bg-watermark">SPEAKERS</div>

        <div className="ila-container">
          <div className="ila-section-header-modern">
            <SectionTitleDeco shapes={['half-flower', 'wavy-lines', 'large-circle']} />
            <span className="ila-hero-tag">Meet The Speakers</span>
            <h2 className="ila-section-title-modern">Voices That <span>Inspire</span></h2>
          </div>

          <div className="ila-speakers-gallery">
            {speakers.map((speaker, i) => (
              <div className="ila-speaker-frame" key={i}>
                <div className="frame-inner">
                  <img src={speaker.image} alt={speaker.name} />
                </div>
                <div className="speaker-meta-below">
                  <h3>{speaker.name}</h3>
                  <p>{speaker.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="ila-schedule-modern" id="schedule">
        <div className="ila-container">
          <div className="ila-section-header-modern">
            <SectionTitleDeco shapes={['wheel', 'pointed-leaves', 'branches']} />
            <span className="ila-hero-tag">Festival Timeline</span>
            <h2 className="ila-section-title-modern">Event <span>Schedule</span></h2>
          </div>
        </div>

        <div className="ila-schedule-image-container">
          <img 
            src="https://media.raihsuite.com/RS0002/web/ILA/ila-schedule.jpeg" 
            alt="ILA Event Schedule" 
            className="ila-schedule-img"
          />
        </div>
      </section>

      {/* Registration Form Section */}
      {/* <section className="ila-registration-section" id="registration">
        <div className="ila-container">
          <div className="ila-section-header-modern">
            <SectionTitleDeco shapes={['sprout', 'four-leaves', 'flower']} />
            <span className="ila-hero-tag">Be Part of It</span>
            <h2 className="ila-section-title-modern">Register <span>Now</span></h2>
            <p className="ila-registration-subtitle">Secure your spot at the most anticipated cultural event of 2026</p>
          </div>

          <div className="ila-registration-wrapper">
            {formSubmitted ? (
              <div className="ila-success-backdrop" role="status" aria-live="polite">
                <div className="ila-success-message ila-glass-effect">
                  <div className="success-icon">✓</div>
                  <h3>Registration Successful!</h3>
                  <p className="ila-success-text">Your registration has been confirmed for the ILA event.</p>
                  <p className="success-detail">A confirmation email will be sent shortly.</p>
                </div>
              </div>
            ) : (
              <form className="ila-registration-form ila-glass-effect" onSubmit={handleSubmit}>
                <div className="ila-form-section">
                 
                </div>

                <div className="ila-form-section">
                  <div className="ila-form-row">
                    <div className="ila-form-group">
                      <label htmlFor="first_name"> Name *</label>
                      <input
                        type="text"
                        id="first_name"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('first_name')}
                        placeholder="Enter your name"
                        onBlur={() => setFocusedField(null)}
                        className={`ila-form-input ${focusedField === 'first_name' ? 'focused' : ''}`}
                        required
                      />
                    </div>
                    <div className="ila-form-group">
                      <label htmlFor="phone">Mobile *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('phone')}
                        placeholder="Enter your mobile number"
                        onBlur={() => setFocusedField(null)}
                        className={`ila-form-input ${focusedField === 'phone' ? 'focused' : ''}`}
                        style={phoneError ? { borderColor: '#ff4d4f' } : {}}
                        required
                      />
                      {phoneError && <div style={{ color: '#ff4d4f', fontSize: '0.85rem', marginTop: '6px', fontWeight: '500' }}>{phoneError}</div>}
                    </div>
                  </div>

                  <div className="ila-form-row">
                    <div className="ila-form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('email')}
                        placeholder="Enter your email"
                        onBlur={() => setFocusedField(null)}
                        className={`ila-form-input ${focusedField === 'email' ? 'focused' : ''}`}
                        
                      />
                    </div>
                      <div className="ila-form-group">
                      <label htmlFor="email">Place *</label>
                      <input
                        type="text"
                        id="place"
                        name="place"
                        value={formData.place}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('place')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Enter your place"
                        className={`ila-form-input ${focusedField === 'place' ? 'focused' : ''}`}
                        required
                      />
                    </div>
                  </div>
                
                </div>






               
                <div className="ila-form-footer">
                  <button type="submit" className="ila-submit-btn" disabled={isLoading}>
                    <span>{isLoading ? 'Submitting...' : 'Submit'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section> */}

      {/* Gallery Collage Section (Torn Paper Design) */}
      <section className="ila-gallery-collage-section" id="gallery">
        <div className="ila-container">
          <div className="ila-section-header-modern">
            <SectionTitleDeco shapes={['sprout', 'four-leaves', 'large-circle']} />
            <span className="ila-hero-tag">Festival Memories</span>
            <h2 className="ila-section-title-modern">A Glimpse into <span>ILA</span></h2>
          </div>
 
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <filter id="torn-paper" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
 
          <div className="gallery-torn-collage-container">
            <div className="deco-sticker deco-sticker-1"><GeometricShape shape="dots" /></div>
            <div className="deco-sticker deco-sticker-2"><GeometricShape shape="semi-circles" /></div>
            <div className="deco-sticker deco-sticker-3"><GeometricShape shape="flower" /></div>
            
            <div className="torn-collage-wrapper">
              <div className="collage-grid-exact">
                <div className="img-cell exact-img-1">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-1.jpeg" alt="Gallery memory 1" />
                </div>
                <div className="img-cell exact-img-2">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-2.jpeg" alt="Gallery memory 2" />
                </div>
                <div className="img-cell exact-img-3">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-3.jpeg" alt="Gallery memory 3" />
                </div>
                <div className="img-cell exact-img-4">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-4.jpeg" alt="Gallery memory 4" />
                </div>
                <div className="img-cell exact-img-5">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-5.jpeg" alt="Gallery memory 5" />
                </div>
                <div className="img-cell exact-img-6">
                  <img src="https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-6.jpeg" alt="Gallery memory 6" />
                </div>
              </div>
            </div>
          </div>
 
          <div className="gallery-action-container">
            <a href="/ila-gallery" className="ila-btn-primary">View Full Gallery</a>
          </div>
        </div>
      </section>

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

            {/* <div className="footer-social-circles">
              <a href="#" className="social-circle">Fb</a>
              <a href="#" className="social-circle">In</a>
              <a href="#" className="social-circle">Tw</a>
              <a href="#" className="social-circle">Li</a>
            </div> */}
          </div>

          <div className="ila-footer-grid-centered">
            <div className="footer-nav-col">
              <h4 className="footer-header-accent">NAVIGATION</h4>
              <div className="footer-links-list">
                <a href="#about">About</a>
                <a href="#features">Features</a>
                <a href="#registration">Register</a>
                <a href="#schedule">Schedule</a>
                <a href="#gallery">Gallery</a>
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

export default IlaEvent;
