export function formatProductName(filename: string): string {
  const name = filename.replace(/\.[^/.]+$/, ""); // Remove extension
  return name
    .replace(/[_-]/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function getProductPrice(filename: string, category: string): string {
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
