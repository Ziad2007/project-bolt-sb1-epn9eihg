import { useEffect, useState } from 'react';
import { Star, Heart, ShoppingBag, Minus, Plus, ArrowLeft, Truck, RotateCcw, Shield, ChevronRight } from 'lucide-react';
import { supabase, type Product, type Review } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductDetail({ slug, onBack }: { slug: string; onBack: () => void }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    setImageLoaded(false);
    supabase.from('products').select('*, categories(*)').eq('slug', slug).maybeSingle()
      .then(({ data }) => {
        if (data) {
          setProduct(data as Product);
          setSelectedSize(data.sizes[0] || '');
          setSelectedColor(data.colors[0] || '');
          setActiveImage(0);
        }
      });
  }, [slug]);

  useEffect(() => {
    if (product) {
      supabase.from('reviews').select('*').eq('product_id', product.id).order('created_at', { ascending: false })
        .then(({ data }) => { if (data) setReviews(data as Review[]); });
    }
  }, [product]);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border border-black/10 border-t-black rounded-full animate-spin" />
        <p className="text-[11px] tracking-[0.3em] uppercase text-black/25">Loading</p>
      </div>
    </div>
  );

  const allImages = [product.image_url, ...product.gallery_urls].filter(Boolean);

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-black/25 mb-10">
          <button onClick={onBack} className="hover:text-black transition-colors flex items-center gap-1">
            <ArrowLeft size={12} strokeWidth={1.5} /> Home
          </button>
          <ChevronRight size={10} strokeWidth={1.5} />
          <span>{product.categories?.name}</span>
          <ChevronRight size={10} strokeWidth={1.5} />
          <span className="text-black/60">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] bg-[#f5f3f0] overflow-hidden relative">
              <img src={allImages[activeImage]} alt={product.name}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover transition-all duration-700 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`} />
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-3 mt-4">
                {allImages.map((img, i) => (
                  <button key={i} onClick={() => { setActiveImage(i); setImageLoaded(false); }}
                    className={`w-16 h-20 bg-[#f5f3f0] overflow-hidden transition-all duration-300 ${
                      activeImage === i ? 'ring-1 ring-black' : 'ring-1 ring-transparent hover:ring-black/20'
                    }`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:py-4">
            <p className="text-[10px] tracking-[0.4em] uppercase text-black/25 mb-3">
              {product.categories?.name || 'Fashion'}
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-wider">{product.name}</h1>

            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} className={i < Math.round(product.rating) ? 'text-black fill-black' : 'text-black/10'} />
                ))}
              </div>
              <span className="text-[10px] text-black/25 tracking-wider">({product.review_count} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <span className="text-2xl font-light">${product.price.toLocaleString()}</span>
              {product.original_price && (
                <>
                  <span className="text-base text-black/25 line-through">${product.original_price.toLocaleString()}</span>
                  <span className="text-[10px] tracking-[0.2em] uppercase bg-black/5 px-2.5 py-1 text-black/40">
                    Save ${((product.original_price - product.price)).toLocaleString()}
                  </span>
                </>
              )}
            </div>

            <p className="text-[13px] text-black/40 leading-[1.8] tracking-wide mt-6">{product.description}</p>

            {/* Divider */}
            <div className="w-full h-px bg-black/[0.04] my-8" />

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-black/30">Size</p>
                  <button className="text-[10px] tracking-[0.2em] uppercase text-black/20 hover:text-black underline underline-offset-4 transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button key={size} onClick={() => setSelectedSize(size)}
                      className={`px-5 py-3 text-[11px] tracking-wider border transition-all duration-300 ${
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
                <p className="text-[10px] tracking-[0.3em] uppercase text-black/30 mb-3">
                  Color: <span className="text-black/60">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button key={color} onClick={() => setSelectedColor(color)}
                      className={`px-5 py-3 text-[11px] tracking-wider border transition-all duration-300 ${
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
                  className="w-10 h-10 border border-black/10 flex items-center justify-center hover:border-black/30 transition-colors">
                  <Minus size={12} strokeWidth={1.5} />
                </button>
                <span className="text-[13px] w-8 text-center tracking-wider">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 border border-black/10 flex items-center justify-center hover:border-black/30 transition-colors">
                  <Plus size={12} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-10">
              <button onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
                className="flex-1 bg-black text-white py-4.5 text-[11px] tracking-[0.25em] uppercase flex items-center justify-center gap-2.5 hover:bg-black/90 transition-colors duration-300">
                <ShoppingBag size={14} strokeWidth={1.5} />
                Add to Bag
              </button>
              <button onClick={() => toggleWishlist(product)}
                className={`w-16 border flex items-center justify-center transition-all duration-300 ${
                  isInWishlist(product.id) ? 'bg-black text-white border-black' : 'border-black/10 hover:border-black/30'
                }`}>
                <Heart size={18} strokeWidth={1.5} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-black/[0.04]">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'On orders over $500' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '30-day return policy' },
                { icon: Shield, label: 'Authenticity', sub: 'Guaranteed genuine' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={18} strokeWidth={1.5} className="mx-auto text-black/20 mb-2.5" />
                  <p className="text-[10px] tracking-[0.2em] uppercase text-black/40">{label}</p>
                  <p className="text-[9px] text-black/20 mt-1">{sub}</p>
                </div>
              ))}
            </div>

            {/* Reviews */}
            {reviews.length > 0 && (
              <div className="mt-10 pt-10 border-t border-black/[0.04]">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-[11px] tracking-[0.3em] uppercase text-black/40">Customer Reviews</h3>
                  <span className="text-[10px] text-black/20 tracking-wider">{reviews.length} reviews</span>
                </div>
                <div className="space-y-8">
                  {reviews.map(review => (
                    <div key={review.id} className="pb-8 border-b border-black/[0.03] last:border-0 last:pb-0">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-[#f5f3f0] flex items-center justify-center">
                          <span className="text-[10px] text-black/30">{review.author_name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-[12px] tracking-wider">{review.author_name}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={9} className={i < review.rating ? 'text-black fill-black' : 'text-black/10'} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-[13px] text-black/40 leading-[1.8] tracking-wide mt-4">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
