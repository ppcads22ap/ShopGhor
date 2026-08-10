import { Category, Coupon, DeliverySettings, Product, WebsiteSettings } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Mobiles & Gadgets',
    slug: 'mobiles-gadgets',
    iconName: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    description: 'Smartphones, Smartwatches, Earbuds and accessories'
  },
  {
    id: 'cat-2',
    name: 'Fashion & Clothing',
    slug: 'fashion-clothing',
    iconName: 'Shirt',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80',
    description: 'Traditional Panjabi, Saree, Western wear, Shoes & Bags'
  },
  {
    id: 'cat-3',
    name: 'Electronics & Laptops',
    slug: 'electronics-laptops',
    iconName: 'Laptop',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80',
    description: 'Laptops, Monitors, Cameras, PC components'
  },
  {
    id: 'cat-4',
    name: 'Home & Kitchen Appliances',
    slug: 'home-kitchen',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Blenders, Air Fryers, Refrigerators, Cookware'
  },
  {
    id: 'cat-5',
    name: 'Beauty & Personal Care',
    slug: 'beauty-care',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    description: 'Skincare, Haircare, Perfumes, Makeup essentials'
  },
  {
    id: 'cat-6',
    name: 'Daily Groceries & Snacks',
    slug: 'groceries-snacks',
    iconName: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    description: 'Organic Rice, Oils, Spices, Teas & Snacks'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-101',
    title: 'Realme 12 Pro+ 5G (8GB RAM / 256GB ROM) - Submarine Blue',
    description: 'Experience flagship mobile photography with 64MP Periscope Telephoto lens, Sony IMX890 OIS camera, 120Hz Curved AMOLED display, and 67W SUPERVOOC charging.',
    price: 38999,
    discountPrice: 35999,
    stock: 25,
    category: 'Mobiles & Gadgets',
    brand: 'Realme',
    sku: 'RLM-12P-BLU',
    rating: 4.8,
    reviewCount: 42,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Display', value: '6.7" FHD+ 120Hz Curved AMOLED' },
      { key: 'Processor', value: 'Snapdragon 7s Gen 2 (4nm)' },
      { key: 'RAM / Storage', value: '8GB LPDDR4X / 256GB UFS 3.1' },
      { key: 'Camera', value: '50MP OIS + 64MP Periscope + 8MP Ultra-wide' },
      { key: 'Battery', value: '5000 mAh with 67W Fast Charging' },
      { key: 'Warranty', value: '1 Year Official Brand Warranty' }
    ],
    isFeatured: true,
    isFlashSale: true,
    createdAt: '2026-08-01T10:00:00Z'
  },
  {
    id: 'prod-102',
    title: 'Premium Men\'s Cotton Kabli Panjabi Set - Royal Navy Blue',
    description: 'Crafted from 100% premium combed Egyptian cotton fabric with sleek minimalist chest embroidery and matching pajama. Ideal for Eid festivals, weddings, and special events.',
    price: 3450,
    discountPrice: 2850,
    stock: 40,
    category: 'Fashion & Clothing',
    brand: 'AmarBazar Craft',
    sku: 'PNJ-NAV-02',
    rating: 4.9,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Fabric', value: '100% Combed Cotton' },
      { key: 'Fit', value: 'Regular Comfort Fit' },
      { key: 'Sleeve', value: 'Full Sleeve with Cuffs' },
      { key: 'Includes', value: 'Panjabi + White Pajama' },
      { key: 'Care Instruction', value: 'Hand wash / Mild machine wash' }
    ],
    isFeatured: true,
    isFlashSale: true,
    createdAt: '2026-08-02T12:00:00Z'
  },
  {
    id: 'prod-103',
    title: 'Dhakai Jamdani Silk Handloom Saree - Emerald Green & Gold',
    description: 'Authentic handwoven Dhakai Jamdani saree featuring traditional geometric floral motif work across fine soft silk blend fabric. Comes with matching blouse piece.',
    price: 8500,
    discountPrice: 6990,
    stock: 12,
    category: 'Fashion & Clothing',
    brand: 'Heritage Weaves',
    sku: 'SAR-JAM-EGR',
    rating: 5.0,
    reviewCount: 31,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Material', value: 'Pure Cotton Silk Weave' },
      { key: 'Saree Length', value: '6.3 Meters with Blouse Piece' },
      { key: 'Occasion', value: 'Festive, Wedding, Pohela Boishakh' },
      { key: 'Craftsmanship', value: 'Traditional Handloom Weaving' }
    ],
    isFeatured: true,
    isFlashSale: false,
    createdAt: '2026-08-03T14:00:00Z'
  },
  {
    id: 'prod-104',
    title: 'Asus Vivobook 15 Core i5 13th Gen (16GB RAM / 512GB SSD)',
    description: 'Ultra-thin lightweight productivity laptop with Intel Core i5-1335U Processor, 15.6" Full HD Anti-glare display, Backlit Keyboard, and Fingerprint Sensor.',
    price: 74500,
    discountPrice: 69900,
    stock: 15,
    category: 'Electronics & Laptops',
    brand: 'Asus',
    sku: 'ASU-VB15-I5',
    rating: 4.7,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Processor', value: 'Intel Core i5-1335U (10 Cores, up to 4.6 GHz)' },
      { key: 'RAM', value: '16GB DDR4 3200MHz' },
      { key: 'Storage', value: '512GB M.2 NVMe PCIe 4.0 SSD' },
      { key: 'Display', value: '15.6" FHD (1920x1080) Slim Bezel' },
      { key: 'OS', value: 'Windows 11 Home License' },
      { key: 'Warranty', value: '2 Years International Warranty' }
    ],
    isFeatured: true,
    isFlashSale: true,
    createdAt: '2026-08-04T09:00:00Z'
  },
  {
    id: 'prod-105',
    title: 'Anker Soundcore P20i True Wireless Earbuds - BassUp EQ',
    description: 'Power-packed TWS Bluetooth 5.3 earbuds featuring custom 10mm oversized drivers, 30-Hour total playtime, IPX5 water resistance, and dual microphones with AI noise reduction for clear calls.',
    price: 2400,
    discountPrice: 1850,
    stock: 50,
    category: 'Mobiles & Gadgets',
    brand: 'Anker',
    sku: 'ANK-P20I-BLK',
    rating: 4.6,
    reviewCount: 114,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Connectivity', value: 'Bluetooth 5.3 Low Latency' },
      { key: 'Playtime', value: '10 hrs single charge / 30 hrs with case' },
      { key: 'Charging', value: 'Fast Charge (10 mins = 2 hrs)' },
      { key: 'App Control', value: 'Soundcore App with 22 EQ presets' },
      { key: 'Warranty', value: '18 Months Official Replacement Warranty' }
    ],
    isFeatured: false,
    isFlashSale: true,
    createdAt: '2026-08-05T11:00:00Z'
  },
  {
    id: 'prod-106',
    title: 'Miyako 3-in-1 Heavy Duty Stainless Steel Mixer Grinder 750W',
    description: 'High-speed 750 Watt copper motor blender & grinder with 3 heavy stainless steel jars for dry spice grinding, wet chutney making, and fruit juice blending.',
    price: 4600,
    discountPrice: 3950,
    stock: 30,
    category: 'Home & Kitchen Appliances',
    brand: 'Miyako',
    sku: 'MYK-MIX-750',
    rating: 4.8,
    reviewCount: 65,
    images: [
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Power', value: '750W Pure Copper Motor' },
      { key: 'Jars', value: '1.5L Liquidizing, 1.0L Grinding, 0.4L Chutney' },
      { key: 'Blade Material', value: 'Razor Sharp Food Grade Stainless Steel' },
      { key: 'Safety', value: 'Overload Protector Switch' },
      { key: 'Warranty', value: '1 Year Motor Service Warranty' }
    ],
    isFeatured: true,
    isFlashSale: false,
    createdAt: '2026-08-06T15:00:00Z'
  },
  {
    id: 'prod-107',
    title: 'CeraVe Foaming Facial Cleanser for Normal to Oily Skin (236ml)',
    description: 'Dermatologist recommended daily gel cleanser with 3 essential ceramides, hyaluronic acid, and niacinamide to cleanse oil and restore natural skin barrier without over-drying.',
    price: 2150,
    discountPrice: 1890,
    stock: 35,
    category: 'Beauty & Personal Care',
    brand: 'CeraVe',
    sku: 'CRV-CLM-236',
    rating: 4.9,
    reviewCount: 94,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Volume', value: '236ml / 8 fl oz' },
      { key: 'Skin Type', value: 'Normal to Oily Skin' },
      { key: 'Key Ingredients', value: 'Ceramides 1, 3, 6-II, Niacinamide' },
      { key: 'Country of Origin', value: 'USA / France Import' }
    ],
    isFeatured: false,
    isFlashSale: false,
    createdAt: '2026-08-07T08:00:00Z'
  },
  {
    id: 'prod-108',
    title: 'Kazi & Kazi Organic Green Tea - 100 Tea Bags Pack',
    description: '100% single-estate organic green tea harvested from Panchagarh, Bangladesh. Rich in natural antioxidants to boost metabolism and improve immune vitality.',
    price: 620,
    discountPrice: 540,
    stock: 100,
    category: 'Daily Groceries & Snacks',
    brand: 'Kazi & Kazi Tea',
    sku: 'KK-GRN-100',
    rating: 4.8,
    reviewCount: 150,
    images: [
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: [
      { key: 'Weight', value: '100 Tea Bags (200g)' },
      { key: 'Certification', value: 'USDA Organic / Bangladesh Certified' },
      { key: 'Packaging', value: 'Moisture Sealed Box' }
    ],
    isFeatured: false,
    isFlashSale: true,
    createdAt: '2026-08-08T09:00:00Z'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'cpn-1',
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    minOrderAmount: 1000,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    usedCount: 38,
    isActive: true
  },
  {
    id: 'cpn-2',
    code: 'EID2026',
    type: 'fixed',
    value: 300,
    minOrderAmount: 2000,
    expiryDate: '2026-10-30',
    usageLimit: 200,
    usedCount: 14,
    isActive: true
  },
  {
    id: 'cpn-3',
    code: 'AMAR500',
    type: 'fixed',
    value: 500,
    minOrderAmount: 4000,
    expiryDate: '2026-11-15',
    usageLimit: 100,
    usedCount: 9,
    isActive: true
  }
];

export const INITIAL_DELIVERY_SETTINGS: DeliverySettings = {
  insideDhakaCharge: 60,
  outsideDhakaCharge: 120,
  freeShippingThreshold: 3000
};

export const INITIAL_WEBSITE_SETTINGS: WebsiteSettings = {
  siteName: 'AmarBazar Bangladesh',
  tagline: 'Your Trusted Destination for Quality Shopping in Bangladesh',
  hotline: '+880 1700-123456',
  email: 'support@amarbazar.com.bd',
  address: 'Level 6, Gulshan Avenue, Gulshan-1, Dhaka-1212, Bangladesh',
  noticeBanner: '🎉 Eid & Festival Sale! Get 10% OFF with coupon WELCOME10 | Free Shipping inside Dhaka on orders above ৳3,000!',
  bkashMerchantNumber: '01700-123456 (Merchant Account)',
  nagadMerchantNumber: '01800-654321 (Merchant Account)',
  rocketMerchantNumber: '01900-987654 (Merchant Account)'
};
