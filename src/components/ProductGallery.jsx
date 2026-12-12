import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://pashupati.co/cdn/shop/files/B35A6888-45CE-4752-A4A2-7951A478EA61.jpg?v=1775994142&width=600';

export default function ProductGallery({ images = [], productName = 'Jewellery', overlayTopRight = null }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const touchStartX = useRef(null);
  const zoomDialogRef = useRef(null);

  const displayImages = images.length > 0 ? images : [FALLBACK_IMAGE];

  useEffect(() => {
    setActiveIndex(0);
    setIsZoomOpen(false);
  }, [images]);

  useEffect(() => {
    const dlg = zoomDialogRef.current;
    if (!dlg) return;
    if (isZoomOpen) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [isZoomOpen]);

  const handlePrev = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : displayImages.length - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev < displayImages.length - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    touchStartX.current = null;
  };

  return (
    <div style={{ width: '100%' }}>
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1 / 0.92',
          backgroundColor: 'var(--color-white)',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid var(--color-border)',
          boxShadow: '0 4px 16px rgba(81, 1, 147, 0.04)',
          cursor: 'zoom-in'
        }}
        onClick={() => setIsZoomOpen(true)}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            transform: `translateX(-${activeIndex * 100}%)`,
            transition: 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          {displayImages.map((img, idx) => (
            <div key={idx} style={{ width: '100%', height: '100%', flexShrink: 0, padding: '10px', boxSizing: 'border-box' }}>
              <img
                src={img}
                alt={`${productName} view ${idx + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', borderRadius: '12px' }}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>

        {/* Top-Right Optional Slot (Wishlist Heart) + Zoom button */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            display: 'flex',
            gap: '8px',
            zIndex: 3
          }}
        >
          {overlayTopRight}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsZoomOpen(true);
            }}
            aria-label="Zoom product image"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.94)',
              color: 'var(--color-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(81, 1, 147, 0.08)'
            }}
          >
            <Maximize2 size={15} aria-hidden="true" />
          </button>
        </div>

        {/* Arrows */}
        {displayImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(81, 1, 147, 0.1)',
                zIndex: 2
              }}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(81, 1, 147, 0.1)',
                zIndex: 2
              }}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}

        {/* Dots Indicator */}
        {displayImages.length > 1 && (
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              border: '1px solid var(--color-border)',
              backdropFilter: 'blur(4px)',
              zIndex: 2
            }}
          >
            {displayImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View image ${idx + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                style={{
                  width: activeIndex === idx ? '16px' : '6px',
                  height: '6px',
                  borderRadius: '9999px',
                  border: 'none',
                  padding: 0,
                  backgroundColor: activeIndex === idx ? 'var(--color-primary)' : 'var(--color-border)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: '10px',
            marginTop: '12px',
            overflowX: 'auto',
            padding: '2px'
          }}
        >
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select thumbnail ${idx + 1}`}
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '10px',
                overflow: 'hidden',
                flexShrink: 0,
                border: activeIndex === idx ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                padding: '2px',
                backgroundColor: 'var(--color-white)',
                cursor: 'pointer',
                opacity: activeIndex === idx ? 1 : 0.72
              }}
            >
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '6px' }} loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {/* Native <dialog> Zoom Lightbox */}
      <dialog
        ref={zoomDialogRef}
        className="gz-native-dialog"
        aria-label={`${productName} enlarged view`}
        onCancel={(e) => {
          e.preventDefault();
          setIsZoomOpen(false);
        }}
        onClick={(e) => {
          if (e.target === zoomDialogRef.current) setIsZoomOpen(false);
        }}
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <button
            type="button"
            autoFocus
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close enlarged view"
            style={{
              position: 'absolute',
              top: '-14px',
              right: '-14px',
              backgroundColor: 'var(--color-white)',
              color: 'var(--color-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: '50%',
              width: '38px',
              height: '38px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(36, 32, 42, 0.22)'
            }}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <img
            src={displayImages[activeIndex]}
            alt={productName}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              objectFit: 'contain',
              borderRadius: '14px',
              backgroundColor: '#FFFFFF'
            }}
          />
        </div>
      </dialog>
    </div>
  );
}
