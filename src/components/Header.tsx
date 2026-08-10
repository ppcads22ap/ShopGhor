import React, { useState } from 'react';
import { 
  Search, ShoppingCart, Heart, User, LogOut, ShieldCheck, 
  Menu, X, Phone, Mail, ChevronDown, Sparkles, ShoppingBag, 
  Tag, MapPin, Grid
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Header: React.FC = () => {
  const { 
    cartItemCount, 
    cartSubtotal, 
    wishlist, 
    currentUser, 
    websiteSettings, 
    categories, 
    searchQuery, 
    setSearchQuery, 
    navigateTo, 
    logoutUser,
    currentRoute
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* 1. Top Announcement Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 font-medium border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="flex items-center gap-2 text-center sm:text-left truncate">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 shrink-0 animate-pulse" />
            <span className="truncate">{websiteSettings.noticeBanner}</span>
          </p>

          <div className="hidden md:flex items-center gap-5 text-slate-400 shrink-0">
            <a href={`tel:${websiteSettings.hotline}`} className="flex items-center gap-1 hover:text-orange-400 transition-colors">
              <Phone className="w-3 h-3" />
              <span>{websiteSettings.hotline}</span>
            </a>
            <span className="text-slate-700">|</span>
            <a href={`mailto:${websiteSettings.email}`} className="flex items-center gap-1 hover:text-orange-400 transition-colors">
              <Mail className="w-3 h-3" />
              <span>{websiteSettings.email}</span>
            </a>
            <span className="text-slate-700">|</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>Dhaka, Bangladesh</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => navigateTo('home')}
            className="cursor-pointer flex items-center gap-3 shrink-0 group"
          >
            <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-sm group-hover:bg-orange-700 transition-all">
              B
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-bold tracking-tight text-slate-800 group-hover:text-orange-600 transition-colors">
                  AMARBAZAR<span className="text-orange-600 font-black">BD</span>
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block -mt-1">
                E-Commerce Engine
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-2xl relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products, brands, smartphones, panjabi..."
              className="w-full bg-slate-100 hover:bg-slate-100/90 focus:bg-white text-slate-800 placeholder-slate-400 pl-4 pr-24 py-2 rounded-full border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-sm transition-all outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-20 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 text-xs transition-colors shadow-sm"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>
          </form>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Wishlist Icon */}
            <button
              onClick={() => navigateTo('wishlist')}
              className="relative p-2 text-slate-700 hover:text-orange-600 hover:bg-slate-100 rounded-full transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => navigateTo('cart')}
              className="flex items-center gap-2.5 bg-orange-50 hover:bg-orange-100/80 border border-orange-200/80 text-orange-950 px-3.5 py-1.5 rounded-full transition-all duration-200 shadow-xs"
              title="View Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-orange-600" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider leading-none">Cart</span>
                <span className="text-xs font-bold text-slate-900 leading-tight">
                  ৳{cartSubtotal.toLocaleString()}
                </span>
              </div>
            </button>

            {/* User Account / Admin Dropdown */}
            <div className="relative">
              {currentUser ? (
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-full hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-orange-600 text-white flex items-center justify-center text-xs font-bold">
                    {currentUser.fullName.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline font-semibold text-xs text-slate-800 max-w-[100px] truncate">
                    {currentUser.fullName}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>
              ) : (
                <button
                  onClick={() => navigateTo('login')}
                  className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all shadow-xs"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Login</span>
                </button>
              )}

              {/* Account Dropdown Menu */}
              {userDropdownOpen && currentUser && (
                <div 
                  onMouseLeave={() => setUserDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 text-xs"
                >
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="font-bold text-slate-800 text-sm truncate">{currentUser.fullName}</p>
                    <p className="text-slate-500 truncate">{currentUser.email}</p>
                    <span className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      currentUser.role === 'admin' ? 'bg-orange-100 text-orange-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {currentUser.role === 'admin' ? 'ADMINISTRATOR' : 'CUSTOMER'}
                    </span>
                  </div>

                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        navigateTo('admin');
                      }}
                      className="w-full text-left px-4 py-2.5 text-orange-600 hover:bg-orange-50 font-semibold flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Admin Dashboard</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      navigateTo('profile');
                    }}
                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      navigateTo('my-orders');
                    }}
                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>My Orders</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      navigateTo('wishlist');
                    }}
                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Heart className="w-4 h-4" />
                    <span>My Wishlist</span>
                  </button>

                  <div className="border-t border-slate-100 my-1" />

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      logoutUser();
                    }}
                    className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 font-medium flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <form onSubmit={handleSearchSubmit} className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, brands in BD..."
              className="w-full bg-slate-100 text-slate-800 placeholder-slate-400 pl-4 pr-10 py-2 rounded-full border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* 3. Category & Navigation Links Bar */}
      <div className="hidden md:block bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-11 text-xs font-semibold text-slate-700">
          
          {/* Categories Dropdown Button */}
          <div className="relative">
            <button
              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-t-lg font-bold transition-colors"
            >
              <Grid className="w-4 h-4" />
              <span>All Categories</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {categoryDropdownOpen && (
              <div 
                onMouseLeave={() => setCategoryDropdownOpen(false)}
                className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-b-xl border border-slate-200 py-2 z-50"
              >
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setCategoryDropdownOpen(false);
                      navigateTo('shop', { categorySlug: cat.slug });
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600 flex items-center justify-between text-xs text-slate-700"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                      {cat.productCount || 0}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Nav Links */}
          <nav className="flex items-center gap-6">
            <button
              onClick={() => navigateTo('home')}
              className={`hover:text-orange-600 transition-colors ${currentRoute === 'home' ? 'text-orange-600 font-bold' : ''}`}
            >
              Home
            </button>

            <button
              onClick={() => navigateTo('shop')}
              className={`hover:text-orange-600 transition-colors ${currentRoute === 'shop' ? 'text-orange-600 font-bold' : ''}`}
            >
              Shop All Products
            </button>

            <button
              onClick={() => navigateTo('shop')}
              className="hover:text-orange-600 transition-colors flex items-center gap-1 text-orange-600 font-bold"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Flash Sales</span>
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={`hover:text-orange-600 transition-colors ${currentRoute === 'about' ? 'text-orange-600 font-bold' : ''}`}
            >
              About Us
            </button>

            <button
              onClick={() => navigateTo('contact')}
              className={`hover:text-orange-600 transition-colors ${currentRoute === 'contact' ? 'text-orange-600 font-bold' : ''}`}
            >
              Contact
            </button>

            {/* Quick Demo Admin link for fast access */}
            <button
              onClick={() => navigateTo('admin')}
              className="bg-orange-100/80 text-orange-900 hover:bg-orange-200/80 px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1 transition-colors border border-orange-200/50"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
              <span>Admin Panel</span>
            </button>
          </nav>

          <div className="text-slate-500 font-normal">
            ⚡ Fast 24-48h Delivery Across Bangladesh
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-2 text-sm font-semibold">
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('home'); }}
              className="text-left py-2 border-b border-slate-100 text-slate-800"
            >
              Home
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('shop'); }}
              className="text-left py-2 border-b border-slate-100 text-slate-800"
            >
              Shop All Products
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('wishlist'); }}
              className="text-left py-2 border-b border-slate-100 text-slate-800 flex items-center justify-between"
            >
              <span>Wishlist</span>
              <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full">
                {wishlist.length}
              </span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('cart'); }}
              className="text-left py-2 border-b border-slate-100 text-slate-800 flex items-center justify-between"
            >
              <span>Cart</span>
              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-0.5 rounded-full">
                ৳{cartSubtotal.toLocaleString()}
              </span>
            </button>
            {currentUser && (
              <button
                onClick={() => { setMobileMenuOpen(false); navigateTo('my-orders'); }}
                className="text-left py-2 border-b border-slate-100 text-slate-800"
              >
                My Orders
              </button>
            )}
            <button
              onClick={() => { setMobileMenuOpen(false); navigateTo('admin'); }}
              className="text-left py-2 text-orange-800 font-bold bg-orange-50 px-3 rounded-lg"
            >
              Admin Dashboard (RAHULADMIN)
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
