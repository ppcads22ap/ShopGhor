import React from 'react';
import { 
  ShoppingBag, Phone, Mail, MapPin, ShieldCheck, 
  Truck, Clock, RefreshCw, Facebook, Instagram, Youtube, Send
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { navigateTo, websiteSettings } = useShop();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* 1. Value Proposition Features */}
      <div className="border-b border-slate-800/80 bg-slate-950/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-950/60 text-orange-500 flex items-center justify-center shrink-0 border border-orange-800/40">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Fast BD Delivery</h4>
              <p className="text-xs text-slate-400">Dhaka & 64 Districts Nationwide</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-950/60 text-orange-500 flex items-center justify-center shrink-0 border border-orange-800/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">100% Genuine</h4>
              <p className="text-xs text-slate-400">Authentic & Official Products</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-950/60 text-orange-500 flex items-center justify-center shrink-0 border border-orange-800/40">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">7-Day Easy Return</h4>
              <p className="text-xs text-slate-400">Hassle-free replacement policy</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-950/60 text-orange-500 flex items-center justify-center shrink-0 border border-orange-800/40">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">24/7 Support</h4>
              <p className="text-xs text-slate-400">Call {websiteSettings.hotline}</p>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
        
        {/* Col 1: About & Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-8 h-8 rounded bg-orange-600 flex items-center justify-center text-white font-bold text-lg">
              B
            </div>
            <span className="text-xl font-bold text-white tracking-tight">AMARBAZAR<span className="text-orange-500 font-black">BD</span></span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed pr-4">
            AmarBazar is Bangladesh's premier online shopping destination bringing authentic smartphones, traditional Panjabi & sarees, laptops, home appliances, and groceries straight to your doorstep with Cash on Delivery & Mobile Banking.
          </p>

          <div className="space-y-2 text-xs text-slate-300">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" />
              <span>{websiteSettings.hotline}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-500 shrink-0" />
              <span>{websiteSettings.email}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>{websiteSettings.address}</span>
            </p>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h5 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h5>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-orange-400 transition-colors">
                All Products
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('cart')} className="hover:text-orange-400 transition-colors">
                Shopping Cart
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('wishlist')} className="hover:text-orange-400 transition-colors">
                My Wishlist
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('my-orders')} className="hover:text-orange-400 transition-colors">
                Track My Order
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('admin')} className="text-orange-400 hover:text-orange-300 font-semibold transition-colors">
                Admin Panel (RAHULADMIN)
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Customer Care & Policies */}
        <div>
          <h5 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Customer Care</h5>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => navigateTo('about')} className="hover:text-orange-400 transition-colors">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('contact')} className="hover:text-orange-400 transition-colors">
                Contact Us
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('privacy')} className="hover:text-orange-400 transition-colors">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('terms')} className="hover:text-orange-400 transition-colors">
                Terms & Conditions
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('returns')} className="hover:text-orange-400 transition-colors">
                Return & Refund Policy
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter & Payment Options */}
        <div>
          <h5 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Accepted Payments</h5>
          <p className="text-xs text-slate-400 mb-3">
            Safe & Instant Mobile Banking & Cash on Delivery:
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-slate-800 border border-slate-700 text-pink-400 font-extrabold text-xs px-2.5 py-1 rounded">
              bKash
            </span>
            <span className="bg-slate-800 border border-slate-700 text-orange-400 font-extrabold text-xs px-2.5 py-1 rounded">
              Nagad
            </span>
            <span className="bg-slate-800 border border-slate-700 text-purple-400 font-extrabold text-xs px-2.5 py-1 rounded">
              Rocket
            </span>
            <span className="bg-slate-800 border border-slate-700 text-green-400 font-extrabold text-xs px-2.5 py-1 rounded">
              COD
            </span>
            <span className="bg-slate-800 border border-slate-700 text-blue-400 font-extrabold text-xs px-2.5 py-1 rounded">
              Visa / Card
            </span>
          </div>

          <h5 className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Social Connect</h5>
          <div className="flex gap-2 text-slate-400">
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-orange-600 hover:text-white flex items-center justify-center transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-orange-600 hover:text-white flex items-center justify-center transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-orange-600 hover:text-white flex items-center justify-center transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* 3. Bottom Copyright Bar */}
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} AmarBazar Bangladesh Ltd. All rights reserved.</p>
          <p className="text-[11px] text-slate-400">
            Designed for Bangladesh E-Commerce Market | Admin Demo: <span className="text-orange-400 font-mono">RAHULADMIN / 123456</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
