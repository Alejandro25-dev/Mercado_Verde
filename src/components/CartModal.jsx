import './CartModal.css';

const CartModal = ({ 
  cart, 
  onClose, 
  onViewCart, 
  onUpdateQuantity, 
  onRemoveItem, 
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

  if (cart.length === 0) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3 className="modal-title">Carrito de Compras</h3>
            <button className="modal-close" onClick={onClose}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="empty-cart">
              <span className="empty-cart-icon">🛒</span>
              <h4>Tu carrito está vacío</h4>
              <p>Agrega algunos productos del campo boyacense</p>
            </div>
          </div>
          
          <div className="modal-footer">
            <button className="btn btn-primary" onClick={onClose}>
              Seguir comprando
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            Carrito ({getTotalItems()} producto{getTotalItems() !== 1 ? 's' : ''})
          </h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="item-info">
                  <h4 className="item-name">{item.name}</h4>
                  <p className="item-unit">{item.unit}</p>
                  <div className="item-price">
                    {formatPrice(item.price)} × {item.quantity}
                  </div>
                </div>
                
                <div className="item-actions">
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
                  
                  <button 
                    className="remove-btn"
                    onClick={() => onRemoveItem(item.id)}
                    title="Eliminar producto"
                  >
                    🗑️
                  </button>
                </div>
                
                <div className="item-total">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="summary-row">
              <span>Envío:</span>
              <span>Gratis</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>
            Seguir comprando
          </button>
          <button className="btn btn-primary" onClick={onViewCart}>
            Ver carrito completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;