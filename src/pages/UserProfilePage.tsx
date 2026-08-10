import React, { useState, useEffect } from 'react';
import { 
  User, ShoppingBag, Heart, MapPin, Phone, Mail, 
  Clock, Package, CheckCircle, ChevronRight, Save, Eye, X 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { Order, Product } from '../types';
import { ProductCard } from '../components/ProductCard';

export const UserProfilePage: React.FC<{ activeTab?: 'profile' | 'orders' | 'wishlist' }> = ({ activeTab = 'orders' }) => {
  const { 
    currentUser, 
    products, 
    wishlist, 
    loginUser, 
    navigateTo, 
    showToast 
  } = useShop();

  const [tab, setTab] = useState<'profile' | 'orders' | 'wishlist'>(activeTab);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // Profile Form state
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [city, setCity] = useState(currentUser?.city || 'Dhaka');
  const [district, setDistrict] = useState(currentUser?.district || 'Dhaka');
  const [postalCode, setPostalCode] = useState(currentUser?.postalCode || '1212');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setLoadingOrders(true);
      api.getOrders(currentUser.id)
        .then(data => setOrders(data))
        .catch(err => console.error(err))
        .finally(() => setLoadingOrders(false));
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs text-center max-w-sm w-full space-y-4">
          <User className="w-12 h-12 text-slate-400 mx-auto" />
          <h2 className="text-xl font-bold text-slate-800">Sign In Required</h2>
          <p className="text-xs text-slate-500">
            Please log in to view your orders, track deliveries, and manage your account settings.
          </p>
          <button
            onClick={() => navigateTo('login')}
            className="w-full bg-emerald-600 text-white font-bold text-xs py-3 rounded-full"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const updated = await api.updateProfile(currentUser.id, {
        fullName,
        phone,
        email,
        address,
        city,
        district,
        postalCode
      });
      loginUser(updated);
      showToast('Profile and shipping details updated successfully!', 'success');
    } catch (err) {
      showToast('Failed to update profile', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center font-black text-2xl shadow-md">
          {currentUser.fullName.charAt(0).toUpperCase()}
        </div>

        <div className="space-y-1 text-center sm:text-left flex-1">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {currentUser.fullName}
          </h1>
          <p className="text-xs text-slate-500 flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span>📧 {currentUser.email}</span>
            <span>•</span>
            <span>📞 {currentUser.phone}</span>
          </p>
        </div>

        <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full uppercase">
          {currentUser.role} Account
        </span>
      </div>

      {/* Tabs Bar */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            onClick={() => setTab('orders')}
            className={`py-4 px-6 border-b-2 transition-all flex items-center gap-2 ${
              tab === 'orders' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>My Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setTab('wishlist')}
            className={`py-4 px-6 border-b-2 transition-all flex items-center gap-2 ${
              tab === 'wishlist' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setTab('profile')}
            className={`py-4 px-6 border-b-2 transition-all flex items-center gap-2 ${
              tab === 'profile' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile & Addresses</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8">
          
          {/* TAB 1: MY ORDERS */}
          {tab === 'orders' && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Order History</h3>

              {loadingOrders ? (
                <p className="text-xs text-slate-500 py-4">Loading your orders...</p>
              ) : orders.length > 0 ? (
                <div className="space-y-3">
                  {orders.map(ord => (
                    <div
                      key={ord.id}
                      className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-900 text-sm">#{ord.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            ord.orderStatus === 'Delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : ord.orderStatus === 'Cancelled'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}>
                            {ord.orderStatus}
                          </span>
                        </div>
                        <p className="text-slate-500 text-[11px]">
                          Placed on: {new Date(ord.createdAt).toLocaleDateString()} • {ord.items.length} Items
                        </p>
                      </div>

                      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                        <span className="font-black text-slate-900 text-base">
                          ৳{ord.totalAmount.toLocaleString()}
                        </span>

                        <button
                          onClick={() => setSelectedOrderDetails(ord)}
                          className="bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <Package className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500">You haven't placed any orders yet.</p>
                  <button
                    onClick={() => navigateTo('shop')}
                    className="bg-emerald-600 text-white font-bold text-xs px-5 py-2 rounded-full"
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: WISHLIST */}
          {tab === 'wishlist' && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Saved Wishlist Products</h3>

              {wishlistedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {wishlistedProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <Heart className="w-10 h-10 text-rose-300 mx-auto" />
                  <p className="text-xs text-slate-500">Your wishlist is currently empty.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PROFILE UPDATE */}
          {tab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-4 max-w-xl text-xs">
              <h3 className="font-extrabold text-slate-900 text-sm">Account Information</h3>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number (BD)</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Default Shipping Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block, Area"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">District</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{savingProfile ? 'Saving...' : 'Save Profile Changes'}</span>
              </button>
            </form>
          )}

        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">Order #{selectedOrderDetails.id}</h3>
              <button onClick={() => setSelectedOrderDetails(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-xl space-y-1">
                <p className="text-slate-500">Shipping Address:</p>
                <p className="font-bold text-slate-900">{selectedOrderDetails.shippingAddress.fullName}</p>
                <p className="text-slate-700">{selectedOrderDetails.shippingAddress.address}, {selectedOrderDetails.shippingAddress.city}</p>
                <p className="text-slate-700">Phone: {selectedOrderDetails.shippingAddress.phone}</p>
              </div>

              <div className="divide-y divide-slate-100">
                {selectedOrderDetails.items.map((it, idx) => (
                  <div key={idx} className="py-2 flex items-center justify-between">
                    <span className="font-bold text-slate-800">{it.title} x {it.quantity}</span>
                    <span className="font-mono text-slate-900">৳{(it.price * it.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between font-black text-sm text-slate-900">
                <span>Total Amount:</span>
                <span className="text-emerald-800">৳{selectedOrderDetails.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrderDetails(null)}
              className="w-full bg-slate-900 text-white font-bold text-xs py-3 rounded-xl mt-4"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
