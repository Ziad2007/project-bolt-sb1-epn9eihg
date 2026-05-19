import { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();
  const { items: wishlistItems } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'New In', href: '#new-collection' },
    { label: 'Collections', href: '#featured' },
    { label: 'Categories', href: '#categories' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.05)]'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Left nav */}
            <div className="flex items-center gap-8">
              <button onClick={() => setMenuOpen(!menuOpen)}
                className={`lg:hidden transition-colors duration-300 ${scrolled ? 'text-black' : 'text-white'}`}>
                {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
              </button>
              <div className="hidden lg:flex items-center gap-8">
                {navLinks.map(link => (
                  <a key={link.label} href={link.href}
                    className={`text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 hover:opacity-100 ${
                      scrolled ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'
                    }`}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Logo */}
            <a href="/" className={`text-[22px] tracking-[0.4em] uppercase font-light transition-colors duration-500 ${
              scrolled ? 'text-black' : 'text-white'
            }`}>
              Veloura
            </a>

            {/* Right icons */}
            <div className="flex items-center gap-5">
              <button onClick={() => setSearchOpen(!searchOpen)}
                className={`hidden lg:block transition-colors duration-300 ${scrolled ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'}`}>
                <Search size={18} strokeWidth={1.5} />
              </button>
              <button className={`hidden lg:block transition-colors duration-300 ${scrolled ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'}`}>
                <User size={18} strokeWidth={1.5} />
              </button>
              <button className={`relative transition-colors duration-300 ${scrolled ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'}`}>
                <Heart size={18} strokeWidth={1.5} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </button>
              <button onClick={toggleCart}
                className={`relative transition-colors duration-300 ${scrolled ? 'text-black/60 hover:text-black' : 'text-white/60 hover:text-white'}`}>
                <ShoppingBag size={18} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] rounded-full flex items-center justify-center animate-[scaleIn_0.3s_ease-out]">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className={`overflow-hidden transition-all duration-500 ${searchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-4">
            <div className="flex items-center gap-3 border-b border-black/10 pb-3">
              <Search size={16} className="text-black/30" />
              <input type="text" placeholder="Search for products..."
                className="flex-1 bg-transparent text-sm tracking-wider outline-none placeholder:text-black/30" autoFocus={searchOpen} />
              <button onClick={() => setSearchOpen(false)}>
                <X size={16} className="text-black/30 hover:text-black transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-500 ${
        menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`} onClick={() => setMenuOpen(false)} />

      {/* Mobile menu */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white z-40 lg:hidden transform transition-transform duration-500 ease-out ${
        menuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-12">
            <span className="text-lg tracking-[0.3em] uppercase font-light">Veloura</span>
            <button onClick={() => setMenuOpen(false)}>
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
          <div className="space-y-6">
            {navLinks.map(link => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
                className="block text-[11px] tracking-[0.25em] uppercase text-black/60 hover:text-black transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-black/5">
            <p className="text-[10px] tracking-[0.3em] uppercase text-black/30">Follow Us</p>
            <div className="flex gap-4 mt-4">
              {['Instagram', 'Pinterest', 'Twitter'].map(social => (
                <a key={social} href="#" className="text-[10px] tracking-[0.2em] uppercase text-black/40 hover:text-black transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
