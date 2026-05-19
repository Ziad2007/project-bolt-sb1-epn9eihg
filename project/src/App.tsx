import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Hero from './components/Hero';
import BrandMarquee from './components/BrandMarquee';
import NewCollection from './components/NewCollection';
import FeaturedProducts from './components/FeaturedProducts';
import Categories from './components/Categories';
import Reviews from './components/Reviews';
import InstagramGallery from './components/InstagramGallery';
import Footer from './components/Footer';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [productSlug, setProductSlug] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product-')) {
        setProductSlug(hash.replace('#product-', ''));
      } else {
        setProductSlug(null);
      }
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen bg-white text-black">
          <Navbar />
          <CartDrawer />

          {productSlug ? (
            <ProductDetail slug={productSlug} onBack={() => { setProductSlug(null); window.location.hash = ''; }} />
          ) : (
            <>
              <Hero />
              <BrandMarquee />
              <NewCollection />
              <FeaturedProducts />
              <Categories />
              <Reviews />
              <InstagramGallery />
            </>
          )}

          <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
