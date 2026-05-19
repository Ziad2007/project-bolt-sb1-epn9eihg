import { useEffect, useState, useRef } from 'react';
import { Heart, ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [visible, setVisible] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    supabase.from('products').select('*, categories(*)').eq('is_featured', true).order('created_at', { ascending: false })
      .then(({ data }) => { if (data) setProducts(data as Product[]); });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="featured" ref={ref} className="py-28 bg-[#faf9f7]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`flex items-end justify-between mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-black/20" />
              <p className="text-[11px] tracking-[0.5em] uppercase text-black/30">Curated Selection</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-light tracking-wider">Featured Pieces</h2>
          </div>
          <a href="#new-collection"
            className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-black/40 hover:text-black hover:gap-3 transition-all duration-500">
            View All <ArrowRight size={14} strokeWidth={1.5} />
          </a>
        </div>

        {/* Editorial layout */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8">
          {products.slice(0, 4).map((product, i) => {
            const isLarge = i === 0;
            const isReversed = i === 2;
            return (
              <div key={product.id}
                className={`group ${isLarge ? 'col-span-12 lg:col-span-7' : 'col-span-12 sm:col-span-6 lg:col-span-5'} ${
                  i === 1 ? 'lg:col-start-8' : ''
                } ${isReversed ? 'lg:col-span-5 lg:col-start-1' : ''} ${i === 3 ? 'lg:col-start-7' : ''}
                transition-all duration-1000`}
                style={{ transitionDelay: `${i * 150}ms` }}>
                <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${(i + 1) * 150}ms` }}>

                  {/* Image */}
                  <div className="relative overflow-hidden bg-[#f0eeeb] cursor-pointer"
                    style={{ aspectRatio: isLarge ? '4/3' : '3/4' }}
                    onClick={() => { window.location.hash = `product-${product.slug}`; }}>
                    <img src={product.image_url} alt={product.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Quick add bar */}
                    <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <button onClick={() => addToCart(product, product.sizes[0] || '', product.colors[0] || '')}
                        className="w-full bg-black text-white py-4 text-[11px] tracking-[0.25em] uppercase flex items-center justify-center gap-2.5 hover:bg-black/90 transition-colors">
                        <ShoppingBag size={14} strokeWidth={1.5} /> Add to Bag
                      </button>
                    </div>

                    {/* Wishlist */}
                    <button onClick={() => toggleWishlist(product)}
                      className="absolute top-5 right-5 w-10 h-10 bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black hover:text-white shadow-sm">
                      <Heart size={16} strokeWidth={1.5} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="mt-6 flex items-start justify-between">
                    <div>
                      <p className="text-[10px] tracking-[0.3em] uppercase text-black/30">{product.categories?.name}</p>
                      <h3 className="text-lg font-light tracking-wider mt-1.5">{product.name}</h3>
                      <div className="flex items-center gap-2.5 mt-2">
                        <span className="text-[15px]">${product.price.toLocaleString()}</span>
                        {product.original_price && (
                          <span className="text-[12px] text-black/30 line-through">${product.original_price.toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star size={10} className="text-black fill-black" />
                      <span className="text-[11px] text-black/40">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
