import { useState } from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, onAddToCart }) => {
  const [loading, setLoading] = useState(false);

  if (products.length === 0) {
    return (
      <section className="products" id="productos">
        <div className="container">
          <div className="no-products">
            <span className="no-products-icon">🔍</span>
            <h3>No se encontraron productos</h3>
            <p>Intenta con otros términos de búsqueda o selecciona otra categoría</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="products" id="productos">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Productos Frescos y herramientas</h2>
          <p className="section-subtitle">
            Descubre la mejor selección de productos del campo boyacense
          </p>
          <div className="products-count">
            {products.length} producto{products.length !== 1 ? 's' : ''} disponible{products.length !== 1 ? 's' : ''}
          </div>
        </div>
        
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;