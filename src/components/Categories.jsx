import './Categories.css';

const Categories = ({ selectedCategory, onCategoryChange, products }) => {
  const categories = [
    {
      name: 'Todos',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=200&fit=crop'
    },
    {
      name: 'Frutas',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=300&h=200&fit=crop'
    },
    {
      name: 'Verduras',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop'
    },
    {
      name: 'Productos Orgánicos',
      image: 'https://plus.unsplash.com/premium_photo-1661376609033-b159e755aad6?w=300&h=200&fit=crop'
    },
    {
      name: 'Lácteos',
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=200&fit=crop'
    },
    {
      name: 'Granos',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&h=200&fit=crop'
    },
    {
      name: 'Carnes',
      image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=300&h=200&fit=crop'
    },
    // {
    //   name: 'Tubérculos',
    //   image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=200&fit=crop'
    // },
    {
      name: 'Productos Agrícolas',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop'
    },
    {
      name: 'Herramientas',
      image: 'https://plus.unsplash.com/premium_photo-1678655852520-ef100abce7f6?w=300&h=200&fit=crop'
    }
  ];

  const getProductCount = (categoryName) => {
    if (categoryName === 'Todos') return products.length;
    return products.filter(product => product.category === categoryName).length;
  };

  return (
    <section className="categories" id="categorias">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nuestras Categorías</h2>
          <p className="section-subtitle">
            Explora nuestra variedad de productos del campo boyacense
          </p>
        </div>
        
        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.name}
              className={`category-card ${
                selectedCategory === category.name ? 'active' : ''
              }`}
              onClick={() => onCategoryChange(category.name)}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <span className="category-icon">{category.icon}</span>
                </div>
              </div>
              
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
                <span className="category-count">
                  {getProductCount(category.name)} productos
                </span>
              </div>
              
              {selectedCategory === category.name && (
                <div className="category-active-indicator"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;