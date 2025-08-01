import { useState } from 'react';
import './Header.css';

const Header = ({ 
  cartItemsCount, 
  cartTotal, 
  onCartClick, 
  onAdminClick, 
  searchTerm, 
  onSearchChange 
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <header className="header">
      <div className="container">
        {/* Nueva Barra de Navegación - PRIMERA */}
        <nav className="main-nav">
          <div className="nav-links">
            <a href="#categorias" className="nav-link">Categorías</a>
            <a href="#ofertas" className="nav-link">Ofertas</a>
            <a href="#cupones" className="nav-link">Cupones</a>
            <a href="#supermercado" className="nav-link">
              Supermercado
              <span className="nav-badge">Nuevo</span>
            </a>
            <a href="#vender" className="nav-link">Vender</a>
            <a href="#ayuda" className="nav-link">Ayuda / PQR</a>
          </div>
        </nav>

        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <h1>🌱 AgroMercado Boyacá</h1>
          </div>

          {/* Buscador - Desktop */}
          <div className="search-container">
            <div className="search-box">
              <input
                type="text"
                placeholder="Buscar productos del campo boyacense..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="search-input"
              />
              <button className="search-btn">
                🔍
              </button>
            </div>
          </div>

          {/* Acciones - Desktop */}
          <div className="header-actions">
            {/* Carrito */}
            <button 
              className="cart-btn" 
              onClick={() => {
                console.log('Botón carrito clickeado');
                onCartClick();
              }}
            >
              <span className="cart-icon">🛒</span>
              <div className="cart-info">
                <span className="cart-count">{cartItemsCount}</span>
                {/* <span className="cart-total">{formatPrice(cartTotal)}</span> */}
              </div>
              {cartItemsCount > 0 && (
                <span className="cart-badge">{cartItemsCount}</span>
              )}
            </button>

            {/* Botones */}
            <button className="btn btn-secondary" onClick={onAdminClick}>
              Admin
            </button>
          </div>

          {/* Menú hamburguesa - Mobile */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            ☰
          </button>
        </div>

        {/* Buscador móvil */}
        <div className="mobile-search">
          <div className="search-box">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>

        {/* Menú móvil */}
        {showMobileMenu && (
          <div className="mobile-menu">
            <div className="mobile-nav-links">
              <a href="#categorias" className="mobile-nav-link">Categorías</a>
              <a href="#ofertas" className="mobile-nav-link">Ofertas</a>
              <a href="#cupones" className="mobile-nav-link">Cupones</a>
              <a href="#supermercado" className="mobile-nav-link">
                Supermercado <span className="nav-badge">Nuevo</span>
              </a>
              <a href="#vender" className="mobile-nav-link">Vender</a>
              <a href="#ayuda" className="mobile-nav-link">Ayuda / PQR</a>
            </div>
            <button className="cart-btn mobile" onClick={onCartClick}>
              🛒 Carrito ({cartItemsCount}) - {formatPrice(cartTotal)}
            </button>
            <button className="btn btn-secondary mobile" onClick={onAdminClick}>
              Admin
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;