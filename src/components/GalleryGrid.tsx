'use client';

import { useState, useEffect } from 'react';
import { GalleryImage } from '@/types';

export default function GalleryGrid() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGalleryImages = async () => {
      try {
        const response = await fetch('/api/gallery');
        const data = await response.json();
        setImages(data);
      } catch (error) {
        console.error('Error loading gallery images:', error);
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    loadGalleryImages();
  }, []);

  if (loading) {
    return (
      <div className="gallery-container">
        <div className="gallery-grid">
          <div className="col-12 text-center">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <div className="gallery-grid">
        {images.length > 0 ? (
          images.map((image, index) => (
            <div key={index} className="gallery-item">
              <a 
                href={image.path} 
                data-lightbox="gallery" 
                data-title={`Privé Lounge Bar - ${image.alt}`}
              >
                <img 
                  src={image.path} 
                  alt={image.alt}
                  className="w-100 h-auto"
                  loading="lazy"
                />
              </a>
            </div>
          ))
        ) : (
          <div className="col-12 text-center text-muted">
            No gallery images available
          </div>
        )}
      </div>
    </div>
  );
}
