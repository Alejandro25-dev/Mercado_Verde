import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "María Elena Rodríguez",
      location: "Tunja, Boyacá",
      rating: 5,
      comment: "Los productos son fresquísimos y llegan en perfecto estado. La papa criolla es la mejor que he probado, igual que en la finca de mi abuela.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Carlos Andrés Moreno",
      location: "Duitama, Boyacá",
      rating: 5,
      comment: "Excelente servicio y productos de calidad. Las fresas orgánicas son deliciosas y el precio es muy justo. Definitivamente seguiré comprando.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Ana Lucía Vargas",
      location: "Sogamoso, Boyacá",
      rating: 5,
      comment: "Me encanta apoyar a los campesinos locales y recibir productos tan frescos. La plataforma es muy fácil de usar y la entrega es rápida.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <p className="section-subtitle">
            Testimonios reales de familias boyacenses que confían en nosotros
          </p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="customer-info">
                  <div className="customer-avatar">
                    <img src={testimonial.avatar} alt={testimonial.name} />
                  </div>
                  <div className="customer-details">
                    <h4 className="customer-name">{testimonial.name}</h4>
                    <p className="customer-location">{testimonial.location}</p>
                  </div>
                </div>
                <div className="rating">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              
              <div className="testimonial-content">
                <p className="testimonial-text">"{testimonial.comment}"</p>
              </div>
              
              <div className="testimonial-footer">
                <span className="verified-badge">
                  ✓ Compra verificada
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonials-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Clientes satisfechos</span>
          </div>
          <div className="stat">
            <span className="stat-number">4.8</span>
            <span className="stat-label">Calificación promedio</span>
          </div>
          <div className="stat">
            <span className="stat-number">98%</span>
            <span className="stat-label">Recomiendan nuestros productos</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;