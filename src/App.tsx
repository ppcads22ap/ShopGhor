import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { NotificationToast } from './components/NotificationToast';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { AuthPages } from './pages/AuthPages';
import { UserProfilePage } from './pages/UserProfilePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { 
  ContactUsPage, 
  AboutUsPage, 
  ReturnPolicyPage, 
  PrivacyPolicyPage, 
  TermsPage 
} from './pages/StaticPages';

const MainAppContent: React.FC = () => {
  const { currentRoute, loading, error } = useShop();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="text-xl font-black tracking-tight text-emerald-400">Loading AmarBazar...</h2>
          <p className="text-xs text-slate-400">Connecting to Bangladeshi E-Commerce Backend Server</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg text-center max-w-md w-full space-y-4">
          <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto font-bold text-xl">
            !
          </div>
          <h2 className="text-xl font-bold text-slate-900">Server Connection Notice</h2>
          <p className="text-xs text-slate-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-emerald-600 text-white text-xs font-bold px-6 py-2.5 rounded-full"
          >
            Reload Website
          </button>
        </div>
      </div>
    );
  }

  const renderRoutePage = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-success':
        return <OrderSuccessPage />;
      case 'login':
        return <AuthPages mode="login" />;
      case 'register':
        return <AuthPages mode="register" />;
      case 'forgot':
        return <AuthPages mode="forgot" />;
      case 'profile':
        return <UserProfilePage activeTab="profile" />;
      case 'my-orders':
        return <UserProfilePage activeTab="orders" />;
      case 'wishlist':
        return <UserProfilePage activeTab="wishlist" />;
      case 'admin':
        return <AdminDashboard />;
      case 'contact':
        return <ContactUsPage />;
      case 'about':
        return <AboutUsPage />;
      case 'return-policy':
        return <ReturnPolicyPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      <NotificationToast />
      <Header />
      <div className="flex-1">
        {renderRoutePage()}
      </div>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainAppContent />
    </ShopProvider>
  );
}
