import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function MoveToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 260) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label="Move to Top"
      title="Back to Top"
      className="move-to-top-btn"
      style={{
        position: 'fixed',
        bottom: '22px',
        right: '18px',
        zIndex: 50,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        backgroundColor: '#520612',
        color: '#F5E8C7',
        border: '1.5px solid #C5A059',
        boxShadow: '0 4px 14px rgba(82, 6, 18, 0.35)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
        animation: 'fadeIn 0.25s ease-out'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = '#73111F';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 6px 18px rgba(82, 6, 18, 0.45)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = '#520612';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 14px rgba(82, 6, 18, 0.35)';
      }}
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  );
}
