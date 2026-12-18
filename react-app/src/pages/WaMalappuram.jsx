import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import '../styles/WaMalappuram.css';

const WaMalappuram = () => {
  // const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    local_body_type: '',
    local_body_name: '',
    designation: '',
    ward_no: '',
    district: ''
  });

  // Dropdown Data States (To be connected to APIs)
  const [districts, setDistricts] = useState([]); // To be fetched
  const [localBodyTypes, setLocalBodyTypes] = useState([
    { id: 'gp', name: 'Grama Panchayath' },
    { id: 'bp', name: 'Block Panchayath' },
    { id: 'dp', name: 'District Panchayath' },
    { id: 'm', name: 'Municipality' },
    { id: 'c', name: 'Corporation' }
  ]);
  const [localBodyNames, setLocalBodyNames] = useState([]); // Will be fetched based on type
  const [designations, setDesignations] = useState([
    { id: 'president', name: 'President' },
    { id: 'vp', name: 'Vice President' },
    { id: 'chairman', name: 'Chairman' },
    { id: 'member', name: 'Member' }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    const timer = setInterval(() => {
      const eventDate = new Date('2026-05-30T10:00:00').getTime();
      const now = new Date().getTime();
      const distance = eventDate - now;
      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mocking API call for "beautiful" demo
    setTimeout(() => {
      setRegisteredUser({ ...formData, registration_id: 'WA-' + Math.random().toString(36).substr(2, 9).toUpperCase() });
      setShowSuccessModal(true);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleDownloadTicket = async () => {
    const ticket = document.getElementById('entry-ticket');
    if (!ticket) return;
    const canvas = await html2canvas(ticket, { backgroundColor: '#ffffff', scale: 2 });
    const link = document.createElement('a');
    link.download = `WA-Ticket-${formData.first_name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="wa-page">
      {/* Beautiful Adaptive Header */}
      <header className={`wa-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="wa-header-container">
          <div className="wa-nav-logo">
            <img src="https://media.raihsuite.com/RS0002/web/wa-mlp/wa-mlp%20logo.png" alt="WA Malappuram Logo" />
          </div>

          <nav className={`wa-nav ${isMenuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#speakers" onClick={() => setIsMenuOpen(false)}>Speakers</a>
            <a href="#schedule" onClick={() => setIsMenuOpen(false)}>Schedule</a>
            <div className="wa-mobile-nav-footer">
              <a href="/" className="wa-home-nav-link" onClick={() => setIsMenuOpen(false)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                <span>Home</span>
              </a>
            </div>
          </nav>

          <div className="wa-header-actions">
            <a href="/" className="wa-home-nav-link desktop-only">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
              <span>Home</span>
            </a>
            <a href="#registration" className="wa-register-btn">Register Now</a>
            <button className={`wa-menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="wa-hero">
        <div className="wa-hero-bg"></div>
        <div className="wa-hero-overlay"></div>
        <div className="wa-hero-content wa-container">
          <div className="wa-deco-line wa-line-curve" style={{ top: '20%', right: '-100px', transform: 'rotate(-20deg)', color: '#fb7185' }}></div>
          {/* Removed redundant icons for cleaner hero */}
          <span className="wa-hero-tag">May 30, 2026 • Malappuram</span>
          <h1 className="wa-hero-title">WA MALAPPURAM</h1>
          <p className="wa-hero-desc">Experience a landmark gathering of leadership, innovation, and regional growth. Join the future of governance.</p>
          <div className="wa-hero-actions wa-flex-center">
            <a href="#registration" className="wa-register-btn" style={{ padding: '18px 48px', fontSize: '1.1rem' }}>Get Your Ticket</a>
          </div>

          <div className="wa-countdown">
            {Object.entries(timeLeft).map(([label, val]) => (
              <div className="wa-cd-item" key={label}>
                <span className="wa-cd-val">{String(val).padStart(2, '0')}</span>
                <span className="wa-cd-label">{label.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elegant Marquee Divider */}
      <div className="wa-marquee">
        <div className="wa-marquee-inner">
          <span>Strategize • Scale • Succeed • </span>
          <span>May 30, 2026 • Malappuram • </span>
          <span>A Vision for Regional Growth • </span>
          <span>Conclave for Elected Leaders • </span>
          {/* Duplicate for seamless loop */}
          <span>Strategize • Scale • Succeed • </span>
          <span>May 30, 2026 • Malappuram • </span>
          <span>A Vision for Regional Growth • </span>
          <span>Conclave for Elected Leaders • </span>
        </div>
      </div>


      {/* Redesigned Our Purpose Section with Space Filling & Rich Texture */}
      <section className="wa-vision-redesign" id="about">
        <div className="wa-purpose-pattern"></div>
        <div className="wa-bg-text-purpose">PURPOSE</div>
        <div className="wa-purpose-bg-elements">
          <div className="wa-purpose-blob wa-blob-1"></div>
          <div className="wa-purpose-blob wa-blob-2"></div>
        </div>
        <div className="wa-container">
          <div className="wa-vision-grid-new">
            <div className="wa-vision-image-container">
              <div className="wa-vision-image-deco"></div>
              <div className="wa-vision-glass-frame">
                <img src="https://media.raihsuite.com/RS0002/web/wa-mlp/wa-mlp-home-broucher.jpg" alt="Conclave Vision" />
              </div>
              <div className="wa-floating-badge wa-badge-1">
                <span className="wa-badge-val">500+</span>
                <span className="wa-badge-label">Elected Leaders</span>
              </div>
              <div className="wa-floating-badge wa-badge-2">
                <span className="wa-badge-val">50+</span>
                <span className="wa-badge-label">Expert Speakers</span>
              </div>
              {/* Extra Particles for Filling Space */}
              <div className="wa-icon-shape wa-shape-star wa-clr-rose" style={{ position: 'absolute', top: '10%', right: '5%', opacity: 0.3, width: '40px', height: '40px' }}></div>
              <div className="wa-icon-shape wa-shape-circle wa-clr-indigo" style={{ position: 'absolute', bottom: '15%', left: '0', opacity: 0.2, width: '30px', height: '30px' }}></div>
            </div>
            <div className="wa-vision-content">
              <div className="wa-design-icons">
                <div className="wa-icon-shape wa-shape-leaf wa-clr-emerald"></div>
                <div className="wa-icon-shape wa-shape-diamond wa-clr-amber"></div>
                <div className="wa-icon-shape wa-shape-square wa-clr-teal"></div>
              </div>
              <span className="wa-purpose-tag">Our Purpose</span>
              <h2 className="wa-vision-title">A Vision for <br /><span style={{ color: 'var(--wa-gold)' }}>Growth.</span></h2>
              <p className="wa-vision-desc">
                WA Malappuram is a premier conclave designed for the elected members of local self-governing bodies.
                Our mission is to foster a business-friendly environment while driving sustainable regional development through visionary leadership and collaboration.
              </p>
              <div className="wa-hero-actions" style={{ justifyContent: 'flex-start', marginTop: '40px' }}>
                <a href="#registration" className="wa-register-btn">Join the Vision</a>
                <div className="wa-design-icons" style={{ marginLeft: '32px', opacity: 0.5 }}>
                  <div className="wa-icon-shape wa-shape-triangle wa-clr-orange" style={{ width: '20px', height: '20px' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREATIVE EVENT HIGHLIGHTS SECTION */}
      <section className="wa-highlights-creative" id="highlights">
        {/* Top Creative Divider (Wave) */}
        <div className="wa-divider-wave">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,181.3C672,192,768,160,864,128C960,96,1056,64,1152,64C1248,64,1344,96,1392,112L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          </svg>
        </div>

        <div className="wa-h-spotlight-layer"></div>

        {/* Artistic Curved Lines */}
        <div className="wa-h-curve wa-h-curve-1"></div>
        <div className="wa-h-curve wa-h-curve-2"></div>

        {/* Floating Geometric Shapes (Background Filling) */}
        <div className="wa-floating-shape wa-shape-anim-1" style={{ top: '5%', left: '5%' }}>
          <div className="wa-icon-shape wa-shape-circle wa-clr-emerald" style={{ width: '120px', height: '120px' }}></div>
        </div>
        <div className="wa-floating-shape wa-shape-anim-2" style={{ bottom: '10%', right: '5%' }}>
          <div className="wa-icon-shape wa-shape-triangle wa-clr-amber" style={{ width: '100px', height: '100px' }}></div>
        </div>
        <div className="wa-floating-shape wa-shape-anim-3" style={{ top: '30%', right: '10%' }}>
          <div className="wa-icon-shape wa-shape-square wa-clr-teal" style={{ width: '60px', height: '60px' }}></div>
        </div>
        <div className="wa-floating-shape wa-shape-anim-1" style={{ bottom: '20%', left: '15%' }}>
          <div className="wa-icon-shape wa-shape-diamond wa-clr-rose" style={{ width: '40px', height: '40px', opacity: 0.2 }}></div>
        </div>
        <div className="wa-floating-shape wa-shape-anim-2" style={{ top: '50%', left: '2%' }}>
          <div className="wa-icon-shape wa-shape-leaf wa-clr-emerald" style={{ width: '80px', height: '80px', opacity: 0.1 }}></div>
        </div>

        <div className="wa-container">
          <div className="wa-section-header" style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="wa-purpose-tag" style={{ background: 'rgba(6, 78, 59, 0.05)', color: 'var(--wa-gold)', border: '1px solid rgba(6, 78, 59, 0.1)' }}>Strategic Roster</span>
            <h2 className="wa-vision-title">WA Malappuram <br /><span style={{ color: 'var(--wa-gold)' }}>Highlights.</span></h2>
          </div>

          <div className="wa-creative-grid">
            {[
              { title: 'Discussions', shape: 'circle', color: 'emerald', desc: 'Engage in high-level panel discussions with global experts sharing actionable ideas to drive regional growth.' },
              { title: 'Dialogues', shape: 'triangle', color: 'amber', desc: 'Participate in fireside chats and one-on-one conversations, exchanging candid advice to spark meaningful connections.' },
              { title: 'Expert Talks', shape: 'square', color: 'teal', desc: 'Hear from industry leaders sharing practical strategies to empower you with knowledge for professional excellence.' },
              { title: 'Workshops', shape: 'diamond', color: 'indigo', desc: 'Interactive sessions on modern administrative tools, e-governance, and efficient public service delivery.' },
              { title: 'Networking', shape: 'leaf', color: 'rose', desc: 'Connect with over 500+ elected leaders and professionals to build a collaborative regional ecosystem.' },
              { title: 'Sustainability', shape: 'star', color: 'emerald', desc: 'Deep dive into eco-friendly infrastructure, waste management, and sustainable regional development models.' },
              { title: 'Growth', shape: 'diamond', color: 'amber', desc: 'Strategic roadmap for making the region a hub for investment, innovation, and local entrepreneurship.' },
              { title: 'Digital Future', shape: 'plus', color: 'teal', desc: 'Exploring AI and smart tech integrations for efficient governance and better citizen services.' }
            ].map((r, i) => (
              <div className="wa-creative-card" key={i}>
                <div className="wa-creative-card-body">
                  <div className="wa-design-icons" style={{ marginBottom: '24px', opacity: 0.6 }}>
                    <div className={`wa-icon-shape wa-shape-${r.shape} wa-clr-${r.color}`} style={{ width: '30px', height: '30px' }}></div>
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
                <div className="wa-card-deco-icon">
                  <div className="wa-icon-shape wa-shape-plus wa-clr-gold" style={{ width: '20px', height: '20px', opacity: 0.3 }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Bottom Creative Divider (Skew) */}
        <div className="wa-divider-skew"></div>
      </section>

      {/* Creative Marquee Divider between Highlights & Speakers */}
      <div className="wa-inter-marquee">
        <div className="wa-inter-marquee-row">
          <div className="wa-imr-track wa-imr-track-fwd">
            {[...Array(2)].map((_, d) => (
              <span key={d}>
                <em>Eminent Speakers</em> ✦ <em>Regional Visionaries</em> ✦ <em>Expert Panelists</em> ✦ <strong>WA Malappuram 2026</strong> • <strong>VP Hall Manjeri</strong> • <em>Industry Leaders</em> ✦ <em>Change Makers</em> ✦ <strong>May 30, 2026</strong> •{' '}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Redesigned Speakers Section */}
      <section className="wa-speakers-artistic" id="speakers">
        <div className="wa-speakers-bg-elements">
          <div className="wa-speakers-blob wa-blob-1"></div>
          <div className="wa-speakers-blob wa-blob-2"></div>
          <div className="wa-speakers-curve"></div>
        </div>

        <div className="wa-container">
          <div className="wa-section-header-creative" style={{ marginBottom: '80px' }}>
            <span className="wa-purpose-tag">The Faculty</span>
            <h2 className="wa-vision-title">Eminent <span style={{ color: 'var(--wa-gold)' }}>Speakers.</span></h2>
            <p className="wa-schedule-intro">Learn from the pioneers of strategy, governance, and regional transformation.</p>
          </div>

          <div className="wa-speakers-creative-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
              <div className="wa-speaker-art-card" key={s}>
                <div className="wa-speaker-img-container">
                  <div className="wa-speaker-img-frame"></div>
                  <div className="wa-speaker-img-inner">
                    <img
                      src={`https://media.raihsuite.com/RS0002/web/wa-mlp/demo-speaker-${(s % 2) === 0 ? 2 : 1}.png`}
                      alt="Speaker"
                    />
                  </div>
                  <div className="wa-speaker-social-reveal">
                    <div className="wa-social-icon-sm">Li</div>
                    <div className="wa-social-icon-sm">Tw</div>
                  </div>
                </div>
                <div className="wa-speaker-details">
                  <div className="wa-design-icons" style={{ marginBottom: '12px', opacity: 0.3 }}>
                    <div className="wa-icon-shape wa-shape-plus wa-clr-gold" style={{ width: '15px', height: '15px' }}></div>
                  </div>
                  <h3>Speaker Name</h3>
                  <p>Strategic Consultant</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Bento Grid Schedule Section */}
      <section className="wa-schedule-premium" id="schedule">
        <div className="wa-schedule-decorations">
          <div className="wa-blob wa-blob-1"></div>
          <div className="wa-blob wa-blob-2"></div>
          <div className="wa-blob wa-blob-3"></div>
          <div className="wa-dot-grid wa-dots-tr"></div>
          <div className="wa-dot-grid wa-dots-bl"></div>
        </div>

        <div className="wa-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="wa-schedule-header-new">
            <span className="wa-schedule-tag-small">Programme Schedule · May 30, 2026</span>
            <h2 className="wa-schedule-main-title">
              <span className="wa-sched-light">A Day of </span>
              <span className="wa-sched-italic">Ideas,</span>
              <br />
              <span className="wa-sched-light">Dialogue </span>
              <span className="wa-sched-italic">&amp; Vision.</span>
            </h2>
            <div className="wa-sched-deco-line">
              <span></span><span></span><span></span>
            </div>
          </div>

          <div className="wa-venue-tag">
            <span>Official Venue - VP Hall Manjeri</span>
          </div>

          <div className="wa-bento-grid">
            <div className="wa-bento-card wa-card-deep">
              <div className="wa-card-title-area">
                <h3>Inaugural Session</h3>
                <span className="wa-card-time">10:30 AM - 11:30 AM</span>
                <div className="wa-speaker-thumbs">
                  <img src="https://media.raihsuite.com/RS0002/web/wa-mlp/demo-speaker-1.png" alt="Speaker" />
                </div>
                <div className="wa-card-deco-wave"></div>
              </div>
              <div className="wa-card-info-area">
                <div className="wa-bento-speaker">
                  <span>Hon. Minister P. Rajeev</span>
                  <span>Minister for Industries</span>
                </div>
              </div>
            </div>

            <div className="wa-bento-card wa-card-emerald-dark">
              <div className="wa-card-title-area">
                <h3>Regional Vision 2030</h3>
                <span className="wa-card-time">11:30 AM - 12:30 PM</span>
                <div className="wa-speaker-thumbs">
                  <img src="https://media.raihsuite.com/RS0002/web/wa-mlp/demo-speaker-2.png" alt="Speaker" />
                </div>
                <div className="wa-card-deco-wave"></div>
              </div>
              <div className="wa-card-info-area">
                <div className="wa-bento-speaker">
                  <span>Mr. Najeeb Kanthapuram</span>
                  <span>MLA, Perinthalmanna</span>
                </div>
              </div>
            </div>

            <div className="wa-bento-card wa-card-navy">
              <div className="wa-card-title-area">
                <h3>Digital Future & AI</h3>
                <span className="wa-card-time">02:00 PM - 03:15 PM</span>
                <div className="wa-speaker-thumbs">
                  <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&h=100&fit=crop" alt="Speaker" />
                </div>
                <div className="wa-card-deco-wave"></div>
              </div>
              <div className="wa-card-info-area">
                <div className="wa-bento-speaker">
                  <span>Mr. Umar Abdusalam</span>
                  <span>Founder, Edapt</span>
                </div>
              </div>
            </div>

            <div className="wa-bento-card wa-card-deep-gold">
              <div className="wa-card-title-area">
                <h3>Entrepreneurship Talk</h3>
                <span className="wa-card-time">03:30 PM - 05:00 PM</span>
                <div className="wa-speaker-thumbs">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="Speaker" />
                </div>
                <div className="wa-card-deco-wave"></div>
              </div>
              <div className="wa-card-info-area">
                <div className="wa-bento-speaker">
                  <span>Mr. Santhosh George Kulangara</span>
                  <span>Safari TV</span>
                </div>
              </div>
            </div>
          </div>

          <div className="wa-offtrack-section">
            <h2 className="wa-offtrack-title">Off-track <span style={{ color: 'var(--wa-gold)' }}>Events.</span></h2>
            <div className="wa-offtrack-grid">
              <div className="wa-offtrack-item" style={{ background: '#064e3b' }}>Mehandi Corner</div>
              <div className="wa-offtrack-item" style={{ background: '#ea580c' }}>Drone Racing</div>
              <div className="wa-offtrack-item" style={{ background: '#991b1b' }}>VR Experience Zone</div>
              <div className="wa-offtrack-item" style={{ background: '#fbbf24', color: '#064e3b' }}>RC Car Mud Race</div>
              <div className="wa-offtrack-item" style={{ background: '#a3e635', color: '#064e3b' }}>Robo Soccer</div>
              <div className="wa-offtrack-item" style={{ background: '#064e3b' }}>Line Follower</div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration */}
      <section className="wa-reg-section" id="registration">
        <div className="wa-container" style={{ maxWidth: '800px' }}>
          <div className="wa-reg-card">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 className="wa-section-title" style={{ fontSize: '2.5rem' }}>Register here</h2>
              <p style={{ color: 'var(--wa-text-muted)' }}>Complete the form below to secure your entry pass.</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="wa-reg-grid">
                <div className="wa-input-group">
                  <label className="wa-label">First Name</label>
                  <input type="text" className="wa-input" required placeholder="First Name" value={formData.first_name} onChange={e => setFormData({ ...formData, first_name: e.target.value })} />
                </div>
                <div className="wa-input-group">
                  <label className="wa-label">Last Name</label>
                  <input type="text" className="wa-input" placeholder="Last Name" value={formData.last_name} onChange={e => setFormData({ ...formData, last_name: e.target.value })} />
                </div>
              </div>

              <div className="wa-reg-grid">
                <div className="wa-input-group">
                  <label className="wa-label">Email Address</label>
                  <input type="email" className="wa-input" required placeholder="email@example.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="wa-input-group">
                  <label className="wa-label">Phone Number</label>
                  <input type="tel" className="wa-input" required placeholder="Mobile Number" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                </div>
              </div>

              <div className="wa-reg-grid">
                <div className="wa-input-group">
                  <label className="wa-label">Local Body Type</label>
                  <select
                    className="wa-input"
                    required
                    value={formData.local_body_type}
                    onChange={e => setFormData({ ...formData, local_body_type: e.target.value })}
                  >
                    <option value="">Select Type</option>
                    {localBodyTypes.map(type => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>
                <div className="wa-input-group">
                  <label className="wa-label">Local Body Name</label>
                  <select
                    className="wa-input"
                    required
                    value={formData.local_body_name}
                    onChange={e => setFormData({ ...formData, local_body_name: e.target.value })}
                    disabled={!formData.local_body_type}
                  >
                    <option value="">Select Local Body</option>
                    {localBodyNames.map((name, idx) => (
                      <option key={idx} value={name}>{name}</option>
                    ))}
                    {/* User will connect API to populate this based on local_body_type */}
                  </select>
                </div>
              </div>

              <div className="wa-reg-grid">
                <div className="wa-input-group">
                  <label className="wa-label">Designation</label>
                  <select
                    className="wa-input"
                    required
                    value={formData.designation}
                    onChange={e => setFormData({ ...formData, designation: e.target.value })}
                  >
                    <option value="">Select Designation</option>
                    {designations.map(desig => (
                      <option key={desig.id} value={desig.id}>{desig.name}</option>
                    ))}
                  </select>
                </div>
                <div className="wa-input-group">
                  <label className="wa-label">District</label>
                  <select
                    className="wa-input"
                    required
                    value={formData.district}
                    onChange={e => setFormData({ ...formData, district: e.target.value })}
                  >
                    <option value="">Select District</option>
                    {districts.map((dist, idx) => (
                      <option key={idx} value={dist}>{dist}</option>
                    ))}
                    {/* User will connect API to populate this */}
                  </select>
                </div>
              </div>

              <div className="wa-reg-grid">
                <div className="wa-input-group">
                  <label className="wa-label">Ward Number</label>
                  <input
                    type="text"
                    className="wa-input"
                    placeholder="Ward No. (Optional)"
                    value={formData.ward_no}
                    onChange={e => setFormData({ ...formData, ward_no: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="wa-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Confirm Registration'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Premium Footer */}
      <footer className="wa-footer">
        <div className="wa-container">
          <div className="wa-footer-grid">
            <div className="wa-footer-branding">
              <div className="wa-footer-logos">
                <img src="https://media.raihsuite.com/RS0002/web/wa-mlp/wa-mlp%20logo.png" alt="WA Malappuram Logo" className="wa-footer-logo" />
                <img src="https://media.raihsuite.com/RS0002/web/gallery/logo.png" alt="Ikigai Logo" className="wa-footer-logo ikigai-logo" />
              </div>
              <p className="wa-footer-desc">
                Strategize • Scale • Succeed. A premier conclave for elected leaders,
                driving regional growth through visionary governance and professional excellence.
              </p>
              <div className="wa-footer-social">
                <a href="#" className="wa-social-icon">Fb</a>
                <a href="#" className="wa-social-icon">In</a>
                <a href="#" className="wa-social-icon">Tw</a>
                <a href="#" className="wa-social-icon">Li</a>
              </div>
            </div>

            <div className="wa-footer-nav">
              <h4 className="wa-footer-title">Navigation</h4>
              <div className="wa-footer-links">
                <a href="#about">The Vision</a>
                <a href="#speakers">Speakers</a>
                <a href="#schedule">Schedule</a>
                <a href="#registration">Registration</a>
              </div>
            </div>

            <div className="wa-footer-nav">
              <h4 className="wa-footer-title">Support</h4>
              <div className="wa-footer-links">
                <a href="/">Ikigai Home</a>
                <a href="mailto:info@teamikigai.com">Contact Us</a>
                <a href="#" style={{ color: 'var(--wa-gold)', fontWeight: 'bold' }}>Download Brochure</a>
                <a href="/" style={{ marginTop: '10px' }}>← Ikigai Website</a>
              </div>
            </div>
          </div>

          <div className="wa-footer-bottom">
            <p>&copy; 2026 Team Ikigai. All rights reserved. | വിളംബരം • വിപ്ലവം • വികാസം</p>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccessModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="wa-success-modal-content" style={{ background: '#fff', padding: '48px', borderRadius: '40px', maxWidth: '600px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '80px', height: '80px', background: 'var(--wa-emerald)', borderRadius: '50%', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2.5rem' }}>✓</div>
            <h2 className="wa-section-title" style={{ fontSize: '2rem' }}>Registration Successful!</h2>
            <p style={{ marginBottom: '32px', color: 'var(--wa-text-muted)' }}>We have sent your confirmation email. You can also download your entry pass below.</p>
            <div id="entry-ticket" style={{ background: 'var(--wa-bg-soft)', padding: '32px', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.1)', marginBottom: '32px', textAlign: 'left' }}>
              <h4 style={{ color: 'var(--wa-emerald)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '16px' }}>Entry Pass</h4>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{formData.first_name} {formData.last_name}</h2>
              <p style={{ color: 'var(--wa-emerald)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '2px' }}>
                {formData.designation.toUpperCase()} • {formData.local_body_name}
              </p>
              <p style={{ color: 'var(--wa-text-muted)', fontSize: '0.9rem' }}>ID: {registeredUser?.registration_id}</p>
              <hr style={{ margin: '20px 0', opacity: 0.1 }} />
              <p style={{ fontSize: '0.8rem', color: 'var(--wa-gold)', fontWeight: 700 }}>WA MALAPPURAM • MAY 30, 2026</p>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button onClick={handleDownloadTicket} className="wa-submit" style={{ flex: 1 }}>Download Pass</button>
              <button onClick={() => setShowSuccessModal(false)} className="wa-submit" style={{ flex: 1, background: '#eee', color: '#333' }}>Close</button>
            </div>
          </div>
        </div>
      )}
      {/* Back to Top Button */}
      <button 
        className={`wa-back-to-top ${showTopBtn ? 'visible' : ''}`} 
        onClick={scrollToTop}
        aria-label="Back to Top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
      </button>
    </div>
  );
};

export default WaMalappuram;