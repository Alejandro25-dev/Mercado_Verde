import React, { useState } from 'react';
import './AdminPanel.css';

const AdminPanel = ({ 
  products, 
  onAddProduct, 
  onUpdateProduct, 
  onDeleteProduct,
  onBackToBuyer 
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: '',
    stock: '',
    rating: 5,
    producer: ''
  });

  const categories = ['Frutas', 'Verduras', 'Lácteos', 'Granos', 'Carnes', 'Productos Agrícolas', 'Herramientas', 'Productos Orgánicos'];
  
  const stats = {
    totalProducts: products.length,
    totalCategories: categories.length,
    lowStock: products.filter(p => p.stock < 10).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
  };

  const handleSubmitProduct = (e) => {
    e.preventDefault();
    const productData = {
      ...productForm,
      price: parseFloat(productForm.price),
      stock: parseInt(productForm.stock),
      rating: parseFloat(productForm.rating)
    };

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, productData);
    } else {
      onAddProduct({
        ...productData,
        id: Date.now()
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setProductForm({
      name: '',
      description: '',
      price: '',
      image: '',
      category: '',
      stock: '',
      rating: 5,
      producer: ''
    });
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const handleEditProduct = (product) => {
    setProductForm(product);
    setEditingProduct(product);
    setShowProductForm(true);
    setActiveTab('products');
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      onDeleteProduct(productId);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="admin-header-content">
          <h1>Panel de Administración</h1>
          <button 
            className="btn btn-secondary"
            onClick={onBackToBuyer}
          >
            <i className="fas fa-arrow-left"></i>
            Volver a la Tienda
          </button>
        </div>
      </div>

      <div className="admin-container">
        <nav className="admin-nav">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <i className="fas fa-chart-bar"></i>
            Dashboard
          </button>
          <button 
            className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <i className="fas fa-box"></i>
            Productos
          </button>
          <button 
            className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <i className="fas fa-shopping-cart"></i>
            Pedidos
          </button>
        </nav>

        <main className="admin-content">
          {activeTab === 'dashboard' && (
            <div className="dashboard">
              <h2>Resumen General</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-box"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.totalProducts}</h3>
                    <p>Total Productos</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-tags"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.totalCategories}</h3>
                    <p>Categorías</p>
                  </div>
                </div>
                <div className="stat-card warning">
                  <div className="stat-icon">
                    <i className="fas fa-exclamation-triangle"></i>
                  </div>
                  <div className="stat-info">
                    <h3>{stats.lowStock}</h3>
                    <p>Stock Bajo</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-dollar-sign"></i>
                  </div>
                  <div className="stat-info">
                    <h3>${stats.totalValue.toLocaleString()}</h3>
                    <p>Valor Total Inventario</p>
                  </div>
                </div>
              </div>

              <div className="recent-activity">
                <h3>Productos con Stock Bajo</h3>
                <div className="activity-list">
                  {products.filter(p => p.stock < 10).map(product => (
                    <div key={product.id} className="activity-item">
                      <img src={product.image} alt={product.name} />
                      <div className="activity-info">
                        <h4>{product.name}</h4>
                        <p>Stock: {product.stock} unidades</p>
                      </div>
                      <button 
                        className="btn btn-sm btn-primary"
                        onClick={() => handleEditProduct(product)}
                      >
                        Editar
                      </button>
                    </div>
                  ))}
                  {products.filter(p => p.stock < 10).length === 0 && (
                    <p className="no-data">¡Excelente! Todos los productos tienen stock suficiente.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="products-management">
              <div className="products-header">
                <h2>Gestión de Productos</h2>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowProductForm(true)}
                >
                  <i className="fas fa-plus"></i>
                  Agregar Producto
                </button>
              </div>

              {showProductForm && (
                <div className="product-form-modal">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h3>{editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
                      <button 
                        className="close-btn"
                        onClick={resetForm}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                    <form onSubmit={handleSubmitProduct} className="product-form">
                      <div className="form-row">
                        <div className="form-group">
                          <label>Nombre del Producto</label>
                          <input
                            type="text"
                            value={productForm.name}
                            onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Categoría</label>
                          <select
                            value={productForm.category}
                            onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                            required
                          >
                            <option value="">Seleccionar categoría</option>
                            {categories.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Descripción</label>
                        <textarea
                          value={productForm.description}
                          onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                          required
                        />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Precio ($)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={productForm.price}
                            onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Stock</label>
                          <input
                            type="number"
                            value={productForm.stock}
                            onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Productor</label>
                          <input
                            type="text"
                            value={productForm.producer}
                            onChange={(e) => setProductForm({...productForm, producer: e.target.value})}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Calificación</label>
                          <input
                            type="number"
                            min="1"
                            max="5"
                            step="0.1"
                            value={productForm.rating}
                            onChange={(e) => setProductForm({...productForm, rating: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>URL de Imagen</label>
                        <input
                          type="url"
                          value={productForm.image}
                          onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                          required
                        />
                      </div>
                      <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={resetForm}>
                          Cancelar
                        </button>
                        <button type="submit" className="btn btn-primary">
                          {editingProduct ? 'Actualizar' : 'Agregar'} Producto
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              <div className="products-table">
                <table>
                  <thead>
                    <tr>
                      <th>Imagen</th>
                      <th>Nombre</th>
                      <th>Categoría</th>
                      <th>Precio</th>
                      <th>Stock</th>
                      <th>Productor</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id}>
                        <td>
                          <img src={product.image} alt={product.name} className="product-thumb" />
                        </td>
                        <td>{product.name}</td>
                        <td>{product.category}</td>
                        <td>${product.price}</td>
                        <td className={product.stock < 10 ? 'low-stock' : ''}>
                          {product.stock}
                        </td>
                        <td>{product.producer}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="btn btn-sm btn-secondary"
                              onClick={() => handleEditProduct(product)}
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button 
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-management">
              <h2>Gestión de Pedidos</h2>
              <div className="orders-placeholder">
                <i className="fas fa-shopping-cart"></i>
                <h3>Sistema de Pedidos</h3>
                <p>Esta sección estará disponible cuando se implemente el sistema de pedidos completo.</p>
                <p>Aquí podrás ver y gestionar todos los pedidos realizados por los clientes.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;