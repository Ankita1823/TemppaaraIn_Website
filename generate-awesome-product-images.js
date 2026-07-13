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
  <defs>
    <radialGradient id="gamepad-bg" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#2a2a2a" />
      <stop offset="100%" stop-color="#0f0f0f" />
    </radialGradient>
    <linearGradient id="gamepad-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e63946" />
      <stop offset="100%" stop-color="#c1121f" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#gamepad-bg)" />
  <g transform="translate(150, 250)" filter="drop-shadow(0 30px 60px rgba(0,0,0,0.4))">
    <rect x="0" y="100" width="900" height="400" rx="180" fill="url(#gamepad-grad)" />
    <rect x="-50" y="130" width="180" height="340" rx="80" fill="url(#gamepad-grad)" />
    <rect x="770" y="130" width="180" height="340" rx="80" fill="url(#gamepad-grad)" />
    <circle cx="250" cy="300" r="50" fill="#000" />
    <circle cx="650" cy="250" r="35" fill="#ffbe0b" />
    <circle cx="720" cy="320" r="35" fill="#3a86ff" />
    <circle cx="650" cy="390" r="35" fill="#06d6a0" />
    <circle cx="580" cy="320" r="35" fill="#ef476f" />
  </g>
</svg>
`,
  2: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="keyboard-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1a1a1a" />
      <stop offset="100%" stop-color="#0a0a0a" />
    </linearGradient>
    <linearGradient id="key-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3a3a3a" />
      <stop offset="100%" stop-color="#222" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#keyboard-bg)" />
  <g transform="translate(100, 200)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.5))">
    <rect x="0" y="0" width="1000" height="800" rx="40" fill="#0f0f0f" />
    <g fill="url(#key-grad)">
      <rect x="50" y="100" width="80" height="80" rx="15" />
      <rect x="160" y="100" width="80" height="80" rx="15" />
      <rect x="270" y="100" width="80" height="80" rx="15" />
      <rect x="380" y="100" width="80" height="80" rx="15" />
      <rect x="490" y="100" width="80" height="80" rx="15" />
      <rect x="600" y="100" width="80" height="80" rx="15" />
      <rect x="710" y="100" width="80" height="80" rx="15" />
      <rect x="820" y="100" width="80" height="80" rx="15" />
      <rect x="50" y="220" width="80" height="80" rx="15" />
      <rect x="160" y="220" width="80" height="80" rx="15" />
      <rect x="270" y="220" width="80" height="80" rx="15" />
      <rect x="380" y="220" width="80" height="80" rx="15" />
      <rect x="490" y="220" width="80" height="80" rx="15" />
      <rect x="600" y="220" width="80" height="80" rx="15" />
      <rect x="710" y="220" width="80" height="80" rx="15" />
    </g>
  </g>
</svg>
`,
  3: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="monitor-bg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#1e1e1e" />
      <stop offset="100%" stop-color="#0a0a0a" />
    </radialGradient>
    <linearGradient id="screen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a1a2e" />
      <stop offset="50%" stop-color="#16213e" />
      <stop offset="100%" stop-color="#0f3460" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#monitor-bg)" />
  <g transform="translate(200, 150)" filter="drop-shadow(0 50px 100px rgba(0,0,0,0.5))">
    <rect x="0" y="0" width="800" height="600" rx="25" fill="#111" />
    <rect x="30" y="30" width="740" height="520" rx="15" fill="url(#screen-grad)" />
    <rect x="350" y="620" width="100" height="120" rx="15" fill="#222" />
    <rect x="250" y="750" width="300" height="40" rx="20" fill="#333" />
  </g>
</svg>
`,
  4: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="chair-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f0f0f0" />
      <stop offset="100%" stop-color="#d0d0d0" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#chair-bg)" />
  <g transform="translate(250, 150)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.2))">
    <rect x="50" y="0" width="400" height="500" rx="40" fill="#555" />
    <rect x="0" y="450" width="500" height="150" rx="60" fill="#777" />
    <rect x="30" y="620" width="120" height="380" rx="30" fill="#444" />
    <rect x="350" y="620" width="120" height="380" rx="30" fill="#444" />
    <rect x="0" y="980" width="200" height="50" rx="25" fill="#333" />
    <rect x="300" y="980" width="200" height="50" rx="25" fill="#333" />
  </g>
</svg>
`,
  5: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="coat-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f8f9fa" />
      <stop offset="100%" stop-color="#e9ecef" />
    </linearGradient>
    <linearGradient id="coat-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#dc2626" />
      <stop offset="100%" stop-color="#991b1b" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#coat-bg)" />
  <g transform="translate(300, 100)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.15))">
    <path d="M0,100 Q-70,400 0,900 L600,900 Q670,400 600,100 L450,100 Q300,280 150,100 Z" fill="url(#coat-grad)" />
    <circle cx="300" cy="0" r="100" fill="#f8f9fa" stroke="url(#coat-grad)" stroke-width="20" />
  </g>
