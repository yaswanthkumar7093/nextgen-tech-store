import { ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';
import type { Product } from '../types';

export interface CartItemData {
  productId: string;
  quantity: number;
}

interface CartProps {
  items: CartItemData[];
  products: Product[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
}

export function Cart({ items, products, onUpdateQuantity, onRemoveItem }: CartProps) {
  // Compute enriched items merging cart data with latest product data
  const enrichedItems = items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      ...item,
      product
    };
  }).filter(item => item.product !== undefined) as (CartItemData & { product: Product })[];

  const total = enrichedItems.reduce((acc, item) => {
    return acc + (item.product.currentPrice * item.quantity);
  }, 0);

  if (enrichedItems.length === 0) {
    return (
      <div className="glass-card cart-container">
        <div className="cart-header">
          <ShoppingCart /> Your Cart
        </div>
        <div className="empty-cart">
          <ShoppingCart size={48} opacity={0.5} />
          <p>Your cart is empty.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card cart-container">
      <div className="cart-header">
        <ShoppingCart /> Your Cart ({items.reduce((a, b) => a + b.quantity, 0)})
      </div>
      
      <div className="cart-items">
        {enrichedItems.map((item) => (
          <div key={item.productId} className="cart-item">
            <img src={item.product.imageUrl} alt={item.product.name} className="cart-img" />
            <div className="cart-item-details">
              <span className="cart-item-title">{item.product.name}</span>
              <span className="cart-item-price">${item.product.currentPrice.toFixed(2)}</span>
            </div>
            <div className="quantity-controls">
              <button className="qty-btn" onClick={() => onUpdateQuantity(item.productId, -1)}>
                <Minus size={14} />
              </button>
              <span style={{ minWidth: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
                {item.quantity}
              </span>
              <button className="qty-btn" onClick={() => onUpdateQuantity(item.productId, 1)}>
                <Plus size={14} />
              </button>
            </div>
            <button 
              className="qty-btn" 
              style={{ color: 'hsl(var(--danger))', marginLeft: '0.5rem' }} 
              onClick={() => onRemoveItem(item.productId)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <span>Total:</span>
        <span className="cart-total-price">${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
