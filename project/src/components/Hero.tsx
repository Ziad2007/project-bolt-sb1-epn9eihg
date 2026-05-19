import { useEffect, useState, useRef } from 'react';
import { Play } from 'lucide-react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => { setLoaded(true); }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section ref={heroRef} onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background with parallax */}
      <div className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px) scale(1.1)` }}>
        <img
          src="https://images.pexels.com/photos/581087/pexels-photo-581087.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Fashion model"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Cinematic gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {/* Decorative lines */}
      <div className={`absolute top-0 left-1/4 w-px h-full bg-white/5 transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute top-0 right-1/4 w-px h-full bg-white/5 transition-all duration-1000 delay-300 ${loaded ? 'opacity-100' : 'opacity-0'}`} />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-6 lg:px-20">
        <div className="max-w-2xl">
          <div className={`transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-white/40" />
              <p className="text-white/50 text-[11px] tracking-[0.5em] uppercase font-light">
                Spring / Summer 2026
              </p>
            </div>
          </div>

          <h1 className={`text-white text-5xl md:text-7xl lg:text-[5.5rem] font-extralight tracking-wider leading-[1.05] transition-all duration-1000 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Redefining<br />
            <span className="italic font-light">Modern</span><br />
            Fashion
          </h1>

          <p className={`text-white/40 text-sm md:text-base tracking-[0.15em] mt-8 max-w-md leading-relaxed transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Where timeless elegance meets contemporary design. Discover pieces crafted for those who define style.
          </p>

          <div className={`flex items-center gap-5 mt-12 transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a href="#new-collection"
              className="group relative inline-flex items-center bg-white text-black px-10 py-4 text-[11px] tracking-[0.3em] uppercase overflow-hidden transition-all duration-500 hover:bg-transparent hover:text-white border border-white">
              <span className="relative z-10 transition-colors duration-500 group-hover:text-white">Shop Collection</span>
              <div className="absolute inset-0 bg-black transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </a>

            <button className="group flex items-center gap-3 text-white/60 hover:text-white transition-colors duration-500">
              <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-white/60 group-hover:bg-white/5 transition-all duration-500">
                <Play size={14} className="ml-0.5" fill="currentColor" />
              </div>
              <span className="text-[11px] tracking-[0.3em] uppercase">Watch Film</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right side floating stats */}
      <div className={`absolute right-8 lg:right-20 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-8 transition-all duration-1000 delay-1000 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
        <div className="text-right">
          <p className="text-white text-3xl font-extralight tracking-wider">250+</p>
          <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mt-1">New Arrivals</p>
        </div>
        <div className="w-8 h-px bg-white/20" />
        <div className="text-right">
          <p className="text-white text-3xl font-extralight tracking-wider">48</p>
          <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mt-1">Countries</p>
        </div>
        <div className="w-8 h-px bg-white/20" />
        <div className="text-right">
          <p className="text-white text-3xl font-extralight tracking-wider">12K</p>
          <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mt-1">Happy Clients</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase">Scroll</p>
        <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-[scrollBounce_2s_infinite]" />
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
