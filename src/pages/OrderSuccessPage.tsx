import React, { useEffect, useState } from 'react';
import { 
  CheckCircle2, ShoppingBag, ArrowRight, Truck, MapPin, 
  Clock, PackageCheck, Copy, Phone, FileText 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { Order } from '../types';

export const OrderSuccessPage: React.FC = () => {
  const { selectedOrderId, navigateTo, showToast } = useShop();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedOrderId) {
      api.getOrderById(selectedOrderId)
        .then(data => setOrder(data))
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [selectedOrderId]);

  const copyOrderId = () => {
    if (order) {
      navigator.clipboard.writeText(order.id);
      showToast('Order ID copied to clipboard!', 'info');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-600">Retrieving Order Details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      
      {/* Top Banner Card */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div>
          <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
            ORDER PLACED SUCCESSFULLY
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
            Thank You For Your Order!
          </h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
            Your order has been received and is currently being processed by our team. We will contact you via SMS / phone call prior to delivery.
          </p>
        </div>

        {order && (
          <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-2xl border border-slate-200 text-xs font-mono font-bold text-slate-900">
            <span>Order ID: #{order.id}</span>
            <button onClick={copyOrderId} className="text-slate-500 hover:text-emerald-700 p-1">
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {order && (
        <div className="space-y-6">
          
          {/* Status Tracker */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <PackageCheck className="w-4 h-4 text-emerald-600" />
              <span>Order Tracking Timeline</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs">
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-emerald-900 font-bold">
                <span className="block text-[10px] text-emerald-600">STEP 1</span>
                <span>Pending</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-slate-400">
                <span className="block text-[10px]">STEP 2</span>
                <span>Confirmed</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-slate-400">
                <span className="block text-[10px]">STEP 3</span>
                <span>Processing</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-slate-400">
                <span className="block text-[10px]">STEP 4</span>
                <span>Shipped</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-slate-400">
                <span className="block text-[10px]">STEP 5</span>
                <span>Delivered</span>
              </div>
            </div>
          </div>

          {/* Delivery & Payment Details Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            <div className="space-y-3">
              <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] text-emerald-700">
                Shipping Address
              </h4>
              <p className="font-bold text-slate-900">{order.shippingAddress.fullName}</p>
              <p className="text-slate-600">{order.shippingAddress.address}</p>
              <p className="text-slate-600">
                {order.shippingAddress.city}, {order.shippingAddress.district} - {order.shippingAddress.postalCode}
              </p>
              <p className="text-slate-600 font-medium">Phone: {order.shippingAddress.phone}</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] text-emerald-700">
                Payment Info
              </h4>
              <p className="text-slate-800">
                Method: <strong className="uppercase font-bold text-slate-900">{order.paymentMethod}</strong>
              </p>
              <p className="text-slate-800">
                Payment Status: <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase text-[10px]">{order.paymentStatus}</span>
              </p>
              {order.trxId && (
                <p className="text-slate-800">
                  Transaction ID: <strong className="font-mono text-slate-900">{order.trxId}</strong>
                </p>
              )}
              <p className="text-slate-800 font-black text-sm pt-2">
                Total Paid: ৳{order.totalAmount.toLocaleString()}
              </p>
            </div>

          </div>

          {/* Items Summary Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-3">
              Ordered Items
            </h3>

            <div className="divide-y divide-slate-100 text-xs">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded-xl object-cover bg-slate-50" />
                    <div>
                      <p className="font-bold text-slate-800 line-clamp-1">{item.title}</p>
                      <p className="text-slate-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-black text-slate-900">
                    ৳{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigateTo('my-orders')}
          className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
        >
          <FileText className="w-4 h-4" />
          <span>View All My Orders</span>
        </button>

        <button
          onClick={() => navigateTo('shop')}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>

    </div>
  );
};
