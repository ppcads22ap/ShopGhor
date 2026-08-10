import React from 'react';
import { Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateTo, addToCart, toggleWishlist, isInWishlist, cart } = useShop();

  const isWishlisted = isInWishlist(product.id);
  const inCartItem = cart.find(item => item.product.id === product.id);

  const displayPrice = product.discountPrice || product.price;
  const originalPrice = product.discountPrice ? product.price : null;
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
    : null;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-orange-500/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-center pointer-events-none">
        {discountPercent ? (
          <span className="bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            -{discountPercent}% OFF
          </span>
        ) : (
          <span />
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
            isWishlisted
              ? 'bg-rose-50 text-rose-600 border border-rose-200'
              : 'bg-white/90 backdrop-blur-md text-slate-500 hover:text-rose-600 hover:bg-white'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>
      </div>

      {/* Image Container */}
      <div
        onClick={() => navigateTo('product', { productId: product.id })}
        className="cursor-pointer relative pt-[80%] bg-slate-50 overflow-hidden"
      >
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-rose-600 text-white font-semibold text-xs px-3 py-1.5 rounded-full uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Details Container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
            <span className="font-medium text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md">
              {product.category}
            </span>
            <span className="font-semibold text-slate-400">{product.brand}</span>
          </div>

          <h3
            onClick={() => navigateTo('product', { productId: product.id })}
            className="cursor-pointer font-semibold text-slate-800 hover:text-orange-600 text-sm line-clamp-2 leading-snug transition-colors mb-2"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3 text-xs">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="font-bold text-slate-700 ml-1">{product.rating}</span>
            </div>
            <span className="text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-slate-900">
                ৳{displayPrice.toLocaleString()}
              </span>
              {originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ৳{originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-500 font-medium block">
              {product.stock > 0 ? `Stock: ${product.stock}` : 'Stock Out'}
            </span>
          </div>

          <button
            disabled={product.stock <= 0}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className={`p-2.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold ${
              product.stock <= 0
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : inCartItem
                ? 'bg-orange-100 text-orange-900 hover:bg-orange-200/80'
                : 'bg-orange-600 hover:bg-orange-700 text-white shadow-md hover:shadow-orange-600/30'
            }`}
            title="Add to Cart"
          >
            {inCartItem ? (
              <>
                <Check className="w-4 h-4 text-orange-700" />
                <span>In Cart ({inCartItem.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
