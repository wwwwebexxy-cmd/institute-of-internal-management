import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { courses, posterProgramSlugs } from './data/courses';
import './App.css';

const phone1 = '9747011362';
const phone2 = '9645162670';
const email = 'iismstnr@gmail.com';
const address = 'Moolakkal, Tanur P.O., Malappuram District, Kerala 676302';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Institute+of+International+Safety+Management+Studies+Moolakkal+Tanur+Kerala';
const whatsApp = `https://wa.me/91${phone1}?text=${encodeURIComponent('Hello IISMS, I would like to know more about your courses.')}`;

function courseFromPath(pathname) {
  return courses.find((course) => pathname === `/courses/${course.slug}`);
}

function courseEnquiryUrl(course) {
  const details = [
    'Hello IISMS, I would like to enquire about this course.',
    `Course: ${course.title}`,
    ...(course.duration ? [`Duration: ${course.duration}`] : []),
    ...(course.mode ? [`Mode: ${course.mode}`] : []),
    ...(course.eligibility ? [`Eligibility: ${course.eligibility}`] : []),
    ...(course.topics ? [`Key topics: ${course.topics.join(', ')}`] : []),
    `Course page: ${window.location.origin}/courses/${course.slug}`,
    'Please share the current fees, admissions process, and any remaining course details.',
  ];
  return `https://wa.me/91${phone1}?text=${encodeURIComponent(details.join('\n'))}`;
}

function Arrow({ direction = 'up-right' }) {
  const paths = {
    'up-right': 'M6 18 18 6M8 6h10v10',
    down: 'M12 5v14m-6-6 6 6 6-6',
    left: 'M19 12H5m6-6-6 6 6 6',
    up: 'M12 19V5m-6 6 6-6 6 6',
  };
  return <svg className="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[direction]} /></svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const currentCourse = courseFromPath(pathname);
  return <header className="site-header">
    <div className="topline"><div className="shell topline-inner"><span>Professional safety education in Tanur, Kerala</span><a href={`tel:+91${phone1}`}>Call us: +91 {phone1}</a></div></div>
    <div className="shell nav-inner">
      <Link className="brand" to="/" aria-label="IISMS home"><img src="/media/iisms-logo.png" alt="" width="58" height="58" /><span><strong>IISMS</strong><small>International Safety Management Studies</small></span></Link>
      <button type="button" className="menu-toggle" aria-label="Toggle menu" aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span></span><span></span><span></span></button>
      <nav id="main-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <Link to="/" onClick={() => setOpen(false)} className={pathname === '/' ? 'nav-active' : ''}>Home</Link>
        <Link to="/#about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/courses" onClick={() => setOpen(false)} className={pathname.startsWith('/courses') ? 'nav-active' : ''}>Courses</Link>
        <Link to="/#contact" onClick={() => setOpen(false)}>Contact</Link>
        <a className="nav-enquire" href={currentCourse ? courseEnquiryUrl(currentCourse) : whatsApp} target="_blank" rel="noreferrer">Enquire now <Arrow /></a>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-brand"><img src="/media/iisms-logo.png" alt="IISMS logo" width="112" height="112" loading="lazy" /><p>Industry focused safety education and practical skill development in Tanur, Kerala.</p></div>
      <div><h2>Explore</h2><Link to="/#about">About IISMS</Link><Link to="/courses">Our courses</Link><Link to="/registration">Registration documents</Link><Link to="/#contact">Contact us</Link></div>
      <div><h2>Get in touch</h2><p>{address}</p><a href={`tel:+91${phone1}`}>+91 {phone1}</a><a href={`tel:+91${phone2}`}>+91 {phone2}</a><a href={`mailto:${email}`}>{email}</a></div>
      <div><h2>Visit us</h2><p>Monday to Sunday<br />8:30 AM – 6:00 PM</p><a href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <Arrow /></a><a href="https://www.facebook.com/share/1ABNiZGUYA/" target="_blank" rel="noreferrer">Facebook <Arrow /></a></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} IISMS. All rights reserved.</span><span>Moolakkal · Tanur · Kerala</span></div>
  </footer>;
}

