import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function MoveToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 260);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Move to Top"
      title="Back to Top"
      className="move-to-top-btn"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '16px',
        zIndex: 50,
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-white)',
        border: '1.5px solid var(--color-white)',
        boxShadow: '0 4px 14px rgba(81, 1, 147, 0.25)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <ArrowUp size={18} strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
