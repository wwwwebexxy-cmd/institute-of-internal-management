import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const CanonicalTag = () => {
  const location = useLocation();

  useEffect(() => {
    let canonicalLink = document.querySelector("link[rel='canonical']");
    
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    
    const baseUrl = 'https://www.teamikigai.in';
    const pathname = location.pathname;
    
    // Remove trailing slash if it's not the home page just to be safe, 
    // though React Router location.pathname typically handles this.
    const url = pathname === '/' ? baseUrl : `${baseUrl}${pathname}`;
    
    canonicalLink.setAttribute('href', url);
  }, [location.pathname]);

  return null;
};

export default CanonicalTag;
