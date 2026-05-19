export default function BrandMarquee() {
  const words = ['Timeless Elegance', 'Contemporary Design', 'Italian Craftsmanship', 'Sustainable Luxury', 'Modern Silhouettes', 'Artisan Details'];

  return (
    <section className="py-10 border-y border-black/[0.04] overflow-hidden bg-white">
      <div className="flex animate-[marquee_30s_linear_infinite]">
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span key={i} className="flex items-center gap-8 mx-8 flex-shrink-0">
            <span className="text-[11px] tracking-[0.4em] uppercase text-black/15 whitespace-nowrap font-light">
              {word}
            </span>
            <span className="w-1.5 h-1.5 bg-black/10 rounded-full flex-shrink-0" />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