function CourseCard({ course, index }) {
  return <article className="course-card">
    <Link to={`/courses/${course.slug}`} className="course-image-link" aria-label={`View ${course.title} details`}><img src={course.image} alt={course.imageAlt} loading="lazy" /><span className="course-number">{String(index + 1).padStart(2, '0')}</span></Link>
    <div className="course-card-body"><span className="eyebrow">{course.duration ? `${course.duration} · ${course.mode}` : 'Admissions enquiry'}</span><h3><Link to={`/courses/${course.slug}`}>{course.title}</Link></h3><p>{course.summary || 'Contact IISMS for current syllabus, duration, eligibility, and study options.'}</p><div className="course-card-actions"><Link className="text-link" to={`/courses/${course.slug}`}>View details <Arrow /></Link><a className="course-whatsapp" href={courseEnquiryUrl(course)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${course.title} on WhatsApp`}>WhatsApp <Arrow /></a></div></div>
  </article>;
}

function CourseGrid({ linkToAll = false }) {
  return <section id="courses" className="section courses-section"><div className="shell">
    <div className="section-heading section-heading-row"><div><span className="eyebrow">Our programmes</span><h2>Courses built for the real world.</h2></div><p>Explore eight paths across workplace safety, HSE, fire safety, and environmental management.</p></div>
    <div className="course-grid">{courses.map((course, index) => <CourseCard key={course.slug} course={course} index={index} />)}</div>
    <p className="image-note">Course photographs are illustrative.</p>
    {linkToAll && <div className="center-action"><Link className="button button-outline" to="/courses">View all course details <Arrow /></Link></div>}
  </div></section>;
}

function AdmissionsProgrammes() {
  const programmes = posterProgramSlugs.map((slug) => courses.find((course) => course.slug === slug));
  return <section className="section admissions-section"><div className="shell admissions-grid">
    <div className="admissions-copy"><span className="eyebrow">Admissions open</span><h2>More paths in safety management.</h2><p>Explore the additional programmes announced by IISMS. Contact the institute for current syllabus, duration, eligibility, and study options.</p>
      <ol className="programme-list">{programmes.map((programme) => <li key={programme.slug}><Link to={`/courses/${programme.slug}`}>{programme.title}<Arrow /></Link></li>)}</ol>
      <Link className="button button-gold" to="/courses">Explore all programmes <Arrow /></Link>
    </div>
    <div className="admissions-poster"><img src="/media/iisms-admissions-programmes.png" alt="IISMS admissions poster listing eight safety and management diploma programmes" loading="lazy" /><span>Official admissions poster supplied by IISMS</span></div>
  </div></section>;
}

function ContactSection() {
  return <section id="contact" className="section contact-section"><div className="shell contact-grid">
    <div className="contact-copy"><span className="eyebrow">Contact IISMS</span><h2>Let’s talk about your next step.</h2><p>Speak with our team about course details, eligibility, or learning modes.</p>
      <div className="contact-methods"><div><span>Call us</span><a href={`tel:+91${phone1}`}>+91 {phone1}</a><a href={`tel:+91${phone2}`}>+91 {phone2}</a></div><div><span>Email us</span><a href={`mailto:${email}`}>{email}</a></div><div><span>Visit us</span><p>{address}</p><p>Monday to Sunday · 8:30 AM – 6:00 PM</p></div></div>
      <div className="contact-actions"><a className="button button-navy" href={whatsApp} target="_blank" rel="noreferrer">Chat on WhatsApp <Arrow /></a><a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer">Get directions <Arrow /></a></div>
    </div>
    <div className="map-panel"><iframe title="Map of Moolakkal, Tanur" src="https://maps.google.com/maps?q=Moolakkal%2C%20Tanur%2C%20Malappuram%2C%20Kerala%20676302&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe><div className="map-caption"><strong>Visit IISMS in Tanur</strong><span>Moolakkal, Malappuram District, Kerala</span></div></div>
  </div></section>;
}

function LoopingVideo() {
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if (video) video.play().catch(() => {});
  }, []);
  return <video ref={videoRef} autoPlay loop muted playsInline preload="auto" poster="/media/hero-training.jpg" aria-label="Looping muted IISMS institute introduction video" onPause={(event) => { if (!document.hidden) event.currentTarget.play().catch(() => {}); }}><source src="/media/iisms-introduction.mp4" type="video/mp4" />Your browser does not support video playback.</video>;
}

function Home() {
  return <><title>IISMS | Safety Management Studies in Tanur, Kerala</title><meta name="description" content="Explore eight safety and management diploma programmes at IISMS in Tanur, Kerala." /><main>
    <section className="hero" id="home"><div className="hero-copy"><div className="hero-copy-inner"><span className="eyebrow hero-eyebrow"><span className="gold-line"></span> Established 2026 · Tanur, Kerala</span><h1>Build a safer future.<br /><em>Start with the right skills.</em></h1><p>Professional training across workplace safety, HSE, fire safety, and environmental management for aspiring careers in India and abroad.</p><div className="hero-actions"><Link className="button button-gold" to="/courses">Explore courses <Arrow /></Link><Link className="hero-secondary" to="/#about">Discover IISMS <Arrow direction="down" /></Link></div></div></div><div className="hero-photo"><img src="/media/hero-training.jpg" alt="Safety trainees learning with an instructor in an industrial training setting" /><div className="hero-photo-label"><strong>Learn. Practise. Progress.</strong><span>Safety skills for tomorrow’s workplaces</span></div></div></section>
    <div className="quick-facts"><div className="shell quick-facts-inner"><span><strong>08</strong> Listed programmes</span><span><strong>01</strong> Institute in Tanur</span><span><strong>07</strong> Days open each week</span><span><strong>2026</strong> Established in Tanur</span></div></div>
    <section id="about" className="section about-section"><div className="shell about-grid"><div className="about-visual"><div className="about-visual-photo"><img src="/media/health-safety.jpg" alt="Instructor guiding safety students through an equipment inspection" loading="lazy" /></div><div className="about-stamp"><span>SKILLS THAT<br />MATTER</span><strong>IISMS</strong></div></div><div className="about-copy"><span className="eyebrow">About the institute</span><h2>Education with a practical purpose.</h2><p className="lead">Institute of International Safety Management Studies (IISMS) is a professional training and skill development institute established in 2026 at Moolakkal, Tanur, Malappuram District, Kerala.</p><p>We aim to bridge the gap between academic education and workplace requirements through career oriented training. Our programmes support students, freshers, job seekers, and working professionals who want to strengthen their knowledge, technical competence, and employability in India and abroad, particularly in Gulf countries.</p><p>At IISMS, learning is about building knowledge, confidence, and practical skills that can be used in the professional world.</p><Link className="text-link" to="/courses">Find your programme <Arrow /></Link></div></div></section>
    <section className="promise-section"><div className="shell promise-grid"><div><span className="eyebrow">Why IISMS</span><h2>From classroom learning to workplace readiness.</h2></div><div className="promise-items"><article><span>01</span><h3>Career oriented learning</h3><p>Course topics that connect safety principles with day to day industry needs.</p></article><article><span>02</span><h3>Practical awareness</h3><p>Build confidence around risk assessment, protective equipment, and safe work systems.</p></article><article><span>03</span><h3>Talk to our team</h3><p>Get the latest syllabus, duration, study mode, and admission details for your chosen course.</p></article></div></div></section>
    <CourseGrid linkToAll />
    <AdmissionsProgrammes />
    <section className="section film-section"><div className="shell film-grid"><div className="film-copy"><span className="eyebrow">See IISMS</span><h2>A closer look at your learning journey.</h2><p>Explore the institute, its learning environment, and the world of safety education in this short introduction.</p><a className="text-link" href={whatsApp} target="_blank" rel="noreferrer">Ask us about admissions <Arrow /></a></div><div className="film-frame"><LoopingVideo /></div></div></section>
    <section className="registration-band"><div className="shell registration-band-inner"><div><span className="eyebrow">Registered institute</span><h2>Learn more about IISMS registration.</h2><p>View the local institution registration and Udyam certificate supplied by IISMS.</p></div><Link className="button button-gold" to="/registration">View documents <Arrow /></Link></div></section>
    <ContactSection />
  </main></>;
}

function PageHero({ label, title, text, variant = '' }) { return <section className={`page-hero ${variant}`}><div className="shell"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{text}</p></div></section>; }

function CoursesPage() {
  return <><title>Courses | IISMS Tanur</title><meta name="description" content="Explore safety and management diploma programmes listed by IISMS in Tanur, Kerala." /><main><PageHero variant="courses-page-hero" label="Our programmes" title="Find the safety course that fits your goals." text="Explore the programmes listed by IISMS and contact the institute for current admissions information." /><CourseGrid /><section className="course-note"><div className="shell course-note-inner"><h2>Ready to explore your options?</h2><p>Contact IISMS to discuss programme suitability and current admission details.</p><a className="button button-gold" href={whatsApp} target="_blank" rel="noreferrer">Talk to our team <Arrow /></a></div></section></main></>;
}

function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((item) => item.slug === slug);
  useEffect(() => { document.title = course ? `${course.title} | IISMS` : 'Course not found | IISMS'; }, [course]);
  if (!course) return <NotFound />;
  const hasOutline = Boolean(course.topics?.length);
  const relatedCourses = courses.filter((item) => item.slug !== slug).slice(0, 3);
  const enquiry = courseEnquiryUrl(course);
  return <>
    <title>{course.title} | IISMS</title>
    <meta name="description" content={`Explore ${course.title} at IISMS Tanur and enquire about current admissions.`} />
    <main>
      <section className="detail-hero"><div className="shell detail-hero-grid"><div>
        <Link className="back-link" to="/courses"><Arrow direction="left" /> All courses</Link>
        <span className="eyebrow">IISMS diploma programme</span>
        <h1>{course.title}</h1>
        <p>{course.summary || 'Contact IISMS to learn more about this programme and current admissions.'}</p>
        <a className="button button-gold" href={enquiry} target="_blank" rel="noreferrer">Enquire about this course <Arrow /></a>
      </div><img src={course.image} alt={course.imageAlt} /></div></section>
      <section className="section detail-section"><div className="shell detail-grid"><div>
        <span className="eyebrow">Programme overview</span>
        <h2>{hasOutline ? 'What you’ll explore' : 'Get the latest programme details'}</h2>
        <p>{course.description || 'This programme is listed on the IISMS admissions poster. Please contact the institute for the current syllabus, duration, study mode, and eligibility.'}</p>
        {hasOutline && <><h3>Key topics</h3><ul className="topic-list">{course.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></>}
        <p className="image-note">Course photograph is illustrative.</p>
      </div><aside className="detail-aside"><h2>At a glance</h2><dl>
        <div><dt>Duration</dt><dd>{course.duration || 'Confirm with IISMS'}</dd></div>
        <div><dt>Learning mode</dt><dd>{course.mode || 'Confirm with IISMS'}</dd></div>
        <div><dt>Eligibility</dt><dd>{course.eligibility || 'Confirm with IISMS'}</dd></div>
        <div><dt>Location</dt><dd>Tanur, Kerala</dd></div>
      </dl><a href={`tel:+91${phone1}`} className="button button-navy">Call +91 {phone1} <Arrow /></a><p>Contact the institute for current admissions and further course information.</p></aside></div></section>
      <section className="related-section"><div className="shell"><div className="section-heading"><span className="eyebrow">Continue exploring</span><h2>Other programmes at IISMS</h2></div><div className="course-grid">{relatedCourses.map((item, index) => <CourseCard key={item.slug} course={item} index={index} />)}</div></div></section>
    </main>
  </>;
}

function RegistrationPage() {
  return <><title>Registration Documents | IISMS</title><meta name="description" content="View the local tutorial institution registration and Udyam registration documents provided by IISMS, Tanur." /><main><PageHero label="Institute documents" title="Our registration documents." text="View the official documents shared by IISMS for institutional information." /><section className="section registration-page"><div className="shell"><div className="document-grid"><article className="document-card"><div className="document-preview"><img src="/media/iisms-ksmart-preview.png" alt="Preview of the Tanalur Grama Panchayat registration certificate" loading="lazy" /></div><div className="document-info"><span className="eyebrow">Local institution registration</span><h2>Tutorial Institution Registration</h2><p>Issued by Tanalur Grama Panchayat. Registration no. <strong>BFTR01-G101203-00001-2026</strong>.</p><p>Validity shown on the document: <strong>3 November 2026 – 31 March 2027</strong>.</p><a className="button button-outline" href="/media/iisms-ksmart-registration.pdf" target="_blank" rel="noreferrer">View PDF <Arrow /></a></div></article><article className="document-card"><div className="document-preview"><img src="/media/iisms-udyam-certificate.jpeg" alt="Preview of IISMS Udyam registration certificate" loading="lazy" /></div><div className="document-info"><span className="eyebrow">MSME registration</span><h2>Udyam Registration Certificate</h2><p>Udyam registration no. <strong>UDYAM-KL-09-0122959</strong>.</p><p>The supplied certificate identifies IISMS as a micro enterprise in the services category.</p><a className="button button-outline" href="/media/iisms-udyam-certificate.jpeg" target="_blank" rel="noreferrer">View certificate <Arrow /></a></div></article></div><p className="document-note">Registration details are shown as they appear in the supplied documents. For current status or admission questions, contact the institute directly.</p></div></section></main></>;
}

function NotFound() { return <main className="not-found shell"><span className="eyebrow">Page not found</span><h1>We couldn’t find that page.</h1><Link className="button button-navy" to="/">Return home <Arrow /></Link></main>; }

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (hash) { const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80); return () => window.clearTimeout(timer); } window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

function FloatingActions() {
  const [showTop, setShowTop] = useState(() => window.scrollY > 300);
  const { pathname } = useLocation();
  const currentCourse = courseFromPath(pathname);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="floating-actions">
    {showTop && <button className="back-top" type="button" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Arrow direction="up" /></button>}
    <a className="whatsapp-float" href={currentCourse ? courseEnquiryUrl(currentCourse) : whatsApp} aria-label={currentCourse ? `Enquire about ${currentCourse.title} on WhatsApp` : 'Chat with IISMS on WhatsApp'} title="Chat on WhatsApp" target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true"><path fill="currentColor" d="M12.04 2A9.91 9.91 0 0 0 2.1 11.9c0 1.75.46 3.46 1.34 4.97L2 22l5.28-1.38a9.97 9.97 0 0 0 4.76 1.21h.01A9.93 9.93 0 0 0 22 11.93 9.9 9.9 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.13.82.84-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.4 8.23 8.23 0 0 1 8.23-8.22 8.2 8.2 0 0 1 8.23 8.24 8.23 8.23 0 0 1-8.24 8.23Zm4.5-6.16c-.25-.12-1.47-.72-1.7-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.41h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.04s.88 2.36 1 2.52c.12.16 1.73 2.64 4.19 3.7.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.57.21-1.06.14-1.18-.06-.12-.22-.19-.47-.31Z" /></svg>
    </a>
  </div>;
}

function App() {
  return <BrowserRouter><ScrollManager /><a className="skip-link" href="#main-content">Skip to content</a><Header /><div id="main-content"><Routes><Route path="/" element={<Home />} /><Route path="/courses" element={<CoursesPage />} /><Route path="/courses/:slug" element={<CourseDetail />} /><Route path="/registration" element={<RegistrationPage />} /><Route path="*" element={<NotFound />} /></Routes></div><Footer /><FloatingActions /></BrowserRouter>;
}

export default App;
