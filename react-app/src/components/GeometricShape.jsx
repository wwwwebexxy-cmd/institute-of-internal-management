import React from 'react';

const GeometricShape = ({ shape, className = "" }) => {
  const getShape = () => {
    switch(shape) {
      case 'branches':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <g stroke="var(--ila-green-mid)" strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M 30,10 L 30,90 M 30,30 L 15,15 M 30,50 L 15,35 M 30,70 L 15,55 M 30,30 L 45,15 M 30,50 L 45,35 M 30,70 L 45,55" />
              <path d="M 70,10 L 70,90 M 70,30 L 55,15 M 70,50 L 55,35 M 70,70 L 55,55 M 70,30 L 85,15 M 70,50 L 85,35 M 70,70 L 85,55" />
            </g>
          </svg>
        );
      case 'four-leaves':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 50,50 C 10,50 10,10 50,10 C 50,10 50,50 50,50 Z" fill="var(--ila-green-mid)" />
            <path d="M 50,50 C 90,50 90,10 50,10 C 50,10 50,50 50,50 Z" fill="var(--ila-green-accent)" opacity="0.6"/>
            <path d="M 50,50 C 10,50 10,90 50,90 C 50,90 50,50 50,50 Z" fill="var(--ila-green-accent)" />
            <path d="M 50,50 C 90,50 90,90 50,90 C 50,90 50,50 50,50 Z" fill="var(--ila-green-deep)" />
          </svg>
        );
      case 'semi-circles':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 0,50 A 50,50 0 0,1 100,50 Z" fill="var(--ila-green-accent)" opacity="0.5"/>
            <path d="M 50,50 A 50,50 0 0,0 100,100 L 50,100 Z" fill="var(--ila-green-deep)" />
          </svg>
        );
      case 'wavy-lines':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <g stroke="var(--ila-green-deep)" strokeWidth="4" fill="none">
              <path d="M 20,0 Q 30,25 20,50 T 20,100" />
              <path d="M 40,0 Q 50,25 40,50 T 40,100" />
              <path d="M 60,0 Q 70,25 60,50 T 60,100" />
              <path d="M 80,0 Q 90,25 80,50 T 80,100" />
            </g>
          </svg>
        );
      case 'sprout':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 50,50 C 20,50 10,20 50,20 C 90,20 80,50 50,50 Z" fill="var(--ila-green-deep)" />
            <circle cx="50" cy="70" r="20" fill="var(--ila-green-accent)" opacity="0.5" />
            <circle cx="50" cy="70" r="5" fill="var(--ila-green-deep)" />
            <path d="M 50,50 L 50,20" stroke="var(--ila-green-deep)" strokeWidth="4" />
          </svg>
        );
      case 'avocado':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 20,50 C 20,20 40,10 50,10 C 60,10 80,20 80,50 C 80,80 70,90 50,90 C 30,90 20,80 20,50 Z" fill="var(--ila-green-mid)" />
            <ellipse cx="50" cy="55" rx="15" ry="20" fill="var(--ila-green-deep)" />
          </svg>
        );
      case 'large-circle':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <circle cx="50" cy="50" r="45" fill="var(--ila-green-mid)" />
            <circle cx="75" cy="50" r="8" fill="var(--ila-green-accent)" opacity="0.6" />
          </svg>
        );
      case 'half-flower':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 10,50 Q 30,20 50,50 Z" fill="var(--ila-green-accent)" opacity="0.6"/>
            <path d="M 50,50 Q 70,20 90,50 Z" fill="var(--ila-green-accent)" opacity="0.6"/>
            <path d="M 10,50 A 40,40 0 0,0 90,50 Z" fill="var(--ila-green-mid)" />
            <path d="M 50,50 L 50,100" stroke="var(--ila-green-deep)" strokeWidth="4" />
          </svg>
        );
      case 'dots':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <g fill="var(--ila-green-mid)">
              <circle cx="20" cy="20" r="12" opacity="0.7" />
              <circle cx="50" cy="20" r="12" opacity="0.5" />
              <circle cx="80" cy="20" r="12" opacity="0.7" />
              <circle cx="20" cy="50" r="12" fill="var(--ila-green-deep)" />
              <circle cx="50" cy="50" r="12" fill="var(--ila-green-deep)" />
              <circle cx="80" cy="50" r="12" fill="var(--ila-green-deep)" />
              <circle cx="20" cy="80" r="12" opacity="0.5" />
              <circle cx="50" cy="80" r="12" opacity="0.5" />
              <circle cx="80" cy="80" r="12" opacity="0.7" />
            </g>
          </svg>
        );
      case 'big-leaf':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 10,10 C 90,10 90,90 90,90 C 10,90 10,10 10,10 Z" fill="var(--ila-green-deep)" />
            <path d="M 10,10 L 90,90" stroke="var(--ila-cream, #f2f2eb)" strokeWidth="2" opacity="0.3" />
            <path d="M 30,30 L 60,20 M 50,50 L 80,40 M 70,70 L 90,60" stroke="var(--ila-cream, #f2f2eb)" strokeWidth="2" opacity="0.3" />
          </svg>
        );
      case 'two-halves':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 50,10 A 40,40 0 0,0 50,90 Z" fill="var(--ila-green-mid)" />
            <path d="M 55,10 A 40,40 0 0,1 55,90 Z" fill="var(--ila-green-accent)" opacity="0.6"/>
          </svg>
        );
      case 'flower':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <g fill="var(--ila-green-accent)" opacity="0.7">
              <path d="M 50,50 L 50,10 Q 70,30 50,50" />
              <path d="M 50,50 L 50,10 Q 30,30 50,50" />
              <path d="M 50,50 L 90,50 Q 70,70 50,50" />
              <path d="M 50,50 L 90,50 Q 70,30 50,50" />
              <path d="M 50,50 L 50,90 Q 70,70 50,50" />
              <path d="M 50,50 L 50,90 Q 30,70 50,50" />
              <path d="M 50,50 L 10,50 Q 30,70 50,50" />
              <path d="M 50,50 L 10,50 Q 30,30 50,50" />
            </g>
            <circle cx="50" cy="50" r="10" fill="var(--ila-green-deep)" />
          </svg>
        );
      case 'pointed-leaves':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 50,50 Q 10,10 50,10 Q 90,10 50,50" fill="var(--ila-green-accent)" opacity="0.6" />
            <path d="M 50,50 Q 10,90 50,90 Q 90,90 50,50" fill="var(--ila-green-mid)" />
            <path d="M 50,50 Q 10,10 10,50 Q 10,90 50,50" fill="var(--ila-green-deep)" />
            <path d="M 50,50 Q 90,10 90,50 Q 90,90 50,50" fill="var(--ila-green-mid)" opacity="0.8" />
          </svg>
        );
      case 'horizontal-waves':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <g stroke="var(--ila-green-deep)" strokeWidth="4" fill="none">
              <path d="M 0,20 Q 25,10 50,20 T 100,20" />
              <path d="M 0,40 Q 25,30 50,40 T 100,40" />
              <path d="M 0,60 Q 25,50 50,60 T 100,60" />
              <path d="M 0,80 Q 25,70 50,80 T 100,80" />
            </g>
          </svg>
        );
      case 'wheel':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--ila-green-mid)" strokeWidth="6" />
            <path d="M 50,5 L 50,95 M 5,50 L 95,50 M 18,18 L 82,82 M 18,82 L 82,18" stroke="var(--ila-green-mid)" strokeWidth="4" />
          </svg>
        );
      case 'pine':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 50,10 Q 90,50 50,90 Q 10,50 50,10 Z" fill="var(--ila-green-accent)" opacity="0.7"/>
            <path d="M 50,10 L 50,90" stroke="var(--ila-green-deep)" strokeWidth="4" />
            <path d="M 50,30 L 70,50 M 50,50 L 70,70 M 50,70 L 65,85" stroke="var(--ila-green-deep)" strokeWidth="4" strokeLinecap="round" />
            <path d="M 50,30 L 30,50 M 50,50 L 30,70 M 50,70 L 35,85" stroke="var(--ila-green-deep)" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );
      case 'donut':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <circle cx="50" cy="50" r="45" fill="var(--ila-green-mid)" />
            <circle cx="50" cy="50" r="20" fill="var(--ila-cream, #f2f2eb)" />
            <circle cx="50" cy="50" r="10" fill="var(--ila-green-accent)" opacity="0.6"/>
          </svg>
        );
      case 'abstract-tree':
        return (
          <svg viewBox="0 0 100 100" className={`geo-svg ${className}`}>
            <path d="M 10,60 A 40,40 0 0,1 90,60 Z" fill="var(--ila-green-mid)" />
            <path d="M 50,60 L 50,100" stroke="var(--ila-green-deep)" strokeWidth="4" />
            <circle cx="50" cy="80" r="10" fill="var(--ila-cream, #f2f2eb)" />
            <circle cx="50" cy="80" r="4" fill="var(--ila-green-deep)" />
          </svg>
        );
      default:
        return null;
    }
  };

  return getShape();
};

export default GeometricShape;
