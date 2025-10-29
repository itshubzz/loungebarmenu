import { Category, Product } from '@/types';
import { formatProductName, getProductPrice } from './utils';

// Define the categories and their corresponding image directories
export const categories: Record<string, string> = {
  'Carbonated Drinks': '/img/carbonated_drinks',
  'Non-Carbonated Drinks': '/img/non_carbonated_drinks',
  'Coffees': '/img/coffees',
  'Energy Drinks': '/img/energy_drinks',
  // 'Ice Creams': '/img/ice_creams', // Commented out - will add back later
  'Hot Chocolate': '/img/hot_chocolate',
  'Waters': '/img/waters',
};

// This would typically be replaced with actual file system reading or API calls
// For now, we'll define the products statically based on your current images
export const getProducts = (): Category[] => {
  const productCategories: Category[] = [];
  
  Object.entries(categories).forEach(([categoryName, directory]) => {
    // In a real implementation, you would read from the file system
    // For now, we'll return empty arrays and handle this in the components
    productCategories.push({
      name: categoryName,
      directory,
      products: []
    });
  });
  
  return productCategories;
};

// Helper function to get all image files from a directory
export const getImageFiles = (directory: string): string[] => {
  // This is a placeholder - in a real app, you'd use fs.readdir or an API
  // For now, we'll return an empty array and handle this in the components
  return [];
};
