const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'assets', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const iphoneSvg = Buffer.from(`
<svg width="1000" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#000"/>
  
  <!-- iPhone 1 - Front -->
  <g transform="translate(650, 100) rotate(-10)">
    <rect x="0" y="0" rx="28" ry="28" width="200" height="400" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
    <rect x="5" y="5" rx="24" ry="24" width="190" height="390" fill="#000"/>
    
    <!-- Dynamic Island -->
    <rect x="55" y="15" rx="10" ry="10" width="90" height="25" fill="#1a1a1a"/>
    
    <!-- Screen gradient -->
    <rect x="20" y="50" rx="12" ry="12" width="160" height="330" fill="url(#screenGrad)"/>
  </g>
  
  <!-- iPhone 2 - Back -->
  <g transform="translate(450, 120) rotate(10)">
    <rect x="0" y="0" rx="28" ry="28" width="200" height="400" fill="#8a7f8a" stroke="#6a5f6a" stroke-width="2"/>
    
    <!-- Camera bump -->
    <rect x="25" y="25" rx="16" ry="16" width="70" height="70" fill="#7a6f7a"/>
    
    <!-- Camera lenses -->
    <circle cx="42" cy="42" r="13" fill="#222"/>
    <circle cx="78" cy="42" r="13" fill="#222"/>
    <circle cx="60" cy="70" r="10" fill="#222"/>
    
    <!-- Flash -->
    <circle cx="78" cy="70" r="6" fill="#d4af37"/>
  </g>
  
  <defs>
    <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#c77dff"/>
      <stop offset="50%" stop-color="#7b2cbf"/>
      <stop offset="100%" stop-color="#3c096c"/>
    </linearGradient>
  </defs>
</svg>
`);

// Generate WebP and JPEG
const webpPath = path.join(imagesDir, 'hero-iphone14.webp');
const jpgPath = path.join(imagesDir, 'hero-iphone14.jpg');

sharp(iphoneSvg)
  .resize(1200, 720, { fit: 'cover' })
  .webp({ quality: 90 })
  .toFile(webpPath)
  .then(() => {
    console.log('Generated hero WebP image at:', webpPath);
    return sharp(iphoneSvg)
      .resize(1200, 720, { fit: 'cover' })
      .jpeg({ quality: 90 })
      .toFile(jpgPath);
  })
  .then(() => {
    console.log('Generated hero JPEG image at:', jpgPath);
    console.log('✅ Hero images generated successfully!');
  })
  .catch(err => {
    console.error('❌ Error generating hero images:', err);
  });
