import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '75%' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          className="product-img"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div style={{
          display: 'none', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'var(--bg-secondary)', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)',
        }}>
          <span style={{ fontSize: '3rem' }}>📦</span>
          <span style={{ fontSize: '0.85rem' }}>Image unavailable</span>
        </div>
        <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--glass-bg)', backdropFilter: 'blur(4px)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
          {product.category}
        </div>
      </div>
      
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{product.name}</h3>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent)' }}>${product.price}</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>
          {product.description}
        </p>
        <button 
          onClick={() => addToCart(product)}
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <ShoppingCart size={18} /> Add to Cart
        </button>
      </div>

      {/* Inline styles */}
      <style>{`
        .glass-card:hover .product-img {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
