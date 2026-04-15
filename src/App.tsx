import { useState, useEffect } from 'react';
import { ProductList } from './components/ProductList';
import { Cart } from './components/Cart';
import type { CartItemData } from './components/Cart';
import { NotificationManager } from './components/NotificationManager';
import { useLivePrices } from './hooks/useLivePrices';
import type { Product } from './types';
import { CheckCircle2 } from 'lucide-react';

const CART_STORAGE_KEY = 'ecommerce_live_cart';

export function App() {
  const { products, notifications } = useLivePrices();
  const [actionToasts, setActionToasts] = useState<{id: string, message: string}[]>([]);
  
  // Initialize cart from localStorage
  const [cartItems, setCartItems] = useState<CartItemData[]>(() => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse cart", e);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setActionToasts(prev => [{id, message}, ...prev].slice(0, 3));
    setTimeout(() => {
      setActionToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.productId === productId) {
          return { ...item, quantity: Math.max(0, item.quantity + delta) };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
    showToast('Item removed from cart');
  };

  const handleCheckout = () => {
    setCartItems([]);
    showToast('Order placed successfully! 🚀');
  };

  return (
    <>
      <div className="app-container">
        <main>
          <h1 className="title">NextGen Tech Store</h1>
          <ProductList products={products} onAddToCart={handleAddToCart} />
        </main>
        
        <aside>
          <Cart 
            items={cartItems} 
            products={products}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
          />
        </aside>
      </div>

      {actionToasts.length > 0 && (
        <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 60, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {actionToasts.map(toast => (
            <div key={toast.id} className="glass-card" style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(20, 20, 20, 0.9)', border: '1px solid rgba(255,255,255,0.1)', animation: 'slideIn 0.3s ease-out' }}>
              <CheckCircle2 color="var(--success)" size={18} />
              <span style={{ fontSize: '0.9rem' }}>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
      
      <NotificationManager 
        notifications={notifications}
        products={products}
      />
    </>
  );
}

export default App;
