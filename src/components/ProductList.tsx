import { ShoppingBag } from 'lucide-react';
import type { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function ProductList({ products, onAddToCart }: ProductListProps) {
  return (
    <div className="product-grid">
      {products.map(product => {
        const isUpdated = product.currentPrice !== product.basePrice;
        return (
          <div key={product.id} className="glass-card product-card">
            <img src={product.imageUrl} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
            </div>
            <div className="product-footer">
              <div className="price-container">
                <span className={`price ${isUpdated ? 'updated' : ''}`}>
                  ${product.currentPrice.toFixed(2)}
                </span>
                {isUpdated && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)', textDecoration: 'line-through' }}>
                    ${product.basePrice.toFixed(2)}
                  </span>
                )}
              </div>
              <button 
                className="button"
                onClick={() => onAddToCart(product)}
                aria-label={`Add ${product.name} to cart`}
              >
                <ShoppingBag size={18} />
                Add
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
