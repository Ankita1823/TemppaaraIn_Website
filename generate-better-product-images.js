const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'assets', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const productSvgs = {
  1: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(200, 200)">
    <rect x="0" y="0" width="800" height="800" rx="120" fill="#1a1a1a"/>
    <!-- Controller -->
    <rect x="100" y="300" width="600" height="200" rx="80" fill="#e63946"/>
    <rect x="50" y="320" width="120" height="160" rx="60" fill="#e63946"/>
    <rect x="630" y="320" width="120" height="160" rx="60" fill="#e63946"/>
    <circle cx="200" cy="400" r="30" fill="#000"/>
    <circle cx="580" cy="380" r="20" fill="#000"/>
    <circle cx="620" cy="420" r="20" fill="#000"/>
    <circle cx="580" cy="460" r="20" fill="#000"/>
  </g>
</svg>
`,
  2: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(150, 200)">
    <rect x="0" y="0" width="900" height="800" rx="30" fill="#0a0a0a"/>
    <rect x="30" y="30" width="840" height="740" rx="20" fill="#1a1a1a"/>
    <!-- Keys -->
    <g fill="#333" transform="translate(50, 100)">
      <rect x="0" y="0" width="60" height="60" rx="10"/>
      <rect x="80" y="0" width="60" height="60" rx="10"/>
      <rect x="160" y="0" width="60" height="60" rx="10"/>
      <rect x="240" y="0" width="60" height="60" rx="10"/>
      <rect x="320" y="0" width="60" height="60" rx="10"/>
      <rect x="400" y="0" width="60" height="60" rx="10"/>
      <rect x="480" y="0" width="60" height="60" rx="10"/>
      <rect x="560" y="0" width="60" height="60" rx="10"/>
      <rect x="0" y="80" width="60" height="60" rx="10"/>
      <rect x="80" y="80" width="60" height="60" rx="10"/>
      <rect x="160" y="80" width="60" height="60" rx="10"/>
      <rect x="240" y="80" width="60" height="60" rx="10"/>
    </g>
  </g>
</svg>
`,
  3: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(200, 150)">
    <rect x="0" y="0" width="800" height="900" rx="40" fill="#1a1a1a"/>
    <rect x="20" y="20" width="760" height="680" rx="30" fill="#111"/>
    <rect x="350" y="700" width="100" height="100" rx="20" fill="#333"/>
    <rect x="280" y="820" width="240" height="60" rx="15" fill="#444"/>
  </g>
</svg>
`,
  4: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(300, 150)">
    <rect x="0" y="0" width="600" height="400" rx="30" fill="#666"/>
    <rect x="50" y="350" width="500" height="150" rx="40" fill="#888"/>
    <rect x="100" y="480" width="80" height="300" rx="20" fill="#555"/>
    <rect x="420" y="480" width="80" height="300" rx="20" fill="#555"/>
    <rect x="50" y="760" width="180" height="40" rx="20" fill="#444"/>
    <rect x="370" y="760" width="180" height="40" rx="20" fill="#444"/>
  </g>
</svg>
`,
  5: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(300, 100)">
    <path d="M0,150 Q-50,400 0,950 L600,950 Q650,400 600,150 L450,150 Q300,280 150,150 Z" fill="#DB4444"/>
    <circle cx="300" cy="50" r="100" fill="#f8f9fa" stroke="#DB4444" stroke-width="12"/>
  </g>
</svg>
`,
  6: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(200, 350)">
    <rect x="0" y="0" width="800" height="500" rx="80" fill="#d4af37"/>
    <rect x="40" y="40" width="720" height="420" rx="60" fill="#f5deb3"/>
    <path d="M200,100 Q400,250 200,400 Q400,250 600,100 Q400,250 600,400" stroke="#d4af37" stroke-width="32" fill="none"/>
    <rect x="350" y="-80" width="200" height="120" rx="50" fill="#c4a437"/>
  </g>
</svg>
`,
  7: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(150, 200)">
    <rect x="0" y="0" width="900" height="800" rx="40" fill="#1a1a1a"/>
    <circle cx="250" cy="400" r="150" fill="#222" stroke="#00FF66" stroke-width="12"/>
    <circle cx="650" cy="400" r="150" fill="#222" stroke="#00FF66" stroke-width="12"/>
    <rect x="350" y="320" width="200" height="160" rx="40" fill="#333"/>
  </g>
</svg>
`,
  8: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(250, 100)">
    <rect x="0" y="0" width="700" height="120" rx="20" fill="#8B4513"/>
    <rect x="0" y="200" width="700" height="120" rx="20" fill="#8B4513"/>
    <rect x="0" y="400" width="700" height="120" rx="20" fill="#8B4513"/>
    <rect x="0" y="600" width="700" height="120" rx="20" fill="#8B4513"/>
    <rect x="-30" y="0" width="40" height="720" rx="20" fill="#A0522D"/>
    <rect x="690" y="0" width="40" height="720" rx="20" fill="#A0522D"/>
  </g>
</svg>
`,
  9: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(300, 100)">
    <rect x="0" y="0" width="600" height="1000" rx="60" fill="#4A4A4A"/>
    <rect x="30" y="30" width="540" height="940" rx="45" fill="#FFD700"/>
    <text x="300" y="500" dominant-baseline="middle" text-anchor="middle" font-size="54" font-weight="bold" fill="#4A4A4A">DOG FOOD</text>
    <circle cx="300" cy="300" r="80" fill="#FFA500"/>
    <circle cx="255" cy="275" r="18" fill="#000"/>
    <circle cx="345" cy="275" r="18" fill="#000"/>
    <ellipse cx="300" cy="320" rx="28" ry="18" fill="#000"/>
  </g>
</svg>
`,
 10: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(250, 200)">
    <rect x="0" y="0" width="700" height="800" rx="60" fill="#1a1a1a"/>
    <circle cx="450" cy="400" r="200" fill="#222" stroke="#333" stroke-width="20"/>
    <circle cx="450" cy="400" r="120" fill="#111"/>
    <circle cx="450" cy="400" r="60" fill="#0a0a0a"/>
    <rect x="50" y="80" width="160" height="120" rx="25" fill="#333"/>
    <text x="130" y="650" dominant-baseline="middle" text-anchor="middle" font-size="48" font-weight="bold" fill="#fff">CANON</text>
  </g>
</svg>
`,
 11: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(200, 150)">
    <rect x="0" y="0" width="800" height="600" rx="40" fill="#1a1a1a"/>
    <rect x="30" y="30" width="740" height="500" rx="25" fill="#111"/>
    <rect x="0" y="540" width="800" height="100" rx="30" fill="#222"/>
    <rect x="20" y="640" width="760" height="60" rx="30" fill="#333"/>
  </g>
</svg>
`,
 12: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(250, 150)">
    <rect x="0" y="0" width="200" height="900" rx="40" fill="#4A90E2"/>
    <rect x="250" y="50" width="250" height="800" rx="45" fill="#5DADE2"/>
    <rect x="550" y="0" width="180" height="950" rx="40" fill="#3498DB"/>
    <text x="375" y="1080" dominant-baseline="middle" text-anchor="middle" font-size="48" font-weight="bold" fill="#333">CUROLOGY</text>
  </g>
</svg>
`,
 13: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(150, 250) scale(0.8)">
    <rect x="0" y="0" width="900" height="500" rx="100" fill="#E63946"/>
    <rect x="100" y="-150" width="700" height="200" rx="50" fill="#E63946"/>
    <circle cx="200" cy="600" r="120" fill="#333"/>
    <circle cx="700" cy="600" r="120" fill="#333"/>
  </g>
</svg>
`,
 14: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(200, 200) rotate(-15)">
    <ellipse cx="400" cy="400" rx="400" ry="200" fill="#FFEB3B"/>
    <rect x="0" y="560" width="800" height="120" rx="60" fill="#212121"/>
  </g>
</svg>
`,
 15: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(200, 200) scale(3)">
    <rect x="0" y="0" width="200" height="140" rx="50" fill="#e63946"/>
    <rect x="-50" y="10" width="70" height="120" rx="40" fill="#e63946"/>
    <rect x="180" y="10" width="70" height="120" rx="40" fill="#e63946"/>
    <circle cx="50" cy="70" r="20" fill="#000"/>
    <circle cx="150" cy="50" r="15" fill="#000"/>
    <circle cx="170" cy="80" r="15" fill="#000"/>
    <circle cx="150" cy="110" r="15" fill="#000"/>
    <circle cx="130" cy="80" r="15" fill="#000"/>
  </g>
</svg>
`,
 16: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <g transform="translate(300, 100)">
    <path d="M0,150 Q-50,400 0,950 L600,950 Q650,400 600,150 L450,150 Q300,280 150,150 Z" fill="#4CAF50"/>
    <circle cx="300" cy="50" r="100" fill="#f8f9fa" stroke="#4CAF50" stroke-width="12"/>
  </g>
</svg>
`
};

// Function to generate both WebP and JPEG
const generateProductImages = async (productId, svgContent) => {
  const webpPath = path.join(imagesDir, `product-${productId}.webp`);
  const jpgPath = path.join(imagesDir, `product-${productId}.jpg`);
  
  try {
    await sharp(Buffer.from(svgContent))
      .resize(1200, 1200, { fit: 'contain', background: '#f8f9fa' })
      .webp({ quality: 95 })
      .toFile(webpPath);
    
    await sharp(Buffer.from(svgContent))
      .resize(1200, 1200, { fit: 'contain', background: '#f8f9fa' })
      .jpeg({ quality: 95 })
      .toFile(jpgPath);
    
    console.log(`✅ Generated images for Product ${productId}`);
  } catch (err) {
    console.error(`❌ Error generating images for Product ${productId}:`, err);
  }
};

// Generate all product images
const generateAll = async () => {
  const productIds = Object.keys(productSvgs).map(Number);
  await Promise.all(productIds.map(id => generateProductImages(id, productSvgs[id])));
  console.log('\n🎉 All product images generated successfully!');
};

generateAll();
