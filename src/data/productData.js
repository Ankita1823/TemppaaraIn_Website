const getProductImage = (id) => ({
  webp: `/assets/images/product-${id}.webp`,
  jpg: `/assets/images/product-${id}.jpg`
});

export const productData = {
  flashSales: [
    {
      id: 1,
      name: "HAVIT HV-G92 Gamepad",
      price: 120,
      oldPrice: 160,
      discount: 40,
      rating: 4,
      reviews: 88,
      category: "Electronics",
      description: "High-performance wireless gamepad with ergonomic design and responsive buttons",
      image: getProductImage(1).jpg,
      imageWebp: getProductImage(1).webp,
      alt: "HAVIT HV-G92 wireless gamepad with red accents, ergonomic design for gaming"
    },
    {
      id: 2,
      name: "AK-900 Wired Keyboard",
      price: 960,
      oldPrice: 1160,
      discount: 35,
      rating: 3,
      reviews: 75,
      category: "Electronics",
      description: "Mechanical keyboard with RGB backlighting and hot-swappable switches",
      image: getProductImage(2).jpg,
      imageWebp: getProductImage(2).webp,
      alt: "AK-900 mechanical gaming keyboard with RGB backlighting and black keycaps"
    },
    {
      id: 3,
      name: "IPS LCD Gaming Monitor",
      price: 370,
      oldPrice: 400,
      discount: 30,
      rating: 4,
      reviews: 99,
      category: "Electronics",
      description: "27-inch 144Hz IPS gaming monitor with HDR support",
      image: getProductImage(3).jpg,
      imageWebp: getProductImage(3).webp,
      alt: "27-inch IPS LCD gaming monitor with 144Hz refresh rate and modern stand"
    },
    {
      id: 4,
      name: "S-Series Comfort Chair",
      price: 375,
      oldPrice: 400,
      discount: 25,
      rating: 4,
      reviews: 99,
      category: "Home & Lifestyle",
      description: "Ergonomic office chair with lumbar support and breathable mesh",
      image: getProductImage(4).jpg,
      imageWebp: getProductImage(4).webp,
      alt: "S-Series ergonomic comfort office chair with gray mesh back and lumbar support"
    },
    {
      id: 5,
      name: "The north coat",
      price: 260,
      oldPrice: 360,
      discount: 25,
      rating: 5,
      reviews: 65,
      category: "Women's Fashion",
      description: "Premium winter coat with water-resistant fabric and warm insulation",
      image: getProductImage(5).jpg,
      imageWebp: getProductImage(5).webp,
      alt: "The north coat - premium red winter jacket with water-resistant fabric"
    },
    {
      id: 6,
      name: "Gucci duffle bag",
      price: 960,
      oldPrice: 1160,
      discount: 17,
      rating: 4,
      reviews: 65,
      category: "Accessories",
      description: "Luxury duffle bag with signature Gucci monogram canvas",
      image: getProductImage(6).jpg,
      imageWebp: getProductImage(6).webp,
      alt: "Gucci monogram duffle bag - luxury travel accessory in classic beige"
    }
  ],
  bestSelling: [
    {
      id: 6,
      name: "Gucci duffle bag",
      price: 960,
      oldPrice: 1160,
      rating: 4,
      reviews: 65,
      category: "Accessories",
      description: "Luxury duffle bag with signature Gucci monogram canvas",
      image: getProductImage(6).jpg,
      imageWebp: getProductImage(6).webp,
      alt: "Gucci monogram duffle bag - luxury travel accessory in classic beige"
    },
    {
      id: 7,
      name: "RGB liquid CPU Cooler",
      price: 160,
      oldPrice: 170,
      rating: 4,
      reviews: 65,
      category: "Electronics",
      description: "AIO liquid cooler with RGB fans and 240mm radiator",
      image: getProductImage(7).jpg,
      imageWebp: getProductImage(7).webp,
      alt: "RGB liquid CPU cooler with 240mm radiator and colorful LED fans"
    },
    {
      id: 8,
      name: "Small BookSelf",
      price: 360,
      rating: 5,
      reviews: 65,
      category: "Home & Lifestyle",
      description: "Compact wooden bookshelf with 3 shelves for small spaces",
      image: getProductImage(8).jpg,
      imageWebp: getProductImage(8).webp,
      alt: "Small wooden bookshelf with 3 shelves, perfect for compact living spaces"
    },
    {
      id: 9,
      name: "Breed Dry Dog Food",
      price: 100,
      rating: 5,
      reviews: 35,
      category: "Groceries & Pets",
      description: "Premium dog food for all breeds with real chicken and vegetables",
      image: getProductImage(9).jpg,
      imageWebp: getProductImage(9).webp,
      alt: "Breed Dry Dog Food - premium nutrition with real chicken and vegetables"
    }
  ],
  exploreProducts: [
    {
      id: 9,
      name: "Breed Dry Dog Food",
      price: 100,
      oldPrice: null,
      isNew: true,
      rating: 5,
      reviews: 35,
      category: "Groceries & Pets",
      description: "Premium dog food for all breeds with real chicken and vegetables",
      image: getProductImage(9).jpg,
      imageWebp: getProductImage(9).webp,
      alt: "Breed Dry Dog Food - premium nutrition with real chicken and vegetables"
    },
    {
      id: 10,
      name: "CANON EOS DSLR Camera",
      price: 360,
      oldPrice: null,
      rating: 4,
      reviews: 95,
      category: "Electronics",
      description: "Professional DSLR camera with 24MP sensor and 4K video recording",
      image: getProductImage(10).jpg,
      imageWebp: getProductImage(10).webp,
      alt: "Canon EOS DSLR camera with 24MP sensor and 4K video capabilities"
    },
    {
      id: 11,
      name: "ASUS FHD Gaming Laptop",
      price: 700,
      oldPrice: null,
      rating: 4,
      reviews: 325,
      category: "Electronics",
      description: "High-performance gaming laptop with RTX 3060 and 144Hz display",
      image: getProductImage(11).jpg,
      imageWebp: getProductImage(11).webp,
      alt: "ASUS FHD gaming laptop with RGB keyboard and 144Hz refresh rate display"
    },
    {
      id: 12,
      name: "Curology Product Set",
      price: 500,
      oldPrice: null,
      rating: 5,
      reviews: 145,
      category: "Health & Beauty",
      description: "Complete skincare set with personalized formulas for your skin type",
      image: getProductImage(12).jpg,
      imageWebp: getProductImage(12).webp,
      alt: "Curology skincare product set - personalized formulas for healthy skin"
    },
    {
      id: 13,
      name: "Kids Electric Car",
      price: 320,
      oldPrice: null,
      isNew: true,
      rating: 5,
      reviews: 42,
      category: "Toys",
      description: "Ride-on electric car for kids with remote control",
      image: getProductImage(13).jpg,
      imageWebp: getProductImage(13).webp,
      alt: "Kids electric ride-on car with red paint and remote control"
    },
    {
      id: 14,
      name: "Soccer Shoes",
      price: 130,
      oldPrice: null,
      rating: 4,
      reviews: 68,
      category: "Sports",
      description: "Professional soccer cleats for enhanced performance",
      image: getProductImage(14).jpg,
      imageWebp: getProductImage(14).webp,
      alt: "Yellow and black soccer shoes with cleats for grass fields"
    },
    {
      id: 15,
      name: "Gamepad Controller",
      price: 100,
      oldPrice: null,
      isNew: true,
      rating: 5,
      reviews: 52,
      category: "Electronics",
      description: "Wireless controller with ergonomic design",
      image: getProductImage(15).jpg,
      imageWebp: getProductImage(15).webp,
      alt: "Red and black gamepad controller for gaming console"
    },
    {
      id: 16,
      name: "Mens Casual Jacket",
      price: 70,
      oldPrice: null,
      rating: 4,
      reviews: 94,
      category: "Men's Fashion",
      description: "Lightweight casual jacket for everyday wear",
      image: getProductImage(16).jpg,
      imageWebp: getProductImage(16).webp,
      alt: "Green bomber jacket with zipper closure"
    }
  ]
};

export default productData;