</svg>
`,
  6: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bag-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f5f0e1" />
      <stop offset="100%" stop-color="#e6d9c2" />
    </linearGradient>
    <linearGradient id="bag-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d4af37" />
      <stop offset="100%" stop-color="#b8941f" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#bag-bg)" />
  <g transform="translate(150, 200)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.2))">
    <rect x="0" y="100" width="900" height="600" rx="70" fill="url(#bag-grad)" />
    <rect x="50" y="150" width="800" height="500" rx="50" fill="#f5deb3" />
    <g transform="translate(100, 200)">
      <path d="M0,0 Q400,100 0,200 Q400,300 0,400" stroke="url(#bag-grad)" stroke-width="40" fill="none" />
      <path d="M800,0 Q400,100 800,200 Q400,300 800,400" stroke="url(#bag-grad)" stroke-width="40" fill="none" />
    </g>
    <rect x="350" y="0" width="200" height="130" rx="50" fill="#c19f37" />
  </g>
</svg>
`,
  7: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cooler-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0f0f0f" />
      <stop offset="100%" stop-color="#000" />
    </linearGradient>
    <radialGradient id="fan-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00ff88" />
      <stop offset="100%" stop-color="#00cc6a" />
    </radialGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#cooler-bg)" />
  <g transform="translate(100, 200)" filter="drop-shadow(0 50px 100px rgba(0,0,0,0.4))">
    <rect x="0" y="0" width="1000" height="550" rx="30" fill="#111" />
    <circle cx="250" cy="275" r="180" fill="#222" />
    <circle cx="250" cy="275" r="160" fill="#0a0a0a" />
    <circle cx="250" cy="275" r="150" stroke="url(#fan-grad)" stroke-width="8" fill="none" />
    <circle cx="750" cy="275" r="180" fill="#222" />
    <circle cx="750" cy="275" r="160" fill="#0a0a0a" />
    <circle cx="750" cy="275" r="150" stroke="url(#fan-grad)" stroke-width="8" fill="none" />
    <rect x="420" y="220" width="160" height="110" rx="30" fill="#333" />
  </g>
</svg>
`,
  8: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bookshelf-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#faf0e6" />
      <stop offset="100%" stop-color="#f0e6d3" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#bookshelf-bg)" />
  <g transform="translate(250, 100)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.2))">
    <rect x="0" y="0" width="700" height="100" rx="10" fill="#8b4513" />
    <rect x="0" y="200" width="700" height="100" rx="10" fill="#8b4513" />
    <rect x="0" y="400" width="700" height="100" rx="10" fill="#8b4513" />
    <rect x="0" y="600" width="700" height="100" rx="10" fill="#8b4513" />
    <rect x="-30" y="0" width="60" height="700" rx="15" fill="#a0522d" />
    <rect x="670" y="0" width="60" height="700" rx="15" fill="#a0522d" />
  </g>
</svg>
`,
  9: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="dogfood-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fdfcfb" />
      <stop offset="100%" stop-color="#f5f1ed" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#dogfood-bg)" />
  <g transform="translate(250, 100)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.2))">
    <rect x="0" y="0" width="700" height="1000" rx="50" fill="#4a4a4a" />
    <rect x="30" y="30" width="640" height="940" rx="35" fill="#ffd700" />
    <circle cx="350" cy="300" r="120" fill="#ff9f1c" />
    <circle cx="290" cy="270" r="18" fill="#000" />
    <circle cx="410" cy="270" r="18" fill="#000" />
    <ellipse cx="350" cy="330" rx="30" ry="20" fill="#000" />
  </g>
</svg>
`,
  10: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="camera-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1a1a1a" />
      <stop offset="100%" stop-color="#0a0a0a" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#camera-bg)" />
  <g transform="translate(180, 180)" filter="drop-shadow(0 50px 100px rgba(0,0,0,0.4))">
    <rect x="0" y="0" width="840" height="700" rx="40" fill="#111" />
    <circle cx="540" cy="350" r="250" fill="#222" />
    <circle cx="540" cy="350" r="230" stroke="#333" stroke-width="10" fill="#111" />
    <circle cx="540" cy="350" r="150" fill="#0a0a0a" />
    <circle cx="540" cy="350" r="70" fill="#000" />
    <rect x="40" y="40" width="160" height="120" rx="20" fill="#333" />
  </g>
</svg>
`,
  11: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="laptop-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0f0f0f" />
      <stop offset="100%" stop-color="#000" />
    </linearGradient>
    <linearGradient id="screen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a192f" />
      <stop offset="50%" stop-color="#112240" />
      <stop offset="100%" stop-color="#0f3460" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#laptop-bg)" />
  <g transform="translate(150, 150)" filter="drop-shadow(0 50px 100px rgba(0,0,0,0.4))">
    <rect x="0" y="0" width="900" height="550" rx="25" fill="#111" />
    <rect x="30" y="30" width="840" height="490" rx="15" fill="url(#screen-grad)" />
    <rect x="0" y="560" width="900" height="80" rx="20" fill="#222" />
    <rect x="30" y="650" width="840" height="40" rx="15" fill="#333" />
  </g>
