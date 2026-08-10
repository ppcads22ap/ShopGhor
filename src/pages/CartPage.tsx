import React, { useState } from 'react';
import { 
  ShoppingBag, Trash2, Plus, Minus, ArrowRight, 
  Tag, ShieldCheck, ArrowLeft, RefreshCw 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    appliedCoupon, 
    applyCouponCode, 
    removeCoupon, 
    deliverySettings, 
    navigateTo 
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [applying, setApplying] = useState(false);

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const estimatedDelivery = cartSubtotal >= deliverySettings.freeShippingThreshold ? 0 : deliverySettings.insideDhakaCharge;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + estimatedDelivery);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    setApplying(true);
    await applyCouponCode(couponInput.trim());
    setApplying(false);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs text-center max-w-md w-full space-y-5">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Looks like you haven't added any products to your shopping cart yet. Explore our top BD deals and start shopping!
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Shop Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Shopping Cart ({cart.length} Items)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review your selected products before proceeding to secure BD checkout
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Cart Item List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
            {cart.map(item => {
              const itemPrice = item.product.discountPrice || item.product.price;
              const itemSubtotal = itemPrice * item.quantity;

              return (
                <div key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
                  
                  {/* Thumbnail */}
                  <div
                    onClick={() => navigateTo('product', { productId: item.product.id })}
                    className="cursor-pointer w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden shrink-0"
                  >
                    <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Title & Brand */}
                  <div className="flex-1 text-center sm:text-left space-y-1">
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {item.product.category}
                    </span>
                    <h3
                      onClick={() => navigateTo('product', { productId: item.product.id })}
                      className="cursor-pointer font-bold text-slate-900 text-sm hover:text-emerald-700 transition-colors line-clamp-1"
                    >
                      {item.product.title}
                    </h3>
                    <p className="text-xs text-slate-400">Brand: {item.product.brand}</p>
                  </div>

                  {/* Price */}
                  <div className="text-center sm:text-right shrink-0">
                    <p className="text-sm font-black text-slate-900">৳{itemPrice.toLocaleString()}</p>
                    {item.product.discountPrice && (
                      <p className="text-[11px] text-slate-400 line-through">৳{item.product.price.toLocaleString()}</p>
                    )}
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 shrink-0">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-slate-200 text-slate-700 rounded-l-xl"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-slate-200 text-slate-700 rounded-r-xl"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Item Subtotal */}
                  <div className="text-right font-black text-emerald-800 text-sm shrink-0 min-w-[80px]">
                    ৳{itemSubtotal.toLocaleString()}
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                    title="Remove Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-xs pt-2">
            <button
              onClick={() => navigateTo('shop')}
              className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </button>
          </div>
        </div>

        {/* Order Summary Side Card */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
              Order Summary
            </h3>

            {/* Coupon Code Section */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-500" />
                <span>Apply Promo Coupon</span>
              </label>

              {appliedCoupon ? (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="font-extrabold text-emerald-800 uppercase">{appliedCoupon.code}</span>
                    <span className="text-emerald-600 block text-[11px]">Saved ৳{appliedCoupon.discount.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-rose-600 font-bold text-[11px] underline hover:text-rose-700"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="e.g. WELCOME10 or EID2026"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    disabled={applying}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all"
                  >
                    {applying ? 'Checking...' : 'Apply'}
                  </button>
                </form>
              )}
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-3 text-xs border-t border-b border-slate-100 py-4 text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">৳{cartSubtotal.toLocaleString()}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Coupon Discount</span>
                  <span>-৳{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Shipping (Dhaka)</span>
                <span>
                  {estimatedDelivery === 0 ? (
                    <strong className="text-emerald-700">FREE</strong>
                  ) : (
                    `৳${estimatedDelivery}`
                  )}
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-baseline justify-between text-base font-black text-slate-900">
              <span>Total Payable</span>
              <span className="text-2xl text-emerald-800">৳{finalTotal.toLocaleString()}</span>
            </div>

            <button
              onClick={() => navigateTo('checkout')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-4 rounded-2xl shadow-md hover:shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed To Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-[11px] text-slate-500 space-y-1">
              <p className="flex items-center gap-1.5 font-bold text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Safe BD Payment Options</span>
              </p>
              <p>Cash on Delivery, bKash, Nagad, Rocket & Cards supported.</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
