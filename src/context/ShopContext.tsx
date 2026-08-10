import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { CartItem, Category, Coupon, DeliverySettings, Product, User, WebsiteSettings } from '../types';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ShopContextType {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  wishlist: string[];
  currentUser: User | null;
  appliedCoupon: { code: string; discount: number; coupon: Coupon } | null;
  deliverySettings: DeliverySettings;
  websiteSettings: WebsiteSettings;
  searchQuery: string;
  currentRoute: string;
  selectedProductId: string | null;
  selectedCategorySlug: string | null;
  selectedOrderId: string | null;
  toasts: ToastMessage[];
  loadingProducts: boolean;

  // Actions
  setSearchQuery: (query: string) => void;
  navigateTo: (route: string, params?: { productId?: string; categorySlug?: string; orderId?: string }) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  applyCouponCode: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  loginUser: (user: User, token?: string) => void;
  logoutUser: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  refreshProducts: () => Promise<void>;
  refreshCategories: () => Promise<void>;
  refreshSettings: () => Promise<void>;

  // Calculations
  cartSubtotal: number;
  cartItemCount: number;
  couponDiscount: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('amarbazar_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('amarbazar_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('amarbazar_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number; coupon: Coupon } | null>(null);

  const [deliverySettings, setDeliverySettings] = useState<DeliverySettings>({
    insideDhakaCharge: 60,
    outsideDhakaCharge: 120,
    freeShippingThreshold: 3000
  });

  const [websiteSettings, setWebsiteSettings] = useState<WebsiteSettings>({
    siteName: 'AmarBazar Bangladesh',
    tagline: 'Your Trusted Destination for Quality Shopping in Bangladesh',
    hotline: '+880 1700-123456',
    email: 'support@amarbazar.com.bd',
    address: 'Level 6, Gulshan Avenue, Gulshan-1, Dhaka-1212, Bangladesh',
    noticeBanner: '🎉 Eid Festival Sale! Get 10% OFF with WELCOME10 | Free Delivery inside Dhaka above ৳3,000!',
    bkashMerchantNumber: '01700-123456 (Merchant Account)',
    nagadMerchantNumber: '01800-654321 (Merchant Account)',
    rocketMerchantNumber: '01900-987654 (Merchant Account)'
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [currentRoute, setCurrentRoute] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('amarbazar_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('amarbazar_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('amarbazar_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('amarbazar_user');
    }
  }, [currentUser]);

  // Initial Data Fetch
  const loadInitialData = async () => {
    try {
      setLoadingProducts(true);
      const [prods, cats, deliv, site] = await Promise.all([
        api.getProducts(),
        api.getCategories(),
        api.getDeliverySettings(),
        api.getWebsiteSettings()
      ]);
      setProducts(prods);
      setCategories(cats);
      setDeliverySettings(deliv);
      setWebsiteSettings(site);
    } catch (err) {
      console.error('Failed to load initial data from API:', err);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  // Actions
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const navigateTo = (route: string, params?: { productId?: string; categorySlug?: string; orderId?: string }) => {
    setCurrentRoute(route);
    if (params?.productId) setSelectedProductId(params.productId);
    if (params?.categorySlug) setSelectedCategorySlug(params.categorySlug);
    if (params?.orderId) setSelectedOrderId(params.orderId);

    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + quantity;
        if (newQty > product.stock) {
          showToast(`Sorry, only ${product.stock} items available in stock`, 'error');
          return prev;
        }
        updated[existingIdx].quantity = newQty;
        showToast(`Updated quantity for "${product.title}" in cart`, 'info');
        return updated;
      } else {
        if (quantity > product.stock) {
          showToast(`Sorry, item is out of stock`, 'error');
          return prev;
        }
        showToast(`Added "${product.title}" to cart`, 'success');
        return [...prev, { product, quantity }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const item = prev.find(i => i.product.id === productId);
      if (item) {
        showToast(`Removed "${item.product.title}" from cart`, 'info');
      }
      return prev.filter(i => i.product.id !== productId);
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          if (quantity > item.product.stock) {
            showToast(`Maximum available stock is ${item.product.stock}`, 'error');
            return item;
          }
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed item from your Wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added item to your Wishlist ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartSubtotal = cart.reduce((sum, item) => {
    const price = item.product.discountPrice || item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyCouponCode = async (code: string): Promise<boolean> => {
    try {
      const result = await api.applyCoupon(code, cartSubtotal);
      if (result.valid) {
        setAppliedCoupon({
          code: result.coupon.code,
          discount: result.discount,
          coupon: result.coupon
        });
        showToast(result.message, 'success');
        return true;
      }
      return false;
    } catch (err: any) {
      showToast(err.message || 'Failed to apply coupon', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  const loginUser = (user: User, token?: string) => {
    setCurrentUser(user);
    if (token) localStorage.setItem('amarbazar_token', token);
    showToast(`Welcome back, ${user.fullName}!`, 'success');
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('amarbazar_token');
    showToast('Logged out successfully', 'info');
    if (currentRoute === 'admin' || currentRoute === 'profile' || currentRoute === 'my-orders') {
      navigateTo('home');
    }
  };

  const refreshProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      console.error('Error refreshing products:', err);
    }
  };

  const refreshCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Error refreshing categories:', err);
    }
  };

  const refreshSettings = async () => {
    try {
      const [deliv, site] = await Promise.all([
        api.getDeliverySettings(),
        api.getWebsiteSettings()
      ]);
      setDeliverySettings(deliv);
      setWebsiteSettings(site);
    } catch (err) {
      console.error('Error refreshing settings:', err);
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        categories,
        cart,
        wishlist,
        currentUser,
        appliedCoupon,
        deliverySettings,
        websiteSettings,
        searchQuery,
        currentRoute,
        selectedProductId,
        selectedCategorySlug,
        selectedOrderId,
        toasts,
        loadingProducts,
        setSearchQuery,
        navigateTo,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyCouponCode,
        removeCoupon,
        loginUser,
        logoutUser,
        showToast,
        removeToast,
        refreshProducts,
        refreshCategories,
        refreshSettings,
        cartSubtotal,
        cartItemCount,
        couponDiscount: appliedCoupon ? appliedCoupon.discount : 0
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
