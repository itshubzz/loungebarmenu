'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/types';

interface CategorySectionProps {
  categoryName: string;
  directory: string;
}

export default function CategorySection({ categoryName, directory }: CategorySectionProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch('/api/products');
        const data = await response.json();
        const categoryProducts = data[categoryName] || [];
        setProducts(categoryProducts);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [categoryName]);

  if (loading) {
    return (
      <>
        <div className="category-title">{categoryName}</div>
        <div className="row g-4 mb-5">
          <div className="col-12 text-center">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="category-title">{categoryName}</div>
      <div className="row g-4 mb-5">
        {products.length > 0 ? (
          products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))
        ) : (
          <div className="col-12 text-center text-muted">
            <p>No products available for {categoryName}</p>
            <p className="small">Make sure images are in public/img/{categoryName.toLowerCase().replace(/\s+/g, '_')}/</p>
          </div>
        )}
      </div>
    </>
  );
}
