import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, Tag, 
  Truck, Settings, Plus, Edit, Trash2, Eye, CheckCircle, 
  Search, ShieldCheck, DollarSign, ArrowUpRight, Save, X, RefreshCw 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { Category, Coupon, DeliverySettings, Order, OrderStatus, Product, WebsiteSettings } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    currentUser, 
    products, 
    categories, 
    refreshProducts, 
    refreshCategories, 
    refreshSettings, 
    showToast, 
    navigateTo 
  } = useShop();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories' | 'orders' | 'customers' | 'coupons' | 'delivery' | 'settings'>('overview');

  // Stats
  const [stats, setStats] = useState<any>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Orders list
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Customers list
  const [customersList, setCustomersList] = useState<any[]>([]);

  // Coupons list
  const [couponsList, setCouponsList] = useState<Coupon[]>([]);

  // Delivery & Website settings state
  const [deliveryData, setDeliveryData] = useState<DeliverySettings>({
    insideDhakaCharge: 60,
    outsideDhakaCharge: 120,
    freeShippingThreshold: 3000
  });

  const [siteData, setSiteData] = useState<WebsiteSettings>({
    siteName: 'AmarBazar Bangladesh',
    tagline: 'Your Trusted Destination for Quality Shopping in Bangladesh',
    hotline: '+880 1700-123456',
    email: 'support@amarbazar.com.bd',
    address: 'Level 6, Gulshan Avenue, Gulshan-1, Dhaka-1212, Bangladesh',
    noticeBanner: '🎉 Eid Special Sale! Get 10% OFF with WELCOME10 | Free Shipping inside Dhaka on orders above ৳3,000!',
    bkashMerchantNumber: '01700-123456 (Merchant Account)',
    nagadMerchantNumber: '01800-654321 (Merchant Account)',
    rocketMerchantNumber: '01900-987654 (Merchant Account)'
  });

  // Modal States
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [newCoupon, setNewCoupon] = useState<Partial<Coupon>>({
    code: '',
    type: 'percentage',
    value: 10,
    minOrderAmount: 1000,
    expiryDate: '2026-12-31',
    usageLimit: 100
  });

  // Product Form Fields
  const [pTitle, setPTitle] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pPrice, setPPrice] = useState(1000);
  const [pDiscountPrice, setPDiscountPrice] = useState<number | undefined>(undefined);
  const [pStock, setPStock] = useState(20);
  const [pCategory, setPCategory] = useState(categories[0]?.name || 'Mobiles & Gadgets');
  const [pBrand, setPBrand] = useState('Generic');
  const [pSku, setPSku] = useState(`SKU-${Date.now().toString().slice(-6)}`);
  const [pImageUrl, setPImageUrl] = useState('');
  const [pIsFeatured, setPIsFeatured] = useState(false);
  const [pIsFlashSale, setPIsFlashSale] = useState(false);

  // Search filter
  const [adminSearch, setAdminSearch] = useState('');

  // Protect Admin Route check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md text-center max-w-md w-full space-y-4">
          <ShieldCheck className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Admin Authentication Required</h2>
          <p className="text-xs text-slate-500">
            Please log in with Admin Demo Credentials: <br />
            <strong className="text-amber-700 font-mono">RAHULADMIN / 123456</strong>
          </p>
          <button
            onClick={() => navigateTo('login')}
            className="w-full bg-emerald-600 text-white font-bold text-xs py-3 rounded-full"
          >
            Go to Admin Login
          </button>
        </div>
      </div>
    );
  }

  // Fetch Admin Data
  const loadAdminData = async () => {
    try {
      setLoadingStats(true);
      const [dash, ords, custs, cpps, deliv, site] = await Promise.all([
        api.getDashboardStats(),
        api.getOrders(),
        api.getCustomers(),
        api.getCoupons(),
        api.getDeliverySettings(),
        api.getWebsiteSettings()
      ]);
      setStats(dash);
      setOrdersList(ords);
      setCustomersList(custs);
      setCouponsList(cpps);
      setDeliveryData(deliv);
      setSiteData(site);
    } catch (err) {
      console.error('Failed to load admin dashboard data:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  // Product Add / Edit Submit
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle || !pCategory) {
      showToast('Please enter product title and category', 'error');
      return;
    }

    try {
      const productPayload: Partial<Product> = {
        title: pTitle,
        description: pDesc,
        price: Number(pPrice),
        discountPrice: pDiscountPrice ? Number(pDiscountPrice) : undefined,
        stock: Number(pStock),
        category: pCategory,
        brand: pBrand,
        sku: pSku,
        images: [pImageUrl || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'],
        specifications: [
          { key: 'Warranty', value: 'Official Warranty' },
          { key: 'Origin', value: 'Authentic Product' }
        ],
        isFeatured: pIsFeatured,
        isFlashSale: pIsFlashSale
      };

      if (editingProduct?.id) {
        await api.updateProduct(editingProduct.id, productPayload);
        showToast(`Product "${pTitle}" updated successfully!`, 'success');
      } else {
        await api.createProduct(productPayload);
        showToast(`New Product "${pTitle}" added to store!`, 'success');
      }

      await refreshProducts();
      await loadAdminData();
      setProductModalOpen(false);
    } catch (err) {
      showToast('Failed to save product', 'error');
    }
  };

  const openAddProductModal = () => {
    setEditingProduct(null);
    setPTitle('');
    setPDesc('');
    setPPrice(2500);
    setPDiscountPrice(undefined);
    setPStock(30);
    setPCategory(categories[0]?.name || 'Mobiles & Gadgets');
    setPBrand('Generic');
    setPSku(`SKU-${Math.floor(100000 + Math.random() * 900000)}`);
    setPImageUrl('https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80');
    setPIsFeatured(false);
    setPIsFlashSale(false);
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProduct(prod);
    setPTitle(prod.title);
    setPDesc(prod.description);
    setPPrice(prod.price);
    setPDiscountPrice(prod.discountPrice);
    setPStock(prod.stock);
    setPCategory(prod.category);
    setPBrand(prod.brand);
    setPSku(prod.sku);
    setPImageUrl(prod.images[0] || '');
    setPIsFeatured(Boolean(prod.isFeatured));
    setPIsFlashSale(Boolean(prod.isFlashSale));
    setProductModalOpen(true);
  };

  const handleDeleteProduct = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await api.deleteProduct(id);
        showToast(`Product deleted`, 'info');
        await refreshProducts();
        await loadAdminData();
      } catch (err) {
        showToast('Failed to delete product', 'error');
      }
    }
  };

  // Order Status Change
  const handleOrderStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      showToast(`Order #${orderId} status updated to "${newStatus}"`, 'success');
      await loadAdminData();
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  // Coupon Add
  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createCoupon(newCoupon);
      showToast(`Coupon "${newCoupon.code}" created!`, 'success');
      await loadAdminData();
      setCouponModalOpen(false);
    } catch (err) {
      showToast('Failed to create coupon', 'error');
    }
  };

  const handleDeleteCoupon = async (id: string) => {
    try {
      await api.deleteCoupon(id);
      showToast('Coupon deleted', 'info');
      await loadAdminData();
    } catch (err) {
      showToast('Failed to delete coupon', 'error');
    }
  };

  // Delivery settings save
  const handleSaveDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateDeliverySettings(deliveryData);
      await refreshSettings();
      showToast('Delivery charge settings updated!', 'success');
    } catch (err) {
      showToast('Failed to update delivery settings', 'error');
    }
  };

  // Website settings save
  const handleSaveWebsiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateWebsiteSettings(siteData);
      await refreshSettings();
      showToast('Website settings updated!', 'success');
    } catch (err) {
      showToast('Failed to update website settings', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      
      {/* Top Admin Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-orange-600 text-white font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
              ADMIN CONTROL PORTAL
            </span>
            <span className="text-slate-400 text-xs">| Logged in as: RAHULADMIN</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            AmarBazar Management Dashboard
          </h1>
        </div>

        <button
          onClick={loadAdminData}
          className="bg-slate-800 hover:bg-slate-700 text-orange-400 border border-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Admin Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-1 h-fit text-xs font-bold text-slate-700">
          
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition-colors ${
              activeTab === 'overview' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition-colors ${
              activeTab === 'products' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4" />
              <span>Products Management</span>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-700 font-extrabold px-2 py-0.5 rounded-md">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition-colors ${
              activeTab === 'orders' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-4 h-4" />
              <span>Orders & Status</span>
            </div>
            {stats?.pendingOrdersCount > 0 && (
              <span className="text-[10px] bg-orange-100 text-orange-900 font-black px-2 py-0.5 rounded-md">
                {stats.pendingOrdersCount} Pending
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition-colors ${
              activeTab === 'customers' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Customer List</span>
          </button>

          <button
            onClick={() => setActiveTab('coupons')}
            className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition-colors ${
              activeTab === 'coupons' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>Promo Coupons</span>
          </button>

          <button
            onClick={() => setActiveTab('delivery')}
            className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition-colors ${
              activeTab === 'delivery' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Delivery Charges</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition-colors ${
              activeTab === 'settings' ? 'bg-orange-600 text-white shadow-md' : 'hover:bg-slate-100'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Website Settings</span>
          </button>

        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Sales</span>
                  <p className="text-2xl font-black text-slate-900">৳{(stats?.totalSales || 0).toLocaleString()}</p>
                  <span className="text-[10px] text-emerald-600 font-semibold block">In BDT Currency</span>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Orders</span>
                  <p className="text-2xl font-black text-slate-900">{stats?.totalOrders || 0}</p>
                  <span className="text-[10px] text-amber-600 font-semibold block">{stats?.pendingOrdersCount || 0} Pending</span>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Products</span>
                  <p className="text-2xl font-black text-slate-900">{stats?.totalProducts || 0}</p>
                  <span className="text-[10px] text-slate-500 font-semibold block">{categories.length} Categories</span>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Customers</span>
                  <p className="text-2xl font-black text-slate-900">{stats?.totalCustomers || 0}</p>
                  <span className="text-[10px] text-emerald-600 font-semibold block">Registered Users</span>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-extrabold text-slate-900 text-sm">Recent Orders</h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs text-emerald-700 font-bold hover:underline"
                  >
                    View All Orders
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold">
                        <th className="pb-3">Order ID</th>
                        <th className="pb-3">Customer</th>
                        <th className="pb-3">Payment</th>
                        <th className="pb-3">Total</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {ordersList.slice(0, 5).map(ord => (
                        <tr key={ord.id} className="hover:bg-slate-50">
                          <td className="py-3 font-mono font-bold text-slate-900">#{ord.id}</td>
                          <td className="py-3 font-medium text-slate-800">{ord.shippingAddress.fullName}</td>
                          <td className="py-3 uppercase font-semibold text-slate-600">{ord.paymentMethod}</td>
                          <td className="py-3 font-black text-slate-900">৳{ord.totalAmount.toLocaleString()}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              ord.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                            }`}>
                              {ord.orderStatus}
                            </span>
                          </td>
                          <td className="py-3">
                            <select
                              value={ord.orderStatus}
                              onChange={(e) => handleOrderStatusChange(ord.id, e.target.value as OrderStatus)}
                              className="bg-slate-100 text-slate-800 rounded p-1 text-[11px] font-bold"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Product Inventory Catalog</h3>
                  <p className="text-xs text-slate-500">Manage titles, prices, stock, images and specifications</p>
                </div>

                <button
                  onClick={openAddProductModal}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-2xl shadow-md transition-all flex items-center gap-2 self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="pb-3">Image & Title</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3">Price (৳)</th>
                      <th className="pb-3">Stock</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <img src={p.images[0]} alt={p.title} className="w-10 h-10 rounded-xl object-cover bg-slate-100" />
                            <span className="font-bold text-slate-900 line-clamp-1 max-w-xs">{p.title}</span>
                          </div>
                        </td>
                        <td className="py-3 font-medium text-slate-600">{p.category}</td>
                        <td className="py-3 font-black text-slate-900">
                          ৳{(p.discountPrice || p.price).toLocaleString()}
                        </td>
                        <td className="py-3">
                          <span className={`font-bold ${p.stock > 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                            {p.stock}
                          </span>
                        </td>
                        <td className="py-3 text-right space-x-2">
                          <button
                            onClick={() => openEditProductModal(p)}
                            className="p-1.5 text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.title)}
                            className="p-1.5 text-slate-600 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS & STATUS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-extrabold text-slate-900 text-base">Customer Orders Management</h3>
                <p className="text-xs text-slate-500">Update status to Pending, Confirmed, Processing, Shipped, Delivered, Cancelled</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="pb-3">Order ID</th>
                      <th className="pb-3">Customer & Phone</th>
                      <th className="pb-3">Address & City</th>
                      <th className="pb-3">Payment</th>
                      <th className="pb-3">Total Amount</th>
                      <th className="pb-3">Order Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ordersList.map(ord => (
                      <tr key={ord.id} className="hover:bg-slate-50">
                        <td className="py-3 font-mono font-bold text-slate-900">#{ord.id}</td>
                        <td className="py-3">
                          <p className="font-bold text-slate-800">{ord.shippingAddress.fullName}</p>
                          <p className="text-[11px] text-slate-400">{ord.shippingAddress.phone}</p>
                        </td>
                        <td className="py-3 text-slate-600 max-w-xs truncate">
                          {ord.shippingAddress.address}, {ord.shippingAddress.city}
                        </td>
                        <td className="py-3">
                          <span className="uppercase font-bold text-slate-800 block">{ord.paymentMethod}</span>
                          {ord.trxId && <span className="font-mono text-[10px] text-slate-400">Trx: {ord.trxId}</span>}
                        </td>
                        <td className="py-3 font-black text-slate-900">৳{ord.totalAmount.toLocaleString()}</td>
                        <td className="py-3">
                          <select
                            value={ord.orderStatus}
                            onChange={(e) => handleOrderStatusChange(ord.id, e.target.value as OrderStatus)}
                            className="bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold rounded-xl p-1.5 text-xs focus:outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                            <option value="Returned">Returned</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: CUSTOMERS LIST */}
          {activeTab === 'customers' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
                Registered Customers ({customersList.length})
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3">Phone</th>
                      <th className="pb-3">Orders</th>
                      <th className="pb-3">Total Spent (৳)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customersList.map((c: any) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="py-3 font-bold text-slate-900">{c.fullName}</td>
                        <td className="py-3 text-slate-600">{c.email}</td>
                        <td className="py-3 font-mono text-slate-600">{c.phone}</td>
                        <td className="py-3 font-bold text-slate-800">{c.totalOrders || 0}</td>
                        <td className="py-3 font-black text-slate-900">৳{(c.totalSpent || 0).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: COUPONS */}
          {activeTab === 'coupons' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="font-extrabold text-slate-900 text-base">Discount Coupons</h3>
                <button
                  onClick={() => setCouponModalOpen(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Coupon</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {couponsList.map(cp => (
                  <div key={cp.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-black text-emerald-800 text-base">{cp.code}</span>
                      <button onClick={() => handleDeleteCoupon(cp.id)} className="text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-slate-600 font-bold">
                      {cp.type === 'percentage' ? `${cp.value}% Discount` : `৳${cp.value} Flat Discount`}
                    </p>
                    <p className="text-slate-500 text-[11px]">Min Order: ৳{cp.minOrderAmount.toLocaleString()}</p>
                    <p className="text-slate-400 text-[10px]">Expiry: {cp.expiryDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: DELIVERY CHARGES */}
          {activeTab === 'delivery' && (
            <form onSubmit={handleSaveDelivery} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 max-w-xl text-xs">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
                Bangladesh Delivery Charges Configuration
              </h3>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Inside Dhaka Shipping Charge (৳)</label>
                <input
                  type="number"
                  required
                  value={deliveryData.insideDhakaCharge}
                  onChange={(e) => setDeliveryData({ ...deliveryData, insideDhakaCharge: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Outside Dhaka Shipping Charge (৳)</label>
                <input
                  type="number"
                  required
                  value={deliveryData.outsideDhakaCharge}
                  onChange={(e) => setDeliveryData({ ...deliveryData, outsideDhakaCharge: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Free Shipping Threshold (৳ Order Subtotal)</label>
                <input
                  type="number"
                  required
                  value={deliveryData.freeShippingThreshold}
                  onChange={(e) => setDeliveryData({ ...deliveryData, freeShippingThreshold: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-bold"
                />
              </div>

              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Delivery Charges</span>
              </button>
            </form>
          )}

          {/* TAB 7: WEBSITE SETTINGS */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveWebsiteSettings} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 max-w-2xl text-xs">
              <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
                General Website Settings
              </h3>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Website Name</label>
                <input
                  type="text"
                  required
                  value={siteData.siteName}
                  onChange={(e) => setSiteData({ ...siteData, siteName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Customer Support Hotline Phone</label>
                <input
                  type="text"
                  required
                  value={siteData.hotline}
                  onChange={(e) => setSiteData({ ...siteData, hotline: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Support Email</label>
                <input
                  type="email"
                  required
                  value={siteData.email}
                  onChange={(e) => setSiteData({ ...siteData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Top Announcement Banner Text</label>
                <input
                  type="text"
                  required
                  value={siteData.noticeBanner}
                  onChange={(e) => setSiteData({ ...siteData, noticeBanner: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">bKash Merchant Account Number</label>
                  <input
                    type="text"
                    value={siteData.bkashMerchantNumber}
                    onChange={(e) => setSiteData({ ...siteData, bkashMerchantNumber: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nagad Merchant Account Number</label>
                  <input
                    type="text"
                    value={siteData.nagadMerchantNumber}
                    onChange={(e) => setSiteData({ ...siteData, nagadMerchantNumber: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Website Settings</span>
              </button>
            </form>
          )}

        </main>

      </div>

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setProductModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="e.g. Realme 12 Pro+ 5G (Submarine Blue)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Enter detailed specifications and features..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Price (৳) *</label>
                  <input
                    type="number"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discount Price (৳)</label>
                  <input
                    type="number"
                    value={pDiscountPrice || ''}
                    onChange={(e) => setPDiscountPrice(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="Optional"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-emerald-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Stock Qty *</label>
                  <input
                    type="number"
                    required
                    value={pStock}
                    onChange={(e) => setPStock(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={pBrand}
                    onChange={(e) => setPBrand(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">SKU Code</label>
                  <input
                    type="text"
                    value={pSku}
                    onChange={(e) => setPSku(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Product Image URL (Unsplash or direct URL)</label>
                <input
                  type="url"
                  required
                  value={pImageUrl}
                  onChange={(e) => setPImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={pIsFeatured}
                    onChange={(e) => setPIsFeatured(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span>Mark as Featured Product</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={pIsFlashSale}
                    onChange={(e) => setPIsFlashSale(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span>Include in Flash Sale Deals</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow-md transition-all text-xs"
                >
                  Save Product
                </button>
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="bg-slate-100 text-slate-700 font-bold py-3 px-6 rounded-2xl text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Coupon Modal */}
      {couponModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">Create Promo Coupon</h3>
              <button onClick={() => setCouponModalOpen(false)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCouponSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. EID2026"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono uppercase font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discount Type</label>
                  <select
                    value={newCoupon.type}
                    onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (৳)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discount Value</label>
                  <input
                    type="number"
                    required
                    value={newCoupon.value}
                    onChange={(e) => setNewCoupon({ ...newCoupon, value: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Min Order Amount (৳)</label>
                <input
                  type="number"
                  required
                  value={newCoupon.minOrderAmount}
                  onChange={(e) => setNewCoupon({ ...newCoupon, minOrderAmount: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow-md transition-all text-xs"
              >
                Create Coupon Code
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
