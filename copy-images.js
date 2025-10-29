const fs = require('fs');
const path = require('path');

// Source directory (your PHP project)
const sourceDir = '../img';
// Destination directory (Next.js public folder)
const destDir = './public/img';

// Create destination directory if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Function to copy directory recursively
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied: ${entry.name}`);
    }
  }
}

// Copy video file
const videoSource = '../video/PRIVE.mp4';
const videoDest = './public/video/PRIVE.mp4';

if (fs.existsSync(videoSource)) {
  if (!fs.existsSync('./public/video')) {
    fs.mkdirSync('./public/video', { recursive: true });
  }
  fs.copyFileSync(videoSource, videoDest);
  console.log('Copied: PRIVE.mp4');
}

// Copy images
if (fs.existsSync(sourceDir)) {
  copyDir(sourceDir, destDir);
  console.log('✅ All images copied successfully!');
} else {
  console.log('❌ Source directory not found. Please make sure the PHP project is in the parent directory.');
}
