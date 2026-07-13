
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgContent = `
<svg width="1200" height="1000" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="speakerBg" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#2a2a2a" />
      <stop offset="100%" stop-color="#0f0f0f" />
    </radialGradient>
    <linearGradient id="metalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d4d4d4" />
      <stop offset="50%" stop-color="#a8a8a8" />
      <stop offset="100%" stop-color="#787878" />
    </linearGradient>
    <radialGradient id="wooferGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#333" />
      <stop offset="70%" stop-color="#111" />
      <stop offset="100%" stop-color="#000" />
    </radialGradient>
  </defs>
  <rect width="1200" height="1000" fill="url(#speakerBg)" />
  <g transform="translate(300, 100)">
    <rect x="0" y="0" width="600" height="800" rx="30" fill="url(#metalGrad)" />
    <circle cx="300" cy="250" r="170" fill="url(#wooferGrad)" />
    <circle cx="300" cy="250" r="140" stroke="#444" stroke-width="10" fill="none" />
    <circle cx="300" cy="250" r="40" fill="#555" />
    <circle cx="300" cy="620" r="130" fill="url(#wooferGrad)" />
    <circle cx="300" cy="620" r="100" stroke="#444" stroke-width="10" fill="none" />
    <circle cx="300" cy="620" r="30" fill="#555" />
    <rect x="250" y="440" width="100" height="30" rx="15" fill="#222" />
  </g>
</svg>`;

const outputDir = path.join(__dirname, 'public', 'assets', 'images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

sharp(Buffer.from(svgContent))
  .resize(1200, 1000, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 1 } })
  .webp({ quality: 95 })
  .toFile(path.join(outputDir, 'hero-speaker.webp'))
  .then(() => console.log('Generated hero-speaker.webp'))
  .then(() => 
    sharp(Buffer.from(svgContent))
      .resize(1200, 1000, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 1 } })
      .jpeg({ quality: 95 })
      .toFile(path.join(outputDir, 'hero-speaker.jpg'))
  )
  .then(() => console.log('Generated hero-speaker.jpg'))
  .catch(err => console.error(err));
