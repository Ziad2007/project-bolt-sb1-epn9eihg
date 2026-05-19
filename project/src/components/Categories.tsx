import { useEffect, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabase, type Category } from '../lib/supabase';

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    supabase.from('categories').select('*').order('name')
      .then(({ data }) => { if (data) setCategories(data as Category[]); });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="categories" ref={ref} className="py-28 px-6 lg:px-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-8 h-px bg-black/20" />
          <p className="text-[11px] tracking-[0.5em] uppercase text-black/30">Explore</p>
          <div className="w-8 h-px bg-black/20" />
        </div>
        <h2 className="text-4xl md:text-5xl font-light tracking-wider">Categories</h2>
      </div>

      {/* Grid with varying heights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat, i) => {
          const isTall = i === 0 || i === 4;
          return (
            <a key={cat.id} href="#new-collection"
              className={`group relative overflow-hidden bg-[#f0eeeb] ${
                isTall ? 'aspect-[3/4]' : 'aspect-[4/3]'
              } transition-all duration-1000`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <div className={`w-full h-full transition-all duration-1000 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
                <img src={cat.image_url} alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                  <p className="text-white/40 text-[10px] tracking-[0.4em] uppercase mb-2">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-white text-2xl lg:text-3xl font-light tracking-wider">{cat.name}</h3>
                  <p className="text-white/50 text-xs tracking-wider mt-2 line-clamp-2 leading-relaxed">{cat.description}</p>
                  <div className="flex items-center gap-2 mt-5 text-white/70 text-[10px] tracking-[0.3em] uppercase group-hover:text-white group-hover:gap-3 transition-all duration-500">
                    Shop Now <ArrowRight size={12} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16">
                  <div className="absolute top-4 right-4 w-6 h-px bg-white/20 group-hover:w-8 group-hover:bg-white/40 transition-all duration-500" />
                  <div className="absolute top-4 right-4 w-px h-6 bg-white/20 group-hover:h-8 group-hover:bg-white/40 transition-all duration-500" />
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
