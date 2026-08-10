import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_CATEGORIES, INITIAL_COUPONS, INITIAL_DELIVERY_SETTINGS, INITIAL_PRODUCTS, INITIAL_WEBSITE_SETTINGS } from './src/data/initialData.ts';
import { Category, Coupon, DeliverySettings, Order, Product, User, WebsiteSettings } from './src/types.ts';

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db.json');

// Interface for DB Structure
interface Database {
  users: User[];
  products: Product[];
  categories: Category[];
  orders: Order[];
  coupons: Coupon[];
  deliverySettings: DeliverySettings;
  websiteSettings: WebsiteSettings;
}

// Initial DB State
function getInitialDb(): Database {
  return {
    users: [
      {
        id: 'user-admin',
        fullName: 'Rahul Admin',
        email: 'admin@amarbazar.com.bd',
        phone: '01700-000000',
        role: 'admin',
        createdAt: new Date().toISOString()
      },
      {
        id: 'user-customer-1',
        fullName: 'Anisur Rahman',
        email: 'anis@example.com',
        phone: '01711-223344',
        role: 'customer',
        address: 'House 45, Road 12, Block C, Niketan',
        city: 'Dhaka',
        district: 'Dhaka',
        postalCode: '1212',
        createdAt: new Date().toISOString()
      }
    ],
    products: INITIAL_PRODUCTS,
    categories: INITIAL_CATEGORIES,
    orders: [
      {
        id: 'AB-89201',
        userId: 'user-customer-1',
        shippingAddress: {
          fullName: 'Anisur Rahman',
          phone: '01711-223344',
          email: 'anis@example.com',
          address: 'House 45, Road 12, Block C, Niketan',
          city: 'Dhaka',
          district: 'Dhaka',
          postalCode: '1212',
          deliveryZone: 'inside_dhaka'
        },
        items: [
          {
            productId: 'prod-102',
            title: 'Premium Men\'s Cotton Kabli Panjabi Set - Royal Navy Blue',
            price: 2850,
            image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
            quantity: 1
          }
        ],
        subtotal: 2850,
        discount: 300,
        couponCode: 'EID2026',
        deliveryCharge: 60,
        totalAmount: 2610,
        paymentMethod: 'bkash',
        paymentStatus: 'paid',
        trxId: 'BK9X77A291',
        orderStatus: 'Processing',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 1).toISOString()
      },
      {
        id: 'AB-89202',
        userId: 'user-customer-1',
        shippingAddress: {
          fullName: 'Anisur Rahman',
          phone: '01711-223344',
          email: 'anis@example.com',
          address: 'Zilla School Road, Sadar',
          city: 'Mymensingh',
          district: 'Mymensingh',
          postalCode: '2200',
          deliveryZone: 'outside_dhaka'
        },
        items: [
          {
            productId: 'prod-105',
            title: 'Anker Soundcore P20i True Wireless Earbuds',
            price: 1850,
            image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
            quantity: 2
          }
        ],
        subtotal: 3700,
        discount: 0,
        deliveryCharge: 120,
        totalAmount: 3820,
        paymentMethod: 'cod',
        paymentStatus: 'unpaid',
        orderStatus: 'Pending',
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 1).toISOString()
      }
    ],
    coupons: INITIAL_COUPONS,
    deliverySettings: INITIAL_DELIVERY_SETTINGS,
    websiteSettings: INITIAL_WEBSITE_SETTINGS
  };
}

// Load DB from file or initialize
function loadDb(): Database {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to read db.json, using initial state:', err);
  }
  const db = getInitialDb();
  saveDb(db);
  return db;
}

// Save DB to file
function saveDb(db: Database) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save db.json:', err);
  }
}

