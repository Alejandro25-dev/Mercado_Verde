import { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }
    
    return stars;
  };

  const handleAddToCart = async () => {
    setLoading(true);
    
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onAddToCart(product, quantity);
    setQuantity(1);
    setLoading(false);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        
        {product.organic && (
          <div className="organic-badge">
            🌱 Orgánico
          </div>
        )}
        
        {product.stock <= 5 && (
          <div className="low-stock-badge">
            ¡Últimas unidades!
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-rating">
          <div className="stars">
            {renderStars(product.rating)}
          </div>
          <span className="rating-value">({product.rating})</span>
        </div>
        
        <div className="product-price">
          <span className="price">{formatPrice(product.price)}</span>
          <span className="unit">{product.unit}</span>
        </div>
        
        <div className="product-stock">
          <span className={`stock ${product.stock <= 5 ? 'low' : ''}`}>
            {product.stock} disponibles
          </span>
        </div>
        
        <div className="product-actions">
          <div className="quantity-selector">
            <button 
              className="quantity-btn"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="quantity">{quantity}</span>
            <button 
              className="quantity-btn"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>
          
          <button 
            className={`btn btn-primary add-to-cart ${loading ? 'loading' : ''}`}
            onClick={handleAddToCart}
            disabled={loading || product.stock === 0}
          >
            {loading ? 'Agregando...' : 'Agregar al carrito'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;