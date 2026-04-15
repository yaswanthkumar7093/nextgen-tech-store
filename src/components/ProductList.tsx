import { ShoppingBag, Search } from 'lucide-react';
import type { Product } from '../types';
import { useState } from 'react';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function ProductList({ products, onAddToCart }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-list-container">
      <div className="search-container">
        <Search size={20} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search for amazing products..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="product-grid">
      {products.length === 0 ? (
        <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--muted)'}}>
          Loading live product feed...
        </div>
      ) : filteredProducts.length === 0 ? (
        <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--muted)'}}>
          No products found matching "{searchTerm}"
        </div>
      ) : filteredProducts.map(product => {
        const isUpdated = product.currentPrice !== product.basePrice;
        const isUp = product.currentPrice > product.basePrice;
        const isDown = product.currentPrice < product.basePrice;
        return (
          <div key={product.id} className="glass-card product-card">
            <img src={product.imageUrl} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
            </div>
            <div className="product-footer">
              <div className="price-container">
                <span className={`price ${isUpdated ? 'updated' : ''} ${isUp ? 'price-up' : isDown ? 'price-down' : ''}`}>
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
    </div>
  );
}
