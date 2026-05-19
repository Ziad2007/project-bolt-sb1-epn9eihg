import { Send, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Newsletter */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[11px] tracking-[0.5em] uppercase text-white/30 mb-4">Exclusive Access</p>
            <h3 className="text-3xl md:text-4xl font-light tracking-wider">Stay in the Loop</h3>
            <p className="text-white/30 text-sm mt-4 tracking-wider leading-relaxed">
              Subscribe for exclusive previews, early access to new collections, and members-only offers.
            </p>
            <div className="mt-10 flex items-center border-b border-white/10 hover:border-white/30 transition-colors duration-500">
              <input type="email" placeholder="Your email address"
                className="flex-1 bg-transparent py-4 text-sm tracking-wider placeholder:text-white/20 outline-none" />
              <button className="text-white/30 hover:text-white transition-colors duration-300 px-3">
                <Send size={16} strokeWidth={1.5} />
              </button>
            </div>
            <p className="text-white/15 text-[10px] tracking-wider mt-4">By subscribing, you agree to our Privacy Policy</p>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-lg tracking-[0.3em] uppercase font-light mb-6">Veloura</p>
            <p className="text-white/25 text-[12px] leading-[1.8] tracking-wider">
              Redefining modern fashion with timeless elegance and contemporary design since 2020.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-6">Shop</h4>
            <ul className="space-y-3">
              {['New In', 'Dresses', 'Handbags', 'Shoes', 'Accessories'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/25 text-[12px] tracking-wider hover:text-white transition-colors duration-300">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-6">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Sustainability', 'Press'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/25 text-[12px] tracking-wider hover:text-white transition-colors duration-300">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-6">Support</h4>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping', 'Returns', 'Size Guide', 'FAQ'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/25 text-[12px] tracking-wider hover:text-white transition-colors duration-300">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-6">Follow</h4>
            <ul className="space-y-3">
              {['Instagram', 'Pinterest', 'Twitter', 'LinkedIn'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/25 text-[12px] tracking-wider hover:text-white transition-colors duration-300">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/15 text-[10px] tracking-[0.2em] uppercase">&copy; 2026 Veloura. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#" className="text-white/15 text-[10px] tracking-[0.2em] uppercase hover:text-white/40 transition-colors">{item}</a>
            ))}
          </div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-white/30 hover:bg-white/5 transition-all duration-300">
            <ArrowUp size={14} className="text-white/30" />
          </button>
        </div>
      </div>
    </footer>
  );
}
