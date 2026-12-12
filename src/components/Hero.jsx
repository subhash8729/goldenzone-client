import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Hero({ settings = {} }) {
  const videoRef = useRef(null);

  const heroVideo =
    settings.hero_video_url ||
    'https://res.cloudinary.com/dgxaol7mz/video/upload/v1789876791/videoplayback_hwcfti.mp4';
  const heroPoster =
    settings.hero_image ||
    'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872269/ChatGPT_Image_Sep_19_2026_11_08_00_AM_1_xjiro4.png';

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [heroVideo]);

  return (
    <section
      aria-label="Promotional jewellery showcase"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '12px 14px 4px'
      }}
    >
      <div
        style={{
          position: 'relative',
          borderRadius: '18px',
          overflow: 'hidden',
          backgroundColor: 'var(--color-bg-light)',
          border: '1px solid var(--color-border)',
          aspectRatio: '16 / 9',
          minHeight: '220px',
          maxHeight: '460px',
          width: '100%',
          boxShadow: '0 6px 20px rgba(81, 1, 147, 0.06)'
        }}
      >
        <video
          ref={videoRef}
          key={heroVideo}
          src={heroVideo}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }}
        />

        {/* Single elegant Shop Now button over the video */}
        <Link
          to="/shop"
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#510193',
            color: '#FFFFFF',
            padding: '10px 26px',
            borderRadius: '9999px',
            fontSize: '0.86rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
            textDecoration: 'none',
            boxShadow: '0 4px 16px rgba(36, 32, 42, 0.25)',
            whiteSpace: 'nowrap'
          }}
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
