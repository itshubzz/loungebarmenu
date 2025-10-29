export interface Product {
  name: string;
  filename: string;
  price: string;
  imagePath: string;
  category: string;
}

export interface Category {
  name: string;
  directory: string;
  products: Product[];
}

export interface GalleryImage {
  filename: string;
  path: string;
  alt: string;
}
