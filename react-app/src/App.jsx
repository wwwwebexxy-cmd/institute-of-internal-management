import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Leaders from './pages/Leaders';
import Members from './pages/Members';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import AboutUs from './pages/AboutUs';
import Gallery from './pages/Gallery';
import WaMalappuram from './pages/WaMalappuram';
import IlaEvent from './pages/IlaEvent';
import VtsCharity from './pages/VtsCharity';
import VtsCharityGallery from './pages/VtsCharityGallery';
import IlaGallery from './pages/IlaGallery';
import ReadingDayEvent from './pages/ReadingDayEvent';
import Contact from './pages/contact/Contact';
import CanonicalTag from './components/CanonicalTag';

function App() {
  return (
    <Router>
      <CanonicalTag />
      <ScrollToTop />
      <Routes>
        {/* Standalone Event Route */}
        <Route path="/wa-malappuram" element={<WaMalappuram />} />
        <Route path="/events/ILA" element={<IlaEvent />} />
        <Route path="/ikigai-vts-charity" element={<Layout logo="https://media.raihsuite.com/RS0002/web/VTS-Charity/charity-logo.png" wrapperClass="vts-layout"><VtsCharity /></Layout>} />
        <Route path="/ikigai-vts-charity/gallery" element={<Layout logo="https://media.raihsuite.com/RS0002/web/VTS-Charity/charity-logo.png" wrapperClass="vts-layout"><VtsCharityGallery /></Layout>} />
        <Route path="/ila-gallery" element={<IlaGallery />} />

        {/* Main Website Routes wrapped in Layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/leaders" element={<Leaders />} />
              <Route path="/members" element={<Members />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/reading-day" element={<ReadingDayEvent />} />
              <Route path="/events/:slug" element={<EventDetail />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
