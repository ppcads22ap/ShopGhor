import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Sparkles, Tag, ShieldCheck, ChevronRight, 
  ChevronLeft, Star, ShoppingBag, Truck, Gift, Send, Zap
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { products, categories, navigateTo, showToast } = useShop();

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Festive Eid & Traditional Collection 2026",
      subtitle: "Handcrafted Kabli Panjabi, Dhakai Jamdani Saree & Designer Wear",
      tag: "SPECIAL EID OFFER",
      discount: "UP TO 40% OFF",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=80",
      bgGradient: "from-emerald-900 via-teal-900 to-slate-900",
      ctaText: "Shop Eid Collection",
      targetCategory: "fashion-clothing"
    },
    {
      title: "Official 5G Smartphones & Smart Gadgets",
      subtitle: "100% Genuine Brand Warranty | EMI & Cash on Delivery Available",
      tag: "TECH FESTIVAL",
      discount: "SAVE UP TO ৳5,000",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
      bgGradient: "from-blue-950 via-indigo-950 to-slate-900",
      ctaText: "Explore Mobiles",
      targetCategory: "mobiles-gadgets"
    },
    {
      title: "Modern Laptops & Workstation PC Build",
      subtitle: "Asus, HP, Lenovo & Dell with 2-Year Official Brand Warranty",
      tag: "NEW ARRIVALS",
      discount: "FREE GIFT WITH LAPTOP",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
      bgGradient: "from-slate-900 via-slate-800 to-emerald-950",
      ctaText: "Shop Laptops",
      targetCategory: "electronics-laptops"
    }
  ];

  // Auto slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Flash Sale Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filtered product lists
  const flashSaleProducts = products.filter(p => p.isFlashSale).slice(0, 4);
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 8);
  const popularProducts = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);

  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      showToast('Thank you for subscribing! You will receive exclusive BD discount vouchers.', 'success');
      setNewsletterEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 space-y-12 pb-16">
      
      {/* 1. Hero Carousel */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto min-h-[440px] sm:min-h-[500px] flex items-center relative z-10 px-4 sm:px-6 lg:px-8 py-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-spin" />
                <span>{heroSlides[currentSlide].tag}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                {heroSlides[currentSlide].title}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                {heroSlides[currentSlide].subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => navigateTo('shop', { categorySlug: heroSlides[currentSlide].targetCategory })}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-7 py-3.5 rounded-full shadow-lg hover:shadow-orange-600/40 transition-all flex items-center gap-2 text-sm group"
                >
                  <span>{heroSlides[currentSlide].ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="bg-amber-400 text-slate-950 text-xs font-black px-4 py-3 rounded-full shadow-md">
                  {heroSlides[currentSlide].discount}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-4/3 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                <img
                  src={heroSlides[currentSlide].image}
                  alt={heroSlides[currentSlide].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              </div>
            </div>
          </div>

        </div>

        {/* Carousel Navigation Buttons */}
        <button
          onClick={() => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => setCurrentSlide((currentSlide + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? 'w-8 bg-orange-500' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Shop Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Explore Popular Categories
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Find top quality items categorized for effortless shopping in BD
            </p>
          </div>

          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              onClick={() => navigateTo('shop', { categorySlug: cat.slug })}
              className="cursor-pointer group bg-white p-4 rounded-2xl border border-slate-200/80 hover:border-orange-500/50 hover:shadow-lg transition-all text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden mb-3 bg-slate-100 group-hover:scale-105 transition-transform">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-slate-800 text-xs line-clamp-1 group-hover:text-orange-600 transition-colors">
                {cat.name}
              </h3>
              <span className="text-[10px] text-slate-400 mt-0.5">
                {cat.productCount || 0} Items
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Flash Sale Section with Live Countdown */}
      {flashSaleProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-amber-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-400 text-rose-950 flex items-center justify-center font-black">
                  <Zap className="w-6 h-6 fill-rose-950" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                    Flash Sale Deals
                  </h2>
                  <p className="text-xs text-rose-200">
                    Limited time discounts on top-trending products
                  </p>
                </div>
              </div>

              {/* Countdown Timer */}
              <div className="flex items-center gap-2 bg-rose-950/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-rose-700/50 self-start md:self-auto">
                <span className="text-xs text-rose-300 font-semibold uppercase tracking-wider">Ends In:</span>
                <div className="flex items-center gap-1.5 font-mono text-sm font-black text-amber-300">
                  <span className="bg-rose-900 px-2 py-1 rounded-md">{String(timeLeft.hours).padStart(2, '0')}h</span>
                  <span>:</span>
                  <span className="bg-rose-900 px-2 py-1 rounded-md">{String(timeLeft.minutes).padStart(2, '0')}m</span>
                  <span>:</span>
                  <span className="bg-rose-900 px-2 py-1 rounded-md">{String(timeLeft.seconds).padStart(2, '0')}s</span>
                </div>
              </div>
            </div>

            {/* Product Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {flashSaleProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 4. Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" />
              <span>Featured Products</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Handpicked authentic items with official warranty & top rating
            </p>
          </div>

          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            <span>See All Products</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Promotional Middle Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left z-10">
            <span className="bg-orange-600 text-white font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider">
              DELIVERY PROMO
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Free Delivery Across Dhaka!
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Order above ৳3,000 to enjoy free door-to-door delivery inside Dhaka. Cash on delivery & bKash payment accepted.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-6 py-3 rounded-full shadow-md transition-all inline-block mt-2"
            >
              Start Shopping Now
            </button>
          </div>

          <div className="shrink-0 z-10">
            <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700/80 p-6 rounded-2xl text-center">
              <Gift className="w-10 h-10 text-orange-400 mx-auto mb-2" />
              <p className="text-xs text-slate-300 font-medium">Use Coupon Code</p>
              <p className="text-2xl font-black text-orange-400 font-mono tracking-wider my-1">WELCOME10</p>
              <p className="text-[11px] text-slate-400">Get Extra 10% OFF on your 1st Order</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Popular Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Customer Choice / Popular Products
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Top rated and most reviewed items by verified Bangladeshi buyers
            </p>
          </div>

          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            <span>Explore All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {popularProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. Customer Reviews & Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              What Our Customers Say Across BD
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Real reviews from happy shoppers in Dhaka, Chittagong, Sylhet & Rajshahi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-center text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-xs italic leading-relaxed">
                "Ordered a Realme smartphone with bKash payment. Got delivery within 24 hours in Dhanmondi! Product was 100% official sealed box."
              </p>
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">Tanvir Ahmed</span>
                <span className="text-slate-400 text-[11px]">Dhaka</span>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-center text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-xs italic leading-relaxed">
                "The Dhakai Jamdani saree fabric quality exceeded expectations. Gorgeous weaving work and delivered safely to Chittagong via courier!"
              </p>
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">Nusrat Jahan</span>
                <span className="text-slate-400 text-[11px]">Chittagong</span>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-center text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 text-xs italic leading-relaxed">
                "Cash on Delivery worked smoothly. Checked the Asus laptop box before making payment. Highly recommended for genuine BD online shopping."
              </p>
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">Mahfuzur Rahman</span>
                <span className="text-slate-400 text-[11px]">Sylhet</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Newsletter Subscription */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-xl mx-auto space-y-4">
            <span className="bg-orange-500/20 text-orange-400 font-bold text-xs px-3 py-1 rounded-full border border-orange-500/30">
              SUBSCRIBE & SAVE
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Get Exclusive Eid Discounts & Deals
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm">
              Subscribe to AmarBazar newsletter to get instant discount codes and weekly flash sale alerts.
            </p>

            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 bg-slate-800 text-white placeholder-slate-400 px-5 py-3 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 border border-slate-700"
              />
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-7 py-3 rounded-full transition-all flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};
