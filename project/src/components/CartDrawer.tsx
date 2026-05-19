import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <>
      {/* Overlay */}
      <div className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-all duration-500 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`} onClick={closeCart} />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-[440px] bg-white z-50 transform transition-all duration-500 ease-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-7 border-b border-black/[0.04]">
            <div className="flex items-center gap-4">
              <ShoppingBag size={18} strokeWidth={1.5} className="text-black/60" />
              <h2 className="text-[13px] tracking-[0.3em] uppercase font-light">Shopping Bag</h2>
              <span className="text-[11px] text-black/25 tracking-wider">({totalItems})</span>
            </div>
            <button onClick={closeCart} className="text-black/20 hover:text-black transition-colors duration-300">
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-8 py-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-black/20">
                <ShoppingBag size={56} strokeWidth={0.8} />
                <p className="mt-6 text-[11px] tracking-[0.3em] uppercase">Your bag is empty</p>
                <a href="#new-collection" onClick={closeCart}
                  className="mt-4 text-[10px] tracking-[0.25em] uppercase text-black/40 hover:text-black underline underline-offset-4 transition-colors">
                  Continue Shopping
                </a>
              </div>
            ) : (
              <div className="space-y-0 divide-y divide-black/[0.04]">
                {items.map(item => (
                  <div key={item.id} className="flex gap-5 py-6 first:pt-0 animate-[slideIn_0.4s_ease-out]">
                    <div className="w-20 h-24 bg-[#f5f3f0] overflow-hidden flex-shrink-0">
                      {item.products?.image_url && (
                        <img src={item.products.image_url} alt={item.products.name}
                          className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[13px] font-light tracking-wider">{item.products?.name}</h3>
                      <p className="text-[10px] text-black/30 tracking-wider mt-1.5">
                        {item.size && `Size: ${item.size}`}
                        {item.size && item.color && ' / '}
                        {item.color && `Color: ${item.color}`}
                      </p>
                      <p className="text-[13px] mt-2.5 font-light">${item.products?.price?.toLocaleString()}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 border border-black/10 flex items-center justify-center hover:border-black/30 transition-colors duration-300">
                          <Minus size={10} strokeWidth={1.5} />
                        </button>
                        <span className="text-[12px] w-5 text-center tracking-wider">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 border border-black/10 flex items-center justify-center hover:border-black/30 transition-colors duration-300">
                          <Plus size={10} strokeWidth={1.5} />
                        </button>
                        <button onClick={() => removeFromCart(item.id)}
                          className="ml-auto text-[9px] tracking-[0.2em] uppercase text-black/20 hover:text-black transition-colors duration-300">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-black/[0.04] px-8 py-7">
              <div className="flex justify-between mb-2">
                <span className="text-[11px] tracking-[0.25em] uppercase text-black/40">Subtotal</span>
                <span className="text-[14px] font-light">${totalPrice.toLocaleString()}</span>
              </div>
              <p className="text-[10px] text-black/20 tracking-wider mb-6">Shipping and taxes calculated at checkout</p>
              <button className="w-full bg-black text-white py-4.5 text-[11px] tracking-[0.3em] uppercase flex items-center justify-center gap-2 hover:bg-black/90 transition-colors duration-300">
                Checkout <ArrowRight size={14} strokeWidth={1.5} />
              </button>
              <a href="#new-collection" onClick={closeCart}
                className="block text-center mt-4 text-[10px] tracking-[0.25em] uppercase text-black/30 hover:text-black transition-colors">
                Continue Shopping
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
