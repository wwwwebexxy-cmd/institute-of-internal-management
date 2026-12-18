import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Preloader from './Preloader';

function Layout({ children, logo, wrapperClass }) {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Show loader on route change
    setIsLoading(true);
    
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className={`page-wraper ${wrapperClass || ''}`}>
      {isLoading && <Preloader />}
      <Header logo={logo} />
      <div className="page-content">
        {children}
      </div>
      <Footer logo={logo} />
    </div>
  );
}

export default Layout;
