import React, { useState } from 'react';
import { 
  User, Lock, Mail, Phone, MapPin, ShieldCheck, 
  ArrowRight, Key, Sparkles 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export const AuthPages: React.FC<{ mode?: 'login' | 'register' | 'forgot' }> = ({ mode = 'login' }) => {
  const { loginUser, navigateTo, showToast } = useShop();

  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>(mode);
  const [loading, setLoading] = useState(false);

  // Form Fields
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [postalCode, setPostalCode] = useState('1212');

  const fillAdminDemo = () => {
    setUsernameOrEmail('RAHULADMIN');
    setPassword('123456');
    showToast('Filled Admin Credentials (RAHULADMIN / 123456)', 'info');
  };

  const fillCustomerDemo = () => {
    setUsernameOrEmail('anis@example.com');
    setPassword('123456');
    showToast('Filled Customer Credentials (anis@example.com / 123456)', 'info');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameOrEmail || !password) {
      showToast('Please enter both username/email and password', 'error');
      return;
    }

    try {
      setLoading(true);
      const res = await api.login(usernameOrEmail, password);
      loginUser(res.user, res.token);

      if (res.user.role === 'admin') {
        navigateTo('admin');
      } else {
        navigateTo('home');
      }
    } catch (err: any) {
      showToast(err.message || 'Login failed. Please check credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !password) {
      showToast('Please fill out all required fields', 'error');
      return;
    }

    try {
      setLoading(true);
      const res = await api.register({
        fullName,
        email,
        phone,
        password,
        address,
        city,
        district,
        postalCode
      });
      loginUser(res.user, res.token);
      showToast('Registration successful! Welcome to AmarBazar.', 'success');
      navigateTo('home');
    } catch (err: any) {
      showToast(err.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Password reset instructions have been sent to your email / phone.', 'success');
    setAuthMode('login');
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl max-w-md w-full space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            {authMode === 'login' ? <Lock className="w-6 h-6" /> : authMode === 'register' ? <User className="w-6 h-6" /> : <Key className="w-6 h-6" />}
          </div>

          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {authMode === 'login' && 'Sign In to AmarBazar'}
            {authMode === 'register' && 'Create New Customer Account'}
            {authMode === 'forgot' && 'Reset Your Password'}
          </h1>

          <p className="text-xs text-slate-500">
            {authMode === 'login' && 'Access your order history, wishlist and profile'}
            {authMode === 'register' && 'Join Bangladesh\'s trusted online shopping community'}
            {authMode === 'forgot' && 'Enter your email or phone number to receive a reset link'}
          </p>
        </div>

        {/* Demo Quick Fill Buttons for Admin & Customer */}
        {authMode === 'login' && (
          <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl space-y-2 text-xs">
            <p className="font-bold text-amber-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Quick Demo Credentials:</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={fillAdminDemo}
                className="bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold p-2 rounded-xl text-[11px] flex items-center justify-center gap-1"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Fill Admin Login</span>
              </button>
              <button
                type="button"
                onClick={fillCustomerDemo}
                className="bg-slate-200 hover:bg-slate-300 text-slate-900 font-bold p-2 rounded-xl text-[11px] flex items-center justify-center gap-1"
              >
                <User className="w-3.5 h-3.5" />
                <span>Fill Customer</span>
              </button>
            </div>
          </div>
        )}

        {/* LOGIN FORM */}
        {authMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Email / Phone / Admin Username *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={usernameOrEmail}
                  onChange={(e) => setUsernameOrEmail(e.target.value)}
                  placeholder="RAHULADMIN or email@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pl-10 text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-bold text-slate-700">Password *</label>
                <button
                  type="button"
                  onClick={() => setAuthMode('forgot')}
                  className="text-[11px] font-bold text-emerald-700 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pl-10 text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-xs"
            >
              <span>{loading ? 'Logging in...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2 text-slate-500">
              <span>Don't have an account? </span>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className="font-bold text-emerald-700 hover:underline"
              >
                Register Now
              </button>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {authMode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Anisur Rahman"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@domain.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Phone (BD) *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01711000000"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Password *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House, Road, Block, Area"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">District</label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-xs mt-2"
            >
              <span>{loading ? 'Creating Account...' : 'Complete Registration'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2 text-slate-500">
              <span>Already registered? </span>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className="font-bold text-emerald-700 hover:underline"
              >
                Sign In Here
              </button>
            </div>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {authMode === 'forgot' && (
          <form onSubmit={handleForgotSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Registered Email or Phone *</label>
              <input
                type="text"
                required
                placeholder="Enter your email address or mobile number"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow-md transition-all text-xs"
            >
              Send Password Reset Instructions
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className="font-bold text-slate-600 hover:text-slate-900"
              >
                Back to Sign In
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
