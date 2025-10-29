'use client';

import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import GalleryGrid from '@/components/GalleryGrid';

export default function Gallery() {
  return (
    <>
      <Link href="/" className="back-btn">
        ← Back to Menu
      </Link>

      <Navbar />

      <div className="container">
        <h1 className="page-title">Our Gallery</h1>
        <p className="page-subtitle">
          A journey through time - from the old café lounge bar to today&apos;s Privé experience
        </p>
        
        <GalleryGrid />
      </div>

      <footer className="text-center py-4 mt-5" style={{color:'#e0b973', background:'transparent', fontSize:'1.1rem'}}>
        &copy; {new Date().getFullYear()} Privé Lounge Bar. All rights reserved.
      </footer>
    </>
  );
}
