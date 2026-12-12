import React, { useState, useEffect } from 'react';

export default function SitePreloader({ onFinish }) {
  const [stage, setStage] = useState('active');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStage('fading');
    }, 1150);

    const timer2 = setTimeout(() => {
      setStage('hidden');
      if (onFinish) onFinish();
    }, 1600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onFinish]);

  if (stage === 'hidden') return null;

  return (
    <div
      className={`gz-preloader ${stage === 'fading' ? 'gz-preloader-fade-out' : ''}`}
      aria-hidden="true"
    >
      <div className="gz-preloader-content">
        <div className="gz-preloader-emblem-wrap">
          <div className="gz-preloader-orbit" />
          <img
            src="https://res.cloudinary.com/dgxaol7mz/image/upload/v1789872269/ChatGPT_Image_Sep_19_2026_11_08_00_AM_1_xjiro4.png"
            alt="Golden Zone"
            className="gz-preloader-logo"
          />
        </div>

        <div className="gz-preloader-title-wrap">
          <h1 className="gz-preloader-title">GOLDEN ZONE</h1>
          <p className="gz-preloader-subtitle">1 GRAM GOLD-PLATED JEWELLERY</p>
        </div>

        <div className="gz-preloader-progress-track">
          <div className="gz-preloader-progress-bar" />
        </div>
      </div>
    </div>
  );
}
