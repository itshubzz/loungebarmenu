import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const categories = {
      'Carbonated Drinks': 'carbonated_drinks',
      'Non-Carbonated Drinks': 'non_carbonated_drinks',
      'Coffees': 'coffees',
      'Energy Drinks': 'energy_drinks',
      // 'Ice Creams': 'ice_creams', // Commented out - will add back later
      'Hot Chocolate': 'hot_chocolate',
      'Waters': 'waters',
    };

    const result: any = {};

    for (const [categoryName, folderName] of Object.entries(categories)) {
      const folderPath = path.join(process.cwd(), 'public', 'img', folderName);
      
      try {
        const files = fs.readdirSync(folderPath);
        const imageFiles = files.filter(file => 
          /\.(jpg|jpeg|png|webp)$/i.test(file)
        );
        
        result[categoryName] = imageFiles.map(filename => ({
          filename,
          imagePath: `/img/${folderName}/${filename}`,
          name: formatProductName(filename),
          price: getProductPrice(filename, categoryName),
          category: categoryName
        }));
      } catch (error) {
        console.error(`Error reading folder ${folderName}:`, error);
        result[categoryName] = [];
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error in products API:', error);
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}

function formatProductName(filename: string): string {
  const name = filename.replace(/\.[^/.]+$/, "");
  return name
    .replace(/[_-]/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function getProductPrice(filename: string, category: string): string {
  const name = filename.replace(/\.[^/.]+$/, "").toLowerCase();
  
  // Carbonated and Non-Carbonated Drinks
  if (category === 'Carbonated Drinks' || category === 'Non-Carbonated Drinks') {
    return '80 Den';
  }
  
  // Coffees
  if (category === 'Coffees') {
    switch (name) {
      case 'americano':
        return '60 Den';
      case 'cappuccino':
        return '70 Den';
      case 'espresso':
        return '60 Den';
      case 'latte':
        return '70 Den';
      case 'macchiato':
        return '70 Den';
      case 'nescaffe':
        return '70 Den';
      default:
        return '70 Den';
    }
  }
  
  // Energy Drinks
  if (category === 'Energy Drinks') {
    switch (name) {
      case 'golden eagle energydrink':
        return '80 Den';
      case 'red bull energydrink':
        return '200 Den';
      case 'red rain energydrink':
        return '80 Den';
      default:
        return '80 Den';
    }
  }
  
  // Hot Chocolate
  if (category === 'Hot Chocolate') {
    return '100 Den';
  }
  
  // Waters
  if (category === 'Waters') {
    return '60 Den';
  }
  
  return '80 Den'; // Default price
}
