import './Hero.css';

const Hero = () => {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('productos');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-background">
        {/* Fondo de gradiente como respaldo */}
        <div className="hero-fallback-bg"></div>
        
        {/* Imagen con múltiples opciones de respaldo */}
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=600&fit=crop" 
          alt="Paisaje de Boyacá"
          className="hero-image"
          onError={(e) => {
            // Primera imagen de respaldo
            if (e.target.src.includes('1574323347407')) {
              e.target.src = 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200&h=600&fit=crop&auto=format&q=80';
            } 
            // Segunda imagen de respaldo
            else if (e.target.src.includes('1560493676')) {
              e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop&auto=format&q=80';
            }
            // Si todas fallan, ocultar la imagen y mostrar solo el gradiente
            else {
              e.target.style.display = 'none';
            }
          }}
          onLoad={(e) => {
            // Cuando la imagen carga exitosamente, asegurar que sea visible
            e.target.style.opacity = '1';
          }}
        />
        
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Compra frutas y verduras frescas
            <span className="highlight"> directo del campo boyacense</span>
          </h1>
          
          <p className="hero-subtitle">
            Productos frescos, naturales y herramientas de la mejor calidad, 
            cultivados por campesinos boyacenses con amor y tradición.
          </p>
          
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <span>Entrega rápida</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🌱</span>
              <span>100% Natural</span>
            </div>
            <div className="feature">
              <span className="feature-icon">👨‍🌾</span>
              <span>Directo del campo</span>
            </div>
          </div>
          
          <button className="btn btn-primary hero-btn" onClick={scrollToProducts}>
            Ver productos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;