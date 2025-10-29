'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark mb-4">
      <div className="container d-flex align-items-center">
        <img 
          src="/img/logo/logo.png" 
          alt="Privé Logo" 
          className="me-3 rounded"
          style={{
            height: '48px',
            width: 'auto',
            boxShadow: '0 2px 8px #0004',
            background: '#fff1',
            padding: '2px'
          }}
        />
        <Link 
          className="navbar-brand fw-bold fs-2" 
          href="/"
          style={{ color: '#e0b973', letterSpacing: '2px' }}
        >
          Privé Lounge Bar
        </Link>
        <div className="ms-auto">
          <Link 
            href="/gallery" 
            className="btn btn-outline-warning"
            style={{ 
              borderColor: '#e0b973', 
              color: '#e0b973', 
              fontWeight: '600', 
              letterSpacing: '0.5px' 
            }}
          >
            📸 Gallery
          </Link>
        </div>
      </div>
    </nav>
  );
}
