import React, { useState, useEffect } from 'react';
import { 
  Star, Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, 
  Minus, Plus, Check, MessageSquare, Send, Sparkles, AlertCircle 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { api } from '../services/api';
import { Product } from '../types';

export const ProductDetailPage: React.FC = () => {
  const { 
    selectedProductId, 
    products, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateTo, 
    showToast,
    refreshProducts
  } = useShop();

  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Review Form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const product = products.find(p => p.id === selectedProductId) || products[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImageIndex(0);
    setQuantity(1);
  }, [selectedProductId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-800">Product Not Found</h2>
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

  const isWishlisted = isInWishlist(product.id);
  const displayPrice = product.discountPrice || product.price;
  const originalPrice = product.discountPrice ? product.price : null;
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
    : null;

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      showToast('Please fill out your name and review comment', 'error');
      return;
    }

    try {
      setSubmittingReview(true);
      await api.addProductReview(product.id, {
        userName: reviewerName,
        rating: reviewRating,
        comment: reviewComment
      });
      await refreshProducts();
      showToast('Thank you for your review! It has been published.', 'success');
      setReviewerName('');
      setReviewComment('');
      setReviewRating(5);
    } catch (err) {
      showToast('Failed to submit review', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigateTo('checkout');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <span className="cursor-pointer hover:text-emerald-700" onClick={() => navigateTo('home')}>Home</span>
        <span>/</span>
        <span className="cursor-pointer hover:text-emerald-700" onClick={() => navigateTo('shop')}>Shop</span>
        <span>/</span>
        <span className="text-slate-800 font-bold truncate max-w-xs">{product.title}</span>
      </div>

      {/* Main Product Display Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Images Gallery */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Main Selected Image */}
          <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 group">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {discountPercent && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Image Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImageIndex === idx ? 'border-emerald-600 scale-105 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right: Product Info & Buy Controls */}
        <div className="lg:col-span-6 space-y-5">
          
          <div>
            <div className="flex items-center gap-2 text-xs font-bold mb-2">
              <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-md">
                {product.category}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-600 font-semibold">{product.brand}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400 font-mono text-[11px]">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {product.title}
            </h1>

            {/* Rating summary */}
            <div className="flex items-center gap-3 mt-3 text-xs">
              <div className="flex items-center text-amber-400 gap-1">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-extrabold text-slate-800">{product.rating}</span>
              </div>
              <span className="text-slate-400">|</span>
              <span className="text-slate-600 font-medium">
                {product.reviewCount} Verified Customer Reviews
              </span>
              <span className="text-slate-400">|</span>
              <span className={`font-bold ${product.stock > 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} items)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-baseline gap-3">
            <span className="text-3xl font-black text-slate-900">
              ৳{displayPrice.toLocaleString()}
            </span>
            {originalPrice && (
              <span className="text-sm font-semibold text-slate-400 line-through">
                ৳{originalPrice.toLocaleString()}
              </span>
            )}
            {originalPrice && (
              <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md ml-auto">
                You Save ৳{(originalPrice - displayPrice).toLocaleString()}
              </span>
            )}
          </div>

          {/* Short Description */}
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Quantity Controls & Action Buttons */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Quantity:</span>
              <div className="flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden shadow-xs">
                <button
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="p-2 hover:bg-slate-100 text-slate-600 disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  disabled={quantity >= product.stock}
                  onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                  className="p-2 hover:bg-slate-100 text-slate-600 disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                disabled={product.stock <= 0}
                onClick={() => addToCart(product, quantity)}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 px-6 rounded-2xl shadow-md hover:shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart</span>
              </button>

              <button
                disabled={product.stock <= 0}
                onClick={handleBuyNow}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 px-6 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Buy Now (Fast Checkout)</span>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-center shrink-0 ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
              </button>
            </div>
          </div>

          {/* Delivery & Warranty Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl">
              <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Fast 24-48h Delivery in Dhaka</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Authentic Product</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Section: Description, Specifications, Reviews */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        
        {/* Tab Headers */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            onClick={() => setActiveTab('desc')}
            className={`py-4 px-6 border-b-2 transition-all ${
              activeTab === 'desc' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent hover:text-slate-900'
            }`}
          >
            Product Overview
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`py-4 px-6 border-b-2 transition-all ${
              activeTab === 'specs' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent hover:text-slate-900'
            }`}
          >
            Specifications ({product.specifications?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-4 px-6 border-b-2 transition-all ${
              activeTab === 'reviews' ? 'border-emerald-600 text-emerald-700 bg-white' : 'border-transparent hover:text-slate-900'
            }`}
          >
            Customer Reviews ({product.reviewCount})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 text-xs text-slate-700 leading-relaxed">
          
          {/* Tab 1: Overview */}
          {activeTab === 'desc' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="font-extrabold text-slate-900 text-sm">Detailed Description</h3>
              <p className="whitespace-pre-line text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {/* Tab 2: Specs Table */}
          {activeTab === 'specs' && (
            <div className="max-w-2xl space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Technical Specifications</h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {product.specifications && product.specifications.length > 0 ? (
                  product.specifications.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-3 p-3 text-xs">
                      <span className="font-bold text-slate-800 bg-slate-50/50 -m-3 p-3 border-r border-slate-100">
                        {spec.key}
                      </span>
                      <span className="col-span-2 text-slate-600 pl-4">{spec.value}</span>
                    </div>
                  ))
                ) : (
                  <p className="p-4 text-slate-400 italic">Standard manufacturer specifications apply.</p>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Reviews & Write Review */}
          {activeTab === 'reviews' && (
            <div className="space-y-8 max-w-3xl">
              
              {/* Existing Reviews List */}
              <div className="space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm">Ratings & Reviews</h3>

                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-3">
                    {product.reviews.map(rev => (
                      <div key={rev.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{rev.userName}</span>
                          <span className="text-[10px] text-slate-400">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center text-amber-400 gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-300'}`}
                            />
                          ))}
                        </div>
                        <p className="text-slate-600 text-xs">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 italic">No reviews yet. Be the first to share your experience!</p>
                )}
              </div>

              {/* Submit Review Form */}
              <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-4">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Write a Product Review
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="e.g. Anisur Rahman"
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Rating</label>
                    <div className="flex items-center gap-2 bg-white p-2 border border-slate-200 rounded-xl">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-1"
                        >
                          <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Your Detailed Review</label>
                  <textarea
                    required
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share details about the build quality, performance, and packaging..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Review</span>
                </button>
              </form>

            </div>
          )}

        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Related Products in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
