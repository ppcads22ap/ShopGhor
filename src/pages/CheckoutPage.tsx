import React, { useState } from 'react';
import { 
  ShieldCheck, Truck, CreditCard, Smartphone, CheckCircle, 
  MapPin, AlertCircle, ArrowLeft, Lock, Info, Check
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { PaymentMethod, ShippingAddress } from '../types';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    appliedCoupon, 
    deliverySettings, 
    websiteSettings, 
    currentUser, 
    clearCart, 
    navigateTo, 
    showToast 
  } = useShop();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    address: currentUser?.address || '',
    city: currentUser?.city || 'Dhaka',
    district: currentUser?.district || 'Dhaka',
    postalCode: currentUser?.postalCode || '1212',
    deliveryZone: 'inside_dhaka'
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [trxId, setTrxId] = useState('');
  const [notes, setNotes] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  // Delivery Charge Calculation
  const isInsideDhaka = address.deliveryZone === 'inside_dhaka';
  let deliveryCharge = isInsideDhaka ? deliverySettings.insideDhakaCharge : deliverySettings.outsideDhakaCharge;
  if (cartSubtotal >= deliverySettings.freeShippingThreshold) {
    deliveryCharge = 0;
  }

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + deliveryCharge);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs text-center max-w-md w-full space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Your Cart is Empty</h2>
          <button
            onClick={() => navigateTo('shop')}
            className="bg-emerald-600 text-white font-bold text-xs px-6 py-2.5 rounded-full"
          >
            Return to Shop
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!address.fullName || !address.phone || !address.address || !address.city || !address.district) {
      showToast('Please complete all required shipping details', 'error');
      return;
    }

    if ((paymentMethod === 'bkash' || paymentMethod === 'nagad' || paymentMethod === 'rocket') && !trxId.trim()) {
      showToast(`Please enter the Transaction ID (TrxID) for ${paymentMethod.toUpperCase()} payment`, 'error');
      return;
    }

    try {
      setPlacingOrder(true);

      const orderPayload = {
        userId: currentUser?.id,
        shippingAddress: address,
        items: cart.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        })),
        couponCode: appliedCoupon?.code,
        paymentMethod,
        trxId: trxId.trim() || undefined,
        notes
      };

      const createdOrder = await api.createOrder(orderPayload);
      clearCart();
      showToast(`Order #${createdOrder.id} placed successfully!`, 'success');
      navigateTo('order-success', { orderId: createdOrder.id });
    } catch (err: any) {
      showToast(err.message || 'Failed to place order. Please try again.', 'error');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Page Header */}
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Checkout & Shipping
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete your delivery information and select your preferred payment method
          </p>
        </div>

        <button
          onClick={() => navigateTo('cart')}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </button>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Delivery Address & Payment Method */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section 1: Customer & Delivery Address */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <span>1. Customer & Shipping Address (Bangladesh)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  placeholder="e.g. Anisur Rahman"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile Phone Number (BD) *</label>
                <input
                  type="tel"
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="e.g. 01711223344"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  placeholder="e.g. anis@example.com (for order tracking notifications)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">Full Street Address (House, Road, Area) *</label>
                <input
                  type="text"
                  required
                  value={address.address}
                  onChange={(e) => setAddress({ ...address, address: e.target.value })}
                  placeholder="e.g. House 45, Road 12, Block C, Niketan, Gulshan-1"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">City / Division *</label>
                <select
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chittagong">Chittagong</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Rajshahi">Rajshahi</option>
                  <option value="Khulna">Khulna</option>
                  <option value="Barisal">Barisal</option>
                  <option value="Rangpur">Rangpur</option>
                  <option value="Mymensingh">Mymensingh</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">District *</label>
                <input
                  type="text"
                  required
                  value={address.district}
                  onChange={(e) => setAddress({ ...address, district: e.target.value })}
                  placeholder="e.g. Dhaka / Gazipur / Narayanganj"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Delivery Zone Selector */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Delivery Zone
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label
                  onClick={() => setAddress({ ...address, deliveryZone: 'inside_dhaka' })}
                  className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    address.deliveryZone === 'inside_dhaka'
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <span className="block text-sm">Inside Dhaka</span>
                    <span className="text-[11px] text-slate-500">24-48 Hours Express Delivery</span>
                  </div>
                  <span className="text-emerald-700 font-extrabold">
                    {cartSubtotal >= deliverySettings.freeShippingThreshold ? 'FREE' : `৳${deliverySettings.insideDhakaCharge}`}
                  </span>
                </label>

                <label
                  onClick={() => setAddress({ ...address, deliveryZone: 'outside_dhaka' })}
                  className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    address.deliveryZone === 'outside_dhaka'
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <span className="block text-sm">Outside Dhaka</span>
                    <span className="text-[11px] text-slate-500">2-4 Days Courier Delivery</span>
                  </div>
                  <span className="text-emerald-700 font-extrabold">
                    {cartSubtotal >= deliverySettings.freeShippingThreshold ? 'FREE' : `৳${deliverySettings.outsideDhakaCharge}`}
                  </span>
                </label>
              </div>
            </div>

          </div>

          {/* Section 2: Payment Gateway Selection */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              <span>2. Select Payment Method (Bangladesh)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              
              {/* COD */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  paymentMethod === 'cod'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
                    COD
                  </div>
                  <div>
                    <span className="block text-sm font-extrabold">Cash on Delivery</span>
                    <span className="text-[11px] text-slate-500">Pay cash when product arrives</span>
                  </div>
                </div>
                {paymentMethod === 'cod' && <Check className="w-5 h-5 text-emerald-600" />}
              </button>

              {/* bKash */}
              <button
                type="button"
                onClick={() => setPaymentMethod('bkash')}
                className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  paymentMethod === 'bkash'
                    ? 'bg-pink-50 border-pink-600 text-pink-950 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-pink-600 text-white flex items-center justify-center font-bold text-xs">
                    bK
                  </div>
                  <div>
                    <span className="block text-sm font-extrabold">bKash Payment</span>
                    <span className="text-[11px] text-slate-500">Instant Mobile Banking</span>
                  </div>
                </div>
                {paymentMethod === 'bkash' && <Check className="w-5 h-5 text-pink-600" />}
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => setPaymentMethod('nagad')}
                className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  paymentMethod === 'nagad'
                    ? 'bg-orange-50 border-orange-600 text-orange-950 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-600 text-white flex items-center justify-center font-bold text-xs">
                    NG
                  </div>
                  <div>
                    <span className="block text-sm font-extrabold">Nagad Payment</span>
                    <span className="text-[11px] text-slate-500">Instant Mobile Banking</span>
                  </div>
                </div>
                {paymentMethod === 'nagad' && <Check className="w-5 h-5 text-orange-600" />}
              </button>

              {/* Rocket */}
              <button
                type="button"
                onClick={() => setPaymentMethod('rocket')}
                className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  paymentMethod === 'rocket'
                    ? 'bg-purple-50 border-purple-600 text-purple-950 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-purple-700 text-white flex items-center justify-center font-bold text-xs">
                    RK
                  </div>
                  <div>
                    <span className="block text-sm font-extrabold">Rocket Payment</span>
                    <span className="text-[11px] text-slate-500">Dutch-Bangla Bank</span>
                  </div>
                </div>
                {paymentMethod === 'rocket' && <Check className="w-5 h-5 text-purple-600" />}
              </button>

              {/* Card Payment */}
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    💳
                  </div>
                  <div>
                    <span className="block text-sm font-extrabold">Credit / Debit Card</span>
                    <span className="text-[11px] text-slate-500">Visa, Mastercard, DBBL</span>
                  </div>
                </div>
                {paymentMethod === 'card' && <Check className="w-5 h-5 text-blue-600" />}
              </button>

            </div>

            {/* Payment Method Specific Instructions */}
            {paymentMethod !== 'cod' && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-600" />
                  <span>{paymentMethod.toUpperCase()} Payment Instructions:</span>
                </p>
                <ol className="list-decimal list-inside space-y-1 text-slate-600 leading-relaxed">
                  <li>
                    Go to your {paymentMethod.toUpperCase()} app or USSD dial menu.
                  </li>
                  <li>
                    Select "Make Payment" or "Send Money" to Merchant Number: <strong className="text-slate-900 font-mono">{websiteSettings.bkashMerchantNumber}</strong>
                  </li>
                  <li>
                    Enter Total Amount: <strong className="text-emerald-800 font-mono">৳{grandTotal.toLocaleString()}</strong>
                  </li>
                  <li>
                    Enter Reference: <span className="font-mono text-slate-700">AMARBAR</span>
                  </li>
                  <li>
                    Enter your Transaction ID (TrxID) below:
                  </li>
                </ol>

                <div className="pt-2">
                  <label className="block font-bold text-slate-800 mb-1">
                    {paymentMethod.toUpperCase()} Transaction ID (TrxID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="e.g. BK9X8829A1"
                    className="w-full bg-white border border-slate-300 rounded-xl p-3 font-mono font-bold text-xs uppercase text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            )}

            {/* Developer Notice for Real API Credentials */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-[11px] text-amber-900 space-y-1">
              <p className="font-bold flex items-center gap-1">
                <Info className="w-4 h-4 text-amber-700" />
                <span>Production Payment Gateway Configuration Note:</span>
              </p>
              <p className="text-amber-800 leading-relaxed">
                This applet comes with an interactive BD Payment Flow. To hook up live automatic bKash / SSLCommerz API callbacks, configure <code className="font-mono font-bold bg-amber-100 px-1 py-0.5 rounded">BKASH_API_KEY</code> and <code className="font-mono font-bold bg-amber-100 px-1 py-0.5 rounded">SSLCOMMERZ_STORE_ID</code> inside <code className="font-mono font-bold bg-amber-100 px-1 py-0.5 rounded">.env.example</code>.
              </p>
            </div>

            {/* Optional Delivery Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Special Order / Delivery Notes (Optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Please deliver after 5 PM or leave package with security desk..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

          </div>

        </div>

        {/* Right Column: Order Summary Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6 sticky top-20">
            <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
              Order Items ({cart.length})
            </h3>

            {/* Cart Items List Preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 divide-y divide-slate-100 text-xs">
              {cart.map(item => (
                <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-12 h-12 rounded-xl object-cover bg-slate-50 shrink-0"
                  />
                  <div className="flex-1 truncate">
                    <p className="font-bold text-slate-800 truncate">{item.product.title}</p>
                    <p className="text-[11px] text-slate-400">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-extrabold text-slate-900 shrink-0">
                    ৳{((item.product.discountPrice || item.product.price) * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Cost Summary */}
            <div className="space-y-2.5 text-xs border-t border-b border-slate-100 py-4 text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-slate-900">৳{cartSubtotal.toLocaleString()}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Coupon Discount</span>
                  <span>-৳{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping ({isInsideDhaka ? 'Inside Dhaka' : 'Outside Dhaka'})</span>
                <span className="font-bold text-slate-900">
                  {deliveryCharge === 0 ? <strong className="text-emerald-700">FREE</strong> : `৳${deliveryCharge}`}
                </span>
              </div>
            </div>

            {/* Total Payable */}
            <div className="flex items-baseline justify-between text-slate-900">
              <span className="font-black text-sm">Grand Total</span>
              <span className="text-2xl font-black text-emerald-800">৳{grandTotal.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              disabled={placingOrder}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-4 rounded-2xl shadow-lg hover:shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{placingOrder ? 'Processing Order...' : 'Confirm & Place Order'}</span>
            </button>

            <p className="text-[11px] text-slate-400 text-center leading-normal">
              By clicking Place Order, you agree to AmarBazar's Terms & Conditions and Return Policy.
            </p>
          </div>
        </div>

      </form>

    </div>
  );
};
