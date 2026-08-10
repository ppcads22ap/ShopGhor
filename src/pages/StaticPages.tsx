import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Send, ShieldCheck, 
  RotateCcw, FileText, CheckCircle, Info 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ContactUsPage: React.FC = () => {
  const { websiteSettings, showToast } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Thank you! Your message has been received by AmarBazar support team.', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full uppercase">
          CUSTOMER SUPPORT
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Contact AmarBazar Bangladesh</h1>
        <p className="text-xs text-slate-500">
          Have questions about your order, delivery timeline, or bulk inquiries? We are here to help you 24/7!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Customer Hotline</h3>
                <p className="text-xs font-mono font-bold text-emerald-800 mt-1">{websiteSettings.hotline}</p>
                <p className="text-[11px] text-slate-400">Available 9:00 AM - 10:00 PM (Daily)</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Email Support</h3>
                <p className="text-xs font-mono text-slate-800 mt-1">{websiteSettings.email}</p>
                <p className="text-[11px] text-slate-400">Response within 2-4 business hours</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Head Office Address</h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1">{websiteSettings.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <h2 className="font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-3">
            Send Us a Message
          </h2>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="font-extrabold text-emerald-950 text-base">Message Received!</h3>
              <p className="text-xs text-emerald-800">
                Thank you, {name}. Our customer support executive will review your inquiry and get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tanvir Hossain"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Order Tracking Inquiry or Product Bulk Availability"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Detailed Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your query in detail..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 px-8 rounded-2xl shadow-md transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};

export const AboutUsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full uppercase">
          OUR MISSION & STORY
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">About AmarBazar Bangladesh</h1>

        <p>
          Founded in Dhaka, <strong>AmarBazar</strong> is Bangladesh's premier, next-generation online e-commerce platform built to provide 100% authentic products, fast nationwide delivery, and hassle-free Cash on Delivery and Mobile Financial Services (bKash, Nagad, Rocket).
        </p>

        <h3 className="text-lg font-black text-slate-900 pt-2">Why Shop With AmarBazar?</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          <li><strong>100% Authentic Products:</strong> Direct sourcing from brand authorized distributors.</li>
          <li><strong>Rapid Express Shipping:</strong> 24 to 48 hours delivery inside Dhaka metropolitan area.</li>
          <li><strong>Flexible BD Payments:</strong> Pay via Cash on Delivery, bKash, Nagad, Rocket or Debit/Credit Cards.</li>
          <li><strong>Customer First Support:</strong> Dedicated support hotline and 7-day easy replacement guarantee.</li>
        </ul>
      </div>
    </div>
  );
};

export const ReturnPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <div className="flex items-center gap-3 text-emerald-700">
          <RotateCcw className="w-8 h-8" />
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">7-Day Easy Return & Refund Policy</h1>
        </div>

        <p>
          At AmarBazar, we ensure customer satisfaction with our straightforward 7-Day Replacement and Refund Policy across all 64 districts in Bangladesh.
        </p>

        <h3 className="text-lg font-black text-slate-900">Conditions for Return:</h3>
        <ol className="list-decimal list-inside space-y-2 text-slate-600">
          <li>Product received is physically damaged or defective upon unboxing.</li>
          <li>Product received differs from description or specifications listed on website.</li>
          <li>Product must be unused, unwashed, and in its original intact brand packaging with warranty tags.</li>
        </ol>

        <h3 className="text-lg font-black text-slate-900">Refund Processing Timeline:</h3>
        <p className="text-slate-600">
          Once your returned package reaches our central quality checking facility in Dhaka, refunds will be credited back via bKash, Nagad or Bank Transfer within <strong>3-5 business days</strong>.
        </p>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Privacy Policy</h1>
        <p>
          AmarBazar Bangladesh respects your personal data privacy. We collect customer shipping addresses, phone numbers, and email addresses solely for processing order deliveries, sending shipment tracking notifications, and providing customer support.
        </p>
        <p>
          We never share or sell customer data to third-party advertisers. All transaction details are processed securely.
        </p>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Terms & Conditions</h1>
        <p>
          By accessing and placing orders on AmarBazar, you agree to comply with our store terms and purchasing guidelines. Prices listed are in Bangladeshi Taka (৳ BDT) and subject to promotional updates.
        </p>
      </div>
    </div>
  );
};
