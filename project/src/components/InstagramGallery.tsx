import { Instagram, Heart } from 'lucide-react';

const instagramImages = [
  { url: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', likes: '2.4K' },
  { url: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', likes: '1.8K' },
  { url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400', likes: '3.1K' },
  { url: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=400', likes: '956' },
  { url: 'https://images.pexels.com/photos/2954720/pexels-photo-2954720.jpeg?auto=compress&cs=tinysrgb&w=400', likes: '1.2K' },
  { url: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400', likes: '2.7K' },
];

export default function InstagramGallery() {
  return (
    <section className="py-28">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-8 h-px bg-black/20" />
          <Instagram size={16} className="text-black/30" strokeWidth={1.5} />
          <div className="w-8 h-px bg-black/20" />
        </div>
        <h2 className="text-4xl md:text-5xl font-light tracking-wider">@veloura</h2>
        <p className="text-[12px] tracking-[0.3em] uppercase text-black/30 mt-4">Follow us for daily inspiration</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {instagramImages.map((img, i) => (
          <a key={i} href="#"
            className="group relative aspect-square overflow-hidden bg-[#f5f3f0]">
            <img src={img.url} alt={`Instagram post ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Heart size={16} className="text-white" fill="white" />
                <span className="text-white text-[12px] tracking-wider">{img.likes}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
