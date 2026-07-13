const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'assets', 'images');

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Create SVG buffers for each product
const ps5Svg = Buffer.from(`
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ps5bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#ps5bg)"/>
  <g transform="translate(600, 600)">
    <rect x="-200" y="-160" width="400" height="320" rx="40" fill="#fff"/>
    <rect x="-240" y="-140" width="80" height="280" rx="20" fill="#fff"/>
    <rect x="160" y="-140" width="80" height="280" rx="20" fill="#fff"/>
    <rect x="-60" y="-40" width="120" height="80" rx="16" fill="#1a1a1a"/>
    <circle cx="0" cy="0" r="30" fill="#fff" stroke="#1a1a1a" stroke-width="6"/>
  </g>
</svg>
`);

const womenSvg = Buffer.from(`
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="womenbg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2d1b3d;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1a0f25;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#womenbg)"/>
  <g transform="translate(900, 600)">
    <circle cx="0" cy="-80" r="60" fill="#f5deb3"/>
    <path d="M-100,-20 L-80,60 L0,40 L80,60 L100,-20 L90,-60 Q0,-100 L-90,-60 Z" fill="#e8c39e"/>
    <path d="M-80,-20 L-60,40 L0,20 L60,40 L80,-20 L70,-50 Q0,-80 L-70,-50 Z" fill="#8b4513"/>
  </g>
</svg>
`);

const speakersSvg = Buffer.from(`
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f5f5f5"/>
  <g transform="translate(600, 600)">
    <rect x="-180" y="-210" width="360" height="420" rx="60" fill="#333"/>
    <circle cx="0" cy="0" r="120" fill="#222"/>
    <circle cx="0" cy="0" r="75" fill="#111"/>
    <rect x="-15" y="90" width="30" height="60" rx="15" fill="#444"/>
  </g>
</svg>
`);

const perfumeSvg = Buffer.from(`
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f5f5f5"/>
  <g transform="translate(600, 650)">
    <rect x="-75" y="-180" width="150" height="240" rx="30" fill="#d4af37"/>
    <rect x="-45" y="-225" width="90" height="45" rx="15" fill="#8b4513"/>
    <circle cx="0" cy="-255" r="30" fill="#fff"/>
  </g>
</svg>
`);

// Function to generate both WebP and JPEG
const generateImages = async (name, svgBuffer) => {
  // Generate WebP
  await sharp(svgBuffer)
    .resize(1200, 1200)
    .webp({ quality: 85 })
    .toFile(path.join(imagesDir, `${name}.webp`));
  
  // Generate JPEG (fallback)
  await sharp(svgBuffer)
    .resize(1200, 1200)
    .jpeg({ quality: 85 })
    .toFile(path.join(imagesDir, `${name}.jpg`));
};

// Generate all images
Promise.all([
  generateImages('playstation5', ps5Svg),
  generateImages('women-collections', womenSvg),
  generateImages('speakers', speakersSvg),
  generateImages('perfume', perfumeSvg)
]).then(() => {
  console.log('✅ All images generated successfully!');
}).catch(err => {
  console.error('❌ Error generating images:', err);
});
