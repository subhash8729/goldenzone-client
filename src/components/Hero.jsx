import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ArrowRight, UserCheck, ShoppingBag } from 'lucide-react';

export default function Hero({ settings = {} }) {
  const { isAuthenticated, openAuthModal, user } = useAuth();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const heroVideo = settings.hero_video_url || 'https://res.cloudinary.com/dgxaol7mz/video/upload/v1789876791/videoplayback_hwcfti.mp4';
  const heroPoster = settings.hero_image || 'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872269/ChatGPT_Image_Sep_19_2026_11_08_00_AM_1_xjiro4.png';
  const heroTitle = settings.hero_title || 'Golden Zone';
  const heroSubtitle = settings.hero_subtitle || 'Discover premium 1 gram gold-plated jewellery crafted for timeless everyday style.';

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handled silently for browser auto-play policy nuances
      });
    }
  }, [heroVideo]);

  const handleCtaClick = () => {
    if (!isAuthenticated) {
      openAuthModal();
    } else {
      navigate('/shop');
    }
  };

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      backgroundColor: '#0F0B08',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '420px',
      height: 'min(66vh, 560px)',
      paddingTop: '50px',
      paddingBottom: '20px'
    }}>
      {/* Background HTML5 AutoPlay Video or Poster */}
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
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 18%'
        }}
      />

      {/* Subtle Dark Scrim for Crisp Contrast on White Text */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.22) 50%, rgba(0, 0, 0, 0.40) 100%)',
        pointerEvents: 'none'
      }} />

      {/* Brand Center Content: Title & Logo Badge (Matching Reference Screenshot) */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 20px',
        color: '#FFFFFF'
      }}>
        {/* Bold Clean Golden Zone Title */}
        <h1 style={{
          fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
          fontSize: 'clamp(2.2rem, 7vw, 3.4rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          color: '#FFFFFF',
          textShadow: '0 2px 14px rgba(0, 0, 0, 0.65)',
          marginBottom: '12px',
          letterSpacing: '-0.01em'
        }}>
          {heroTitle}
        </h1>

        {/* Golden Zone Square/Rounded Logo Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.45)',
          backgroundColor: '#4A154B'
        }}>
          <img
            src={settings.logo_url || 'https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872272/ChatGPT_Image_Sep_19_2026_11_08_00_AM_nrqbem.png'}
            alt="Golden Zone"
            style={{
              height: '52px',
              width: 'auto',
              display: 'block',
              objectFit: 'contain'
            }}
          />
        </div>
      </div>
    </section>
  );
}
