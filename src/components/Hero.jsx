import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero({ settings = {} }) {
  const videoRef = useRef(null);

  const heroVideo = settings.hero_video_url || '';
  const heroPoster =
    settings.hero_image ||
    'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872269/ChatGPT_Image_Sep_19_2026_11_08_00_AM_1_xjiro4.png';
  const rawTitle = settings.hero_title;
  const heroTitle =
    rawTitle && rawTitle.trim() && rawTitle.trim().toLowerCase() !== 'golden zone'
      ? rawTitle
      : 'Premium Gold Jewellery';
  const heroSubtitle =
    settings.hero_subtitle && settings.hero_subtitle.length < 75
      ? settings.hero_subtitle
      : 'Timeless designs for every occasion.';

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [heroVideo]);

  return (
    <section
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '14px 14px 8px'
      }}
    >
      <div
        style={{
          position: 'relative',
          borderRadius: '20px',
          overflow: 'hidden',
          background: 'linear-gradient(125deg, #2D042F 0%, #4A154B 50%, #520612 100%)',
          minHeight: '235px',
          display: 'flex',
          alignItems: 'center',
          boxShadow: '0 14px 32px rgba(74, 21, 75, 0.22)'
        }}
      >
        {/* Background Video / Image positioned neatly on the right / full-bleed */}
        {heroVideo ? (
          <video
            ref={videoRef}
            key={heroVideo}
            src={heroVideo}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center right',
              opacity: 0.72
            }}
          />
        ) : (
          <img
            src={heroPoster}
            alt="Golden Zone 1 Gram Gold-Plated Jewellery"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center right',
              opacity: 0.72
            }}
          />
        )}

        {/* Deep Purple-Maroon Velvet Scrim for crisp white & gold legibility */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(95deg, rgba(45, 4, 47, 0.94) 0%, rgba(74, 21, 75, 0.82) 48%, rgba(82, 6, 18, 0.25) 100%)'
          }}
        />

        {/* Hero Copy & CTA */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            padding: '32px 24px',
            maxWidth: '540px',
            color: '#FFFFFF'
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.70rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#E8CD90',
              marginBottom: '8px'
            }}
          >
            Golden Zone • 1 Gram Gold-Plated
          </span>

          <h1
            style={{
              fontSize: 'clamp(1.65rem, 5vw, 2.55rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              color: '#FDFBF7',
              marginBottom: '10px',
              letterSpacing: '-0.02em'
            }}
          >
            {heroTitle}
          </h1>

          <p
            style={{
              fontSize: 'clamp(0.84rem, 2.2vw, 0.98rem)',
              color: '#F3ECE1',
              opacity: 0.92,
              lineHeight: 1.45,
              marginBottom: '20px',
              maxWidth: '34ch'
            }}
          >
            {heroSubtitle}
          </p>

          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, #F5E1A4 0%, #D9B466 100%)',
              color: '#3A0A12',
              padding: '10px 22px',
              borderRadius: '9999px',
              fontSize: '0.86rem',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.24)'
            }}
          >
            <span>Shop Now</span>
            <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Minimal Carousel Indicator Dots */}
      <div
        aria-hidden="true"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px',
          marginTop: '10px'
        }}
      >
        <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#4A154B' }} />
        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#D4C9BC' }} />
        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#D4C9BC' }} />
        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#D4C9BC' }} />
      </div>
    </section>
  );
}
