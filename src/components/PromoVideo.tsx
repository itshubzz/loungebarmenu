'use client';

import { useEffect } from 'react';

export default function PromoVideo() {
  useEffect(() => {
    // iOS Safari autoplay fallback
    const video = document.querySelector('.promo-video') as HTMLVideoElement;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(function(error) {
          console.log('Autoplay prevented:', error);
        });
      }
    }
  }, []);

  return (
    <div className="promo-video-container">
      <video 
        className="promo-video" 
        autoPlay 
        muted 
        loop 
        playsInline 
        webkit-playsinline
      >
        <source src="/video/PRIVE.mp4" type="video/mp4" />
        <source src="/video/PRIVE.webm" type="video/webm" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
