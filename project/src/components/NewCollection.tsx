import { useEffect, useState, useRef } from 'react';
import { Heart, ShoppingBag, Eye, ArrowRight } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductQuickView from './ProductQuickView';

export default function NewCollection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    supabase.from('products').select('*, categories(*)').eq('is_new', true).order('created_at', { ascending: false })
      .then(({ data }) => { if (data) setProducts(data as Product[]); });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-observe]');
    cards?.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [products]);

  return (
    <section id="new-collection" ref={sectionRef} className="py-28 px-6 lg:px-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-black/20" />
            <p className="text-[11px] tracking-[0.5em] uppercase text-black/30">Just Arrived</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-light tracking-wider">New Collection</h2>
        </div>
        <a href="#featured"
          className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-black/40 hover:text-black hover:gap-3 transition-all duration-500">
          View All <ArrowRight size={14} strokeWidth={1.5} />
        </a>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {products.map((product) => {
          const isVisible = visibleItems.has(product.id);
          return (
            <div key={product.id} id={product.id} data-observe
              className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              {/* Image container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f3f0] cursor-pointer"
                onClick={() => { window.location.hash = `product-${product.slug}`; }}>
                <img src={product.image_url} alt={product.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-[0.95]" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Action buttons */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <button onClick={(e) => { e.stopPropagation(); addToCart(product, product.sizes[0] || '', product.colors[0] || ''); }}
                    className="bg-white/95 backdrop-blur-sm text-black w-11 h-11 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 shadow-sm">
                    <ShoppingBag size={15} strokeWidth={1.5} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product); }}
                    className="bg-white/95 backdrop-blur-sm text-black w-11 h-11 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 shadow-sm">
                    <Eye size={15} strokeWidth={1.5} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                    className={`w-11 h-11 flex items-center justify-center transition-all duration-300 shadow-sm ${
                      isInWishlist(product.id)
                        ? 'bg-black text-white'
                        : 'bg-white/95 backdrop-blur-sm text-black hover:bg-black hover:text-white'
                    }`}>
                    <Heart size={15} strokeWidth={1.5} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.is_new && (
                    <span className="bg-black text-white text-[9px] tracking-[0.2em] uppercase px-3 py-1.5">New</span>
                  )}
                  {product.original_price && (
                    <span className="bg-white/90 backdrop-blur-sm text-black text-[9px] tracking-[0.2em] uppercase px-3 py-1.5">Sale</span>
                  )}
                </div>
              </div>

              {/* Product info */}
              <div className="mt-5 space-y-2">
                <p className="text-[10px] tracking-[0.3em] uppercase text-black/30">{product.categories?.name}</p>
                <h3 className="text-[15px] font-light tracking-wider">{product.name}</h3>
                <div className="flex items-center gap-2.5">
                  <span className="text-[14px] font-light">${product.price.toLocaleString()}</span>
                  {product.original_price && (
                    <span className="text-[12px] text-black/30 line-through">${product.original_price.toLocaleString()}</span>
                  )}
                </div>
                {/* Color swatches */}
                {product.colors.length > 0 && (
                  <div className="flex items-center gap-1.5 pt-1">
                    {product.colors.slice(0, 4).map(color => (
                      <div key={color} className="w-3 h-3 rounded-full border border-black/10 bg-gray-200"
                        title={color} />
                    ))}
                    {product.colors.length > 4 && (
                      <span className="text-[9px] text-black/30 ml-1">+{product.colors.length - 4}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {quickViewProduct && (
        <ProductQuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </section>
  );
}
