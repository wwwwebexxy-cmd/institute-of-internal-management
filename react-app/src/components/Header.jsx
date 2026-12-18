import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header({ logo }) {
  const location = useLocation();

  useEffect(() => {
    // Close mobile menu on location change
    const nav = document.querySelector('.header-nav');
    const toggler = document.querySelector('.navbar-toggler');
    const mobileMenu = document.querySelector('.mobile-sider-drawer-menu');
    if (nav && nav.classList.contains('show')) {
      nav.classList.remove('show');
    }
    if (toggler && !toggler.classList.contains('collapsed')) {
      toggler.classList.add('collapsed');
    }
    if (mobileMenu && mobileMenu.classList.contains('active')) {
      mobileMenu.classList.remove('active');
    }
  }, [location]);

  const siteLogo = logo || "https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_logo.webp";

  return (
    <header className="site-header header-style-2 mobile-sider-drawer-menu header-full-width">
      <div className="ao-top-bar">
        <div className="top-bar-left">
          <div className="top-bar-address">
            <i className="bi bi-geo-alt-fill"></i> 843-K, IQ Tower, Pandikkad, Malappuram, 676521
          </div>
        </div>
        <div className="top-bar-right">
          <div> Reg No : MLPM/CA/356/2020</div>
          <ul className="top-bar-soical-icon">
            <li><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/profile.php?id=100063969526142" aria-label="Team Ikigai Facebook Page"><i className="bi bi-facebook"></i></a></li>
            <li><a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/teamikigai_pandikkad?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" aria-label="Team Ikigai Instagram Profile"><i className="bi bi-instagram"></i></a></li>
            <li><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@teamikigai9084" aria-label="Team Ikigai YouTube Channel"><i style={{ color: 'white' }} className="bi bi-youtube"></i></a></li>
          </ul>
        </div>
      </div>
      <div className="sticky-header main-bar-wraper navbar-expand-lg">
        <div className="main-bar">
          <div className="container">
            <div className="mobile-logo-left">
              <div className="logo-header">
                <div className="logo-header-inner logo-header-one">
                  <Link to="/">
                    <img src={siteLogo} alt="Team Ikigai Logo" />
                  </Link>
                </div>
              </div>
            </div>

            <button id="mobile-side-drawer" data-target=".header-nav" data-toggle="collapse" type="button" className="navbar-toggler collapsed">
              <span className="sr-only">Toggle navigation</span>
              <span className="icon-bar icon-bar-first"></span>
              <span className="icon-bar icon-bar-two"></span>
              <span className="icon-bar icon-bar-three"></span>
            </button>

            <div className="nav-animation header-nav navbar-collapse collapse d-flex">
              <ul className="nav navbar-nav">
                <li><Link to="/" className={`navbar-items ${location.pathname === '/' ? 'active' : ''}`}>Home</Link></li>
                <li><Link to="/leaders" className={`navbar-items ${location.pathname === '/leaders' ? 'active' : ''}`}>Leaders</Link></li>
                <li><Link to="/members" className={`navbar-items ${location.pathname === '/members' ? 'active' : ''}`}>Members</Link></li>
                <li><Link to="/events" className={`navbar-items ${location.pathname === '/events' ? 'active' : ''}`}>Events</Link></li>
                <li><Link to="/about-us" className={`navbar-items ${location.pathname === '/about-us' ? 'active' : ''}`}>About Us</Link></li>
                <li><Link to="/gallery" className={`navbar-items ${location.pathname === '/gallery' ? 'active' : ''}`}>Gallery</Link></li>
                <li><Link to="/contact" className={`navbar-items ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
