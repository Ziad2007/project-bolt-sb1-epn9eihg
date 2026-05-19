import { useState } from 'react';
import { X, Heart, ShoppingBag, Star, Minus, Plus } from 'lucide-react';
import { type Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductQuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-[fadeIn_0.3s_ease-out]" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto animate-[scaleIn_0.4s_ease-out] shadow-2xl"
          onClick={e => e.stopPropagation()}>
          <button onClick={onClose}
            className="absolute top-5 right-5 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm flex items-center justify-center text-black/30 hover:text-black transition-colors">
            <X size={18} strokeWidth={1.5} />
          </button>

          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="aspect-[3/4] md:aspect-auto bg-[#f5f3f0]">
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {/* Details */}
            <div className="p-8 md:p-10 lg:p-12 flex flex-col">
              <p className="text-[10px] tracking-[0.4em] uppercase text-black/25 mb-3">
                {product.categories?.name || 'Fashion'}
              </p>
              <h2 className="text-2xl md:text-3xl font-light tracking-wider">{product.name}</h2>

              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} className={i < Math.round(product.rating) ? 'text-black fill-black' : 'text-black/10'} />
                  ))}
                </div>
                <span className="text-[10px] text-black/25 tracking-wider">({product.review_count})</span>
              </div>

              <div className="flex items-center gap-3 mt-5">
                <span className="text-xl font-light">${product.price.toLocaleString()}</span>
                {product.original_price && (
                  <span className="text-sm text-black/25 line-through">${product.original_price.toLocaleString()}</span>
                )}
              </div>

              <p className="text-[13px] text-black/40 leading-[1.8] tracking-wide mt-6">{product.description}</p>

              {/* Sizes */}
              {product.sizes.length > 0 && (
                <div className="mt-8">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-black/30 mb-3">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button key={size} onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2.5 text-[11px] tracking-wider border transition-all duration-300 ${
                          selectedSize === size ? 'border-black bg-black text-white' : 'border-black/10 hover:border-black/30'
                        }`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors */}
              {product.colors.length > 0 && (
                <div className="mt-6">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-black/30 mb-3">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map(color => (
                      <button key={color} onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2.5 text-[11px] tracking-wider border transition-all duration-300 ${
                          selectedColor === color ? 'border-black bg-black text-white' : 'border-black/10 hover:border-black/30'
                        }`}>
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mt-6">
                <p className="text-[10px] tracking-[0.3em] uppercase text-black/30 mb-3">Quantity</p>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-9 h-9 border border-black/10 flex items-center justify-center hover:border-black/30 transition-colors">
                    <Minus size={12} strokeWidth={1.5} />
                  </button>
                  <span className="text-[13px] w-6 text-center tracking-wider">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)}
                    className="w-9 h-9 border border-black/10 flex items-center justify-center hover:border-black/30 transition-colors">
                    <Plus size={12} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-10">
                <button onClick={() => { addToCart(product, selectedSize, selectedColor, quantity); onClose(); }}
                  className="flex-1 bg-black text-white py-4 text-[11px] tracking-[0.25em] uppercase flex items-center justify-center gap-2.5 hover:bg-black/90 transition-colors duration-300">
                  <ShoppingBag size={14} strokeWidth={1.5} />
                  Add to Bag
                </button>
                <button onClick={() => toggleWishlist(product)}
                  className={`w-14 border flex items-center justify-center transition-all duration-300 ${
                    isInWishlist(product.id) ? 'bg-black text-white border-black' : 'border-black/10 hover:border-black/30'
                  }`}>
                  <Heart size={16} strokeWidth={1.5} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
