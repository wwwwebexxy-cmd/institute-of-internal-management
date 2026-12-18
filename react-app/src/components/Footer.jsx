import React from 'react';

function Footer({ logo }) {
  const siteLogo = logo || "https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_logo.webp";
  return (
    <footer className="site-footer ao-site-footer">
      <div className="footer-main">
        <div className="footer-main-top">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-12">
                <div className="aon-ftr-info-wrap f-margin">
                  <h4 className="aon-f-title-2">Contact Us</h4>
                  <ul className="aon-ftr-info">
                    <li>843-K, IQ Tower, Pandikkad, Malappuram, 676521</li>
                    <li>Call : <a href="tel:+919496863242">+(91) 9496863242</a></li>
                    <li>Email : teamikigai.india@gmail.com</li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
              </div>
              <div className="col-lg-4 col-md-12">
                <div className="sf-widget-newsletter f-margin">
                  <div className="aon-footer-logo-2"><img src={siteLogo} alt="Team Ikigai Logo" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-main-bot">
          <div className="container py-2">
            <div className="row align-items-center">
              <div className="col-lg-4 col-md-12 col-12 mb-3 mb-lg-0">
                <a target="_blank" rel="noopener noreferrer" href="https://raihsoft.com/" className="logo d-flex align-items-center" style={{ flexWrap: 'wrap' }}>
                  <span className="ao-copyright-line">Powered by </span> 
                  <span className="ao-copyright-line raih" style={{ marginLeft: '7px', textDecoration: 'underline' }}>raihsoft</span>
                </a>
              </div>
              <div className="col-lg-4 col-md-12 col-12 mb-3 mb-lg-0">
                <ul className="aon-social-icon-2 d-flex mb-0">
                  <li><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/profile.php?id=100063969526142" aria-label="Team Ikigai Facebook Page"><i className="bi bi-facebook"></i></a></li>
                  <li><a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/teamikigai_pandikkad?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" aria-label="Team Ikigai Instagram Profile"><i className="bi bi-instagram"></i></a></li>
                  <li><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@teamikigai9084" aria-label="Team Ikigai YouTube Channel"><i className="bi bi-youtube"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="ao-foo-animate-pic1 plus-v1"><img className="spin-v1" src="https://media.raihsuite.com/RS0002/web/gallery/how-bg.png" alt="" /></div>
        <div className="ao-foo-animate-pic2 plus-v1"><img src="https://media.raihsuite.com/RS0002/web/gallery/foo-2.png" alt="" /></div>
      </div>
      <button className="scroltop"><span className="fa fa-angle-up relative" id="btn-vibrate"></span></button>
    </footer>
  );
}

export default Footer;