</svg>
`,
  12: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skincare-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef9f5" />
      <stop offset="100%" stop-color="#f8ede3" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#skincare-bg)" />
  <g transform="translate(200, 100)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.15))">
    <rect x="0" y="100" width="220" height="900" rx="40" fill="#4a90e2" />
    <rect x="280" y="50" width="280" height="950" rx="45" fill="#5dade2" />
    <rect x="600" y="120" width="200" height="880" rx="35" fill="#3498db" />
  </g>
</svg>
`,
  13: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="toycar-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f0f0f0" />
      <stop offset="100%" stop-color="#e0e0e0" />
    </linearGradient>
    <linearGradient id="car-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e63946" />
      <stop offset="100%" stop-color="#c1121f" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#toycar-bg)" />
  <g transform="translate(100, 250) scale(0.9)" filter="drop-shadow(0 50px 100px rgba(0,0,0,0.3))">
    <rect x="0" y="150" width="1000" height="400" rx="80" fill="url(#car-grad)" />
    <rect x="100" y="0" width="800" height="200" rx="60" fill="url(#car-grad)" />
    <circle cx="200" cy="600" r="120" fill="#222" />
    <circle cx="800" cy="600" r="120" fill="#222" />
  </g>
</svg>
`,
  14: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shoes-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fafafa" />
      <stop offset="100%" stop-color="#f0f0f0" />
    </linearGradient>
    <radialGradient id="shoe-grad" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffeb3b" />
      <stop offset="100%" stop-color="#fdd835" />
    </radialGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#shoes-bg)" />
  <g transform="translate(150, 300) rotate(-12)" filter="drop-shadow(0 50px 100px rgba(0,0,0,0.2))">
    <ellipse cx="450" cy="300" rx="450" ry="200" fill="url(#shoe-grad)" />
    <rect x="0" y="450" width="900" height="100" rx="50" fill="#212121" />
  </g>
</svg>
`,
  15: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="gamepad2-bg" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#2a2a2a" />
      <stop offset="100%" stop-color="#0f0f0f" />
    </radialGradient>
    <linearGradient id="gamepad2-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e63946" />
      <stop offset="100%" stop-color="#c1121f" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#gamepad2-bg)" />
  <g transform="translate(150, 250)" filter="drop-shadow(0 30px 60px rgba(0,0,0,0.4))">
    <rect x="0" y="100" width="900" height="400" rx="180" fill="url(#gamepad2-grad)" />
    <rect x="-50" y="130" width="180" height="340" rx="80" fill="url(#gamepad2-grad)" />
    <rect x="770" y="130" width="180" height="340" rx="80" fill="url(#gamepad2-grad)" />
    <circle cx="250" cy="300" r="50" fill="#000" />
    <circle cx="650" cy="250" r="35" fill="#ffbe0b" />
    <circle cx="720" cy="320" r="35" fill="#3a86ff" />
    <circle cx="650" cy="390" r="35" fill="#06d6a0" />
    <circle cx="580" cy="320" r="35" fill="#ef476f" />
  </g>
</svg>
`,
  16: `
<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="jacket-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f8f9fa" />
      <stop offset="100%" stop-color="#e9ecef" />
    </linearGradient>
    <linearGradient id="jacket-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2e7d32" />
      <stop offset="100%" stop-color="#1b5e20" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1200" fill="url(#jacket-bg)" />
  <g transform="translate(300, 100)" filter="drop-shadow(0 40px 80px rgba(0,0,0,0.15))">
    <path d="M0,100 Q-70,400 0,900 L600,900 Q670,400 600,100 L450,100 Q300,280 150,100 Z" fill="url(#jacket-grad)" />
    <circle cx="300" cy="0" r="100" fill="#f8f9fa" stroke="url(#jacket-grad)" stroke-width="20" />
  </g>
</svg>
`
};

const generateImages = async (productId, svgContent) => {
  const webpPath = path.join(imagesDir, `product-${productId}.webp`);
  const jpgPath = path.join(imagesDir, `product-${productId}.jpg`);
  
  try {
    await sharp(Buffer.from(svgContent))
      .resize(1200, 1200, { fit: 'contain', background: '#ffffff' })
      .webp({ quality: 95 })
      .toFile(webpPath);
    
    await sharp(Buffer.from(svgContent))
      .resize(1200, 1200, { fit: 'contain', background: '#ffffff' })
      .jpeg({ quality: 95 })
      .toFile(jpgPath);
    
    console.log(`✅ Generated awesome images for product ${productId}`);
  } catch (err) {
    console.error(`❌ Error generating images for product ${productId}:`, err);
  }
};

const generateAll = async () => {
  const productIds = Object.keys(productSvgs).map(Number);
  await Promise.all(productIds.map(id => generateImages(id, productSvgs[id])));
  console.log('\n🎉 All awesome product images generated successfully!');
};

generateAll();
