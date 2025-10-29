'use client';

export default function FlyerSection() {
  return (
    <div className="flyer-section mb-5">
      <h2 className="category-title text-center">Banana Smoothie</h2>
      <div className="d-flex justify-content-center">
        <div className="flyer-container">
          <img 
            src="/img/flyers/banana-smoothie.jpg" 
            alt="Banana Smoothie" 
            className="menu-flyer"
          />
        </div>
      </div>
    </div>
  );
}
