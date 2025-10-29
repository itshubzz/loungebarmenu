'use client';

import Navbar from '@/components/Navbar';
import PromoVideo from '@/components/PromoVideo';
import FlyerSection from '@/components/FlyerSection';
import CategorySection from '@/components/CategorySection';
export default function Home() {
  const categories = {
    'Carbonated Drinks': '/img/carbonated_drinks',
    'Non-Carbonated Drinks': '/img/non_carbonated_drinks',
    'Coffees': '/img/coffees',
    'Energy Drinks': '/img/energy_drinks',
    // 'Ice Creams': '/img/ice_creams', // Commented out - will add back later
    'Hot Chocolate': '/img/hot_chocolate',
    'Waters': '/img/waters',
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <PromoVideo />
        <FlyerSection />
        
        {Object.entries(categories).map(([categoryName, directory]) => (
          <CategorySection 
            key={categoryName}
            categoryName={categoryName}
            directory={directory}
          />
        ))}
      </div>
      
      <footer className="text-center py-4 mt-5" style={{color:'#e0b973', background:'transparent', fontSize:'1.1rem'}}>
        &copy; {new Date().getFullYear()} Privé Lounge Bar. All rights reserved.
      </footer>
    </>
  );
}
