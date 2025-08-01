import './CartPage.css';

const CartPage = ({ 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart, 
  onContinueShopping, 
  total 
}) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    alert('¡Gracias por tu compra! En una implementación real, aquí se procesaría el pago.');
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart-page">
            <span className="empty-cart-icon">🛒</span>
            <h2>Tu carrito está vacío</h2>
            <p>Descubre nuestros productos frescos del campo boyacense</p>
            <button className="btn btn-primary" onClick={onContinueShopping}>
              Explorar productos
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Carrito de Compras</h1>
          <p>{getTotalItems()} producto{getTotalItems() !== 1 ? 's' : ''} en tu carrito</p>
        </div>

        <div className="cart-content">
          <div className="cart-items-section">
            <div className="cart-items-header">
              <h3>Productos</h3>
              <button className="btn btn-outline clear-cart" onClick={onClearCart}>
                Vaciar carrito
              </button>
            </div>

            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="item-details">
                    <h4 className="item-name">{item.name}</h4>
                    <p className="item-description">{item.description}</p>
                    <p className="item-unit">{item.unit}</p>
                    {item.organic && (
                      <span className="organic-tag">🌱 Orgánico</span>
                    )}
                  </div>
                  
                  <div className="item-price">
                    <span className="unit-price">{formatPrice(item.price)}</span>
                    <span className="price-unit">{item.unit}</span>
                  </div>
                  
                  <div className="item-quantity">
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                  
                  <div className="item-actions">
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      title="Eliminar producto"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cart-summary-section">
            <div className="summary-card">
              <h3>Resumen del pedido</h3>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal ({getTotalItems()} productos):</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="summary-row">
                  <span>Envío:</span>
                  <span className="free-shipping">Gratis</span>
                </div>
                <div className="summary-row discount">
                  <span>Descuento productos frescos:</span>
                  <span>-{formatPrice(0)}</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              
              <div className="checkout-section">
                <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
                  Finalizar compra
                </button>
                <button className="btn btn-outline continue-shopping" onClick={onContinueShopping}>
                  Seguir comprando
                </button>
              </div>
              
              <div className="security-info">
                <div className="security-item">
                  <span className="security-icon">🔒</span>
                  <span>Pago seguro</span>
                </div>
                <div className="security-item">
                  <span className="security-icon">🚚</span>
                  <span>Envío gratis</span>
                </div>
                <div className="security-item">
                  <span className="security-icon">↩️</span>
                  <span>Devolución fácil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;