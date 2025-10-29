import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const galleryPath = path.join(process.cwd(), 'public', 'img', 'gallery');
    
    const files = fs.readdirSync(galleryPath);
    const imageFiles = files
      .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })); // Natural sort
    
    const images = imageFiles.map(filename => ({
      filename,
      path: `/img/gallery/${filename}`,
      alt: `Privé Lounge Bar Gallery Image - ${filename.replace(/\.[^/.]+$/, "")}`
    }));

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error in gallery API:', error);
    return NextResponse.json({ error: 'Failed to load gallery images' }, { status: 500 });
  }
}
