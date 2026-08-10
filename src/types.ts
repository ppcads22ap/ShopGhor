export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'rocket' | 'card';
export type PaymentStatus = 'unpaid' | 'paid' | 'verifying';

export interface ProductSpecification {
  key: string;
  value: string;
}

export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number; // In BDT (৳)
  discountPrice?: number; // In BDT (৳)
  stock: number;
  category: string;
  brand: string;
  sku: string;
  rating: number;
  reviewCount: number;
  images: string[];
  specifications: ProductSpecification[];
  reviews?: ProductReview[];
  isFeatured?: boolean;
  isFlashSale?: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  image: string;
  description?: string;
  productCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number; // percentage (e.g., 10) or fixed amount in BDT (e.g., 200)
  minOrderAmount: number;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}

export interface DeliverySettings {
  insideDhakaCharge: number;
  outsideDhakaCharge: number;
  freeShippingThreshold: number; // Order amount above which shipping is free
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  district: string;
  postalCode: string;
  deliveryZone: 'inside_dhaka' | 'outside_dhaka';
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId?: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  trxId?: string; // Transaction ID for mobile banking or card
  orderStatus: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  address?: string;
  city?: string;
  district?: string;
  postalCode?: string;
  createdAt: string;
}

export interface CustomerWithStats extends User {
  totalOrders: number;
  totalSpent: number;
}

export interface WebsiteSettings {
  siteName: string;
  tagline: string;
  hotline: string;
  email: string;
  address: string;
  noticeBanner: string;
  bkashMerchantNumber: string;
  nagadMerchantNumber: string;
  rocketMerchantNumber: string;
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  pendingOrdersCount: number;
  recentOrders: Order[];
}
