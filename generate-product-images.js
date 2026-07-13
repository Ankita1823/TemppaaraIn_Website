const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const productData = require('./src/data/productData').default;

const imagesDir = path.join(__dirname, 'public', 'assets', 'images');

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const products = [
  ...productData.flashSales,
  ...productData.bestSelling,
  ...productData.exploreProducts
];

// Function to generate both WebP and JPEG
const generateImages = async (product) => {
  const baseName = `product-${product.id}`;
  const webpPath = path.join(imagesDir, `${baseName}.webp`);
  const jpegPath = path.join(imagesDir, `${baseName}.jpg`);
  
  // If images already exist, skip
  if (fs.existsSync(webpPath) && fs.existsSync(jpegPath)) {
    console.log(`Skipping ${product.name} (images already exist)`);
    return;
  }
  
  try {
    // If product has SVG image data, use that
    if (product.image && product.image.startsWith('data:image/svg+xml')) {
      const svgData = decodeURIComponent(product.image.split(',')[1]);
      const svgBuffer = Buffer.from(svgData);
      
      await sharp(svgBuffer)
        .resize(1200, 1200, { fit: 'contain', background: '#F5F5F5' })
        .webp({ quality: 85 })
        .toFile(webpPath);
        
      await sharp(svgBuffer)
        .resize(1200, 1200, { fit: 'contain', background: '#F5F5F5' })
        .jpeg({ quality: 85 })
        .toFile(jpegPath);
    } else {
      // Fallback to a placeholder
      const placeholderSvg = Buffer.from(`
        <svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="#F5F5F5"/>
          <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="40" fill="#999">${product.name}</text>
          <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="#aaa">Product ID: ${product.id}</text>
        </svg>
      `);
      
      await sharp(placeholderSvg)
        .resize(1200, 1200)
        .webp({ quality: 85 })
        .toFile(webpPath);
        
      await sharp(placeholderSvg)
        .resize(1200, 1200)
        .jpeg({ quality: 85 })
        .toFile(jpegPath);
    }
    
    console.log(`Generated images for ${product.name} (ID: ${product.id})`);
  } catch (err) {
    console.error(`Error generating images for ${product.name}:`, err);
  }
};

// Process all products
Promise.all(products.map(generateImages)).then(() => {
  console.log('\n✅ All product images generated successfully!');
}).catch((err) => {
  console.error('\n❌ Error generating product images:', err);
});
