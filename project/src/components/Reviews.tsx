import { useEffect, useState, useRef } from 'react';
import { Star } from 'lucide-react';
import { supabase, type Review } from '../lib/supabase';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    supabase.from('reviews').select('*').order('created_at', { ascending: false }).limit(6)
      .then(({ data }) => { if (data) setReviews(data as Review[]); });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="reviews" ref={ref} className="py-28 bg-[#faf9f7]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-black/20" />
            <p className="text-[11px] tracking-[0.5em] uppercase text-black/30">What They Say</p>
            <div className="w-8 h-px bg-black/20" />
          </div>
          <h2 className="text-4xl md:text-5xl font-light tracking-wider">Reviews & Testimonials</h2>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={review.id}
              className={`group bg-white p-10 transition-all duration-700 hover:shadow-lg hover:shadow-black/5 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
              {/* Large quote mark */}
              <div className="text-[80px] leading-none font-light text-black/[0.04] select-none mb-2">&ldquo;</div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={12}
                    className={j < review.rating ? 'text-black fill-black' : 'text-black/10'} />
                ))}
              </div>

              {/* Comment */}
              <p className="text-[14px] text-black/60 leading-[1.8] tracking-wide">{review.comment}</p>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-black/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#f0eeeb] flex items-center justify-center">
                  <span className="text-[12px] font-light text-black/40">
                    {review.author_name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-[12px] tracking-[0.15em] font-light">{review.author_name}</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-black/25 mt-0.5">Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