let db = loadDb();

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '10mb' }));

  // Request logger
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path}`);
    }
    next();
  });

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // 1. PRODUCTS API
  app.get('/api/products', (req, res) => {
    let result = [...db.products];

    const { category, search, minPrice, maxPrice, brand, rating, isFeatured, isFlashSale, sort } = req.query;

    if (category) {
      result = result.filter(p => p.category.toLowerCase() === (category as string).toLowerCase());
    }

    if (search) {
      const q = (search as string).toLowerCase().trim();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (minPrice) {
      result = result.filter(p => (p.discountPrice || p.price) >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => (p.discountPrice || p.price) <= Number(maxPrice));
    }

    if (brand) {
      result = result.filter(p => p.brand.toLowerCase() === (brand as string).toLowerCase());
    }

    if (rating) {
      result = result.filter(p => p.rating >= Number(rating));
    }

    if (isFeatured === 'true') {
      result = result.filter(p => p.isFeatured);
    }

    if (isFlashSale === 'true') {
      result = result.filter(p => p.isFlashSale);
    }

    // Sorting
    if (sort === 'price_low') {
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sort === 'price_high') {
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sort === 'best_rated') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'popular') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    } else {
      // Default: Newest
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    res.json(result);
  });

  app.get('/api/products/:id', (req, res) => {
    const product = db.products.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  // Admin: Add Product
  app.post('/api/products', (req, res) => {
    const newProduct: Product = {
      ...req.body,
      id: `prod-${Date.now()}`,
      rating: req.body.rating || 5.0,
      reviewCount: req.body.reviewCount || 0,
      createdAt: new Date().toISOString()
    };
    db.products.unshift(newProduct);
    saveDb(db);
    res.status(201).json(newProduct);
  });

  // Admin: Edit Product
  app.put('/api/products/:id', (req, res) => {
    const idx = db.products.findIndex(p => p.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    db.products[idx] = {
      ...db.products[idx],
      ...req.body,
      id: req.params.id
    };
    saveDb(db);
    res.json(db.products[idx]);
  });

  // Admin: Delete Product
  app.delete('/api/products/:id', (req, res) => {
    db.products = db.products.filter(p => p.id !== req.params.id);
    saveDb(db);
    res.json({ message: 'Product deleted successfully' });
  });

  // Product Review
  app.post('/api/products/:id/reviews', (req, res) => {
    const product = db.products.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const { userName, rating, comment } = req.body;
    const newReview = {
      id: `rev-${Date.now()}`,
      userName: userName || 'Customer',
      rating: Number(rating) || 5,
      comment: comment || '',
      createdAt: new Date().toISOString()
    };
    
    if (!product.reviews) product.reviews = [];
    product.reviews.unshift(newReview);

    // Recalculate average rating
    const totalRating = product.reviews.reduce((acc, r) => acc + r.rating, 0);
    product.rating = Number((totalRating / product.reviews.length).toFixed(1));
    product.reviewCount = product.reviews.length;

    saveDb(db);
    res.status(201).json(product);
  });

  // 2. CATEGORIES API
  app.get('/api/categories', (req, res) => {
    const categories = db.categories.map(cat => ({
      ...cat,
      productCount: db.products.filter(p => p.category.toLowerCase() === cat.name.toLowerCase()).length
    }));
    res.json(categories);
  });

  app.post('/api/categories', (req, res) => {
    const newCat: Category = {
      ...req.body,
      id: `cat-${Date.now()}`,
      slug: req.body.slug || req.body.name.toLowerCase().replace(/\s+/g, '-')
    };
    db.categories.push(newCat);
    saveDb(db);
    res.status(201).json(newCat);
  });

  app.put('/api/categories/:id', (req, res) => {
    const idx = db.categories.findIndex(c => c.id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Category not found' });
    db.categories[idx] = { ...db.categories[idx], ...req.body };
    saveDb(db);
    res.json(db.categories[idx]);
  });

  app.delete('/api/categories/:id', (req, res) => {
    db.categories = db.categories.filter(c => c.id !== req.params.id);
    saveDb(db);
    res.json({ message: 'Category deleted' });
  });

  // 3. AUTH API
  app.post('/api/auth/login', (req, res) => {
    const { usernameOrEmail, password } = req.body;

    // Check for Admin credentials (RAHULADMIN / 123456)
    if ((usernameOrEmail === 'RAHULADMIN' || usernameOrEmail === 'admin@amarbazar.com.bd') && password === '123456') {
      let admin = db.users.find(u => u.role === 'admin');
      if (!admin) {
        admin = {
          id: 'user-admin',
          fullName: 'Rahul Admin',
          email: 'admin@amarbazar.com.bd',
          phone: '01700-000000',
          role: 'admin',
          createdAt: new Date().toISOString()
        };
        db.users.push(admin);
        saveDb(db);
      }
      return res.json({
        user: admin,
        token: `mock-admin-token-${Date.now()}`
      });
    }

    // Customer Login check
    const user = db.users.find(u => u.email.toLowerCase() === usernameOrEmail.toLowerCase() || u.phone === usernameOrEmail);
    if (user && password) {
      return res.json({
        user,
        token: `mock-user-token-${user.id}`
      });
    }

    return res.status(401).json({ message: 'Invalid credentials. For Admin, use RAHULADMIN / 123456' });
  });

  app.post('/api/auth/register', (req, res) => {
    const { fullName, email, phone, password, address, city, district, postalCode } = req.body;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ message: 'Full name, email and phone number are required' });
    }

    if (db.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ message: 'An account with this email already exists' });
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      fullName,
      email,
      phone,
      role: 'customer',
      address,
      city,
      district,
      postalCode,
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    saveDb(db);

    res.status(201).json({
      user: newUser,
      token: `mock-user-token-${newUser.id}`
    });
  });

  app.put('/api/auth/profile/:id', (req, res) => {
    const idx = db.users.findIndex(u => u.id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'User not found' });

    db.users[idx] = {
      ...db.users[idx],
      ...req.body
    };
    saveDb(db);
    res.json(db.users[idx]);
  });

  // 4. ORDERS API
  app.get('/api/orders', (req, res) => {
    const { userId } = req.query;
    let orders = [...db.orders];
    if (userId) {
      orders = orders.filter(o => o.userId === userId);
    }
    // Sort latest first
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    res.json(orders);
  });

  app.get('/api/orders/:id', (req, res) => {
    const order = db.orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  });

  app.post('/api/orders', (req, res) => {
    const { userId, shippingAddress, items, couponCode, paymentMethod, trxId, notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order items cannot be empty' });
    }

    // Calculate Subtotal
    let subtotal = 0;
    const validatedItems = items.map((item: any) => {
      const prod = db.products.find(p => p.id === item.productId);
      const itemPrice = prod ? (prod.discountPrice || prod.price) : item.price;
      subtotal += itemPrice * item.quantity;
      return {
        productId: item.productId,
        title: prod ? prod.title : item.title,
        price: itemPrice,
        image: prod ? prod.images[0] : item.image,
        quantity: item.quantity
      };
    });

    // Calculate Delivery Charge
    const isInsideDhaka = shippingAddress.deliveryZone === 'inside_dhaka';
    let deliveryCharge = isInsideDhaka ? db.deliverySettings.insideDhakaCharge : db.deliverySettings.outsideDhakaCharge;
    
    if (subtotal >= db.deliverySettings.freeShippingThreshold) {
      deliveryCharge = 0;
    }

    // Calculate Discount if Coupon
    let discount = 0;
    if (couponCode) {
      const coupon = db.coupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase() && c.isActive);
      if (coupon && subtotal >= coupon.minOrderAmount) {
        if (coupon.type === 'percentage') {
          discount = Math.round((subtotal * coupon.value) / 100);
        } else {
          discount = coupon.value;
        }
        coupon.usedCount += 1;
      }
    }

    const totalAmount = Math.max(0, subtotal - discount + deliveryCharge);

    const newOrder: Order = {
      id: `AB-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: userId || 'guest',
      shippingAddress,
      items: validatedItems,
      subtotal,
      discount,
      couponCode,
      deliveryCharge,
      totalAmount,
      paymentMethod,
      paymentStatus: (paymentMethod === 'cod') ? 'unpaid' : 'paid',
      trxId: trxId || (paymentMethod !== 'cod' ? `TRX-${Date.now().toString().slice(-8)}` : undefined),
      orderStatus: 'Pending',
      notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.orders.unshift(newOrder);

    // Decrease Stock
    validatedItems.forEach((item: any) => {
      const prod = db.products.find(p => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    saveDb(db);
    res.status(201).json(newOrder);
  });

  // Admin: Update Order Status
  app.patch('/api/orders/:id/status', (req, res) => {
    const { orderStatus, paymentStatus } = req.body;
    const order = db.orders.find(o => o.id === req.params.id);

    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    order.updatedAt = new Date().toISOString();

    saveDb(db);
    res.json(order);
  });

  // 5. COUPONS API
  app.get('/api/coupons', (req, res) => {
    res.json(db.coupons);
  });

  app.post('/api/coupons', (req, res) => {
    const newCoupon: Coupon = {
      ...req.body,
      id: `cpn-${Date.now()}`,
      code: req.body.code.toUpperCase(),
      usedCount: 0,
      isActive: true
    };
    db.coupons.unshift(newCoupon);
    saveDb(db);
    res.status(201).json(newCoupon);
  });

  app.delete('/api/coupons/:id', (req, res) => {
    db.coupons = db.coupons.filter(c => c.id !== req.params.id);
    saveDb(db);
    res.json({ message: 'Coupon deleted' });
  });

  app.post('/api/coupons/apply', (req, res) => {
    const { code, cartSubtotal } = req.body;
    if (!code) return res.status(400).json({ message: 'Coupon code is required' });

    const coupon = db.coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.isActive);

    if (!coupon) {
      return res.status(404).json({ message: 'Invalid coupon code' });
    }

    if (cartSubtotal < coupon.minOrderAmount) {
      return res.status(400).json({ 
        message: `Minimum order amount for this coupon is ৳${coupon.minOrderAmount.toLocaleString()}` 
      });
    }

    let discount = 0;
    if (coupon.type === 'percentage') {
      discount = Math.round((cartSubtotal * coupon.value) / 100);
    } else {
      discount = coupon.value;
    }

    res.json({
      valid: true,
      coupon,
      discount,
      message: `Coupon applied successfully! You saved ৳${discount.toLocaleString()}`
    });
  });

  // 6. SETTINGS API
  app.get('/api/settings/delivery', (req, res) => {
    res.json(db.deliverySettings);
  });

  app.put('/api/settings/delivery', (req, res) => {
    db.deliverySettings = {
      ...db.deliverySettings,
      ...req.body
    };
    saveDb(db);
    res.json(db.deliverySettings);
  });

  app.get('/api/settings/website', (req, res) => {
    res.json(db.websiteSettings);
  });

  app.put('/api/settings/website', (req, res) => {
    db.websiteSettings = {
      ...db.websiteSettings,
      ...req.body
    };
    saveDb(db);
    res.json(db.websiteSettings);
  });

  // 7. ADMIN DASHBOARD STATS
  app.get('/api/admin/dashboard', (req, res) => {
    const totalSales = db.orders
      .filter(o => o.orderStatus !== 'Cancelled' && o.orderStatus !== 'Returned')
      .reduce((acc, o) => acc + o.totalAmount, 0);

    const pendingOrdersCount = db.orders.filter(o => o.orderStatus === 'Pending').length;

    res.json({
      totalSales,
      totalOrders: db.orders.length,
      totalProducts: db.products.length,
      totalCustomers: db.users.filter(u => u.role === 'customer').length,
      pendingOrdersCount,
      recentOrders: db.orders.slice(0, 10)
    });
  });

  // 8. CUSTOMERS API
  app.get('/api/admin/customers', (req, res) => {
    const customers = db.users.filter(u => u.role === 'customer').map(cust => {
      const custOrders = db.orders.filter(o => o.userId === cust.id);
      const totalSpent = custOrders.reduce((acc, o) => acc + o.totalAmount, 0);
      return {
        ...cust,
        totalOrders: custOrders.length,
        totalSpent
      };
    });
    res.json(customers);
  });

  // Vite Middleware for Development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AmarBazar Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
