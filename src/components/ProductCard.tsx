'use client';

import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="col-6 col-sm-4 col-md-3 col-lg-2">
      <div className="card product-card h-100">
        <img 
          src={product.imagePath} 
          alt={product.name}
          className="product-img"
        />
        <div className="card-body p-2 d-flex flex-column justify-content-end">
          <div className="product-name">{product.name}</div>
          <div className="product-price">{product.price}</div>
        </div>
      </div>
    </div>
  );
}
