import { useState, useEffect } from 'react';
import { ProductList } from './components/ProductList';
import { Cart } from './components/Cart';
import type { CartItemData } from './components/Cart';
import { NotificationManager } from './components/NotificationManager';
import { useLivePrices } from './hooks/useLivePrices';
import type { Product } from './types';

const CART_STORAGE_KEY = 'ecommerce_live_cart';

function App() {
  const { products, notifications } = useLivePrices();
  
  // Initialize cart from localStorage
  const [cartItems, setCartItems] = useState<CartItemData[]>(() => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse cart from local storage", e);
        return [];
      }
    }
    return [];
  });

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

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
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.productId === productId) {
          const newQuantity = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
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
          />
        </aside>
      </div>
      
      <NotificationManager 
        notifications={notifications}
        cartItems={cartItems}
        products={products}
      />
    </>
  );
}

export default App;
