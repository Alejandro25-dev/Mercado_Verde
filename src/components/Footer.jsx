import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AgroMercado Boyacá</h3>
            <p>Conectando productores locales con consumidores conscientes. Productos frescos, directos del campo a tu mesa.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Categorías</h4>
            <ul>
              <li><a href="#">Frutas</a></li>
              <li><a href="#">Verduras</a></li>
              <li><a href="#">Lácteos</a></li>
              <li><a href="#">Granos</a></li>
              <li><a href="#">Carnes</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Información</h4>
            <ul>
              <li><a href="#">Sobre Nosotros</a></li>
              <li><a href="#">Cómo Funciona</a></li>
              <li><a href="#">Términos y Condiciones</a></li>
              <li><a href="#">Política de Privacidad</a></li>
              <li><a href="#">Preguntas Frecuentes</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <div className="contact-info">
              <p><i className="fas fa-map-marker-alt"></i> Sogamoso, Boyacá, Colombia</p>
              <p><i className="fas fa-phone"></i> +57 300 000 0000</p>
              <p><i className="fas fa-envelope"></i> info@agromercadoboyaca.com</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 AgroMercado Boyacá. Todos los derechos reservados.</p>
            <div className="payment-methods">
              <span>Métodos de pago:</span>
              <div className="payment-icons">
                <i className="fab fa-cc-visa"></i>
                <i className="fab fa-cc-mastercard"></i>
                <i className="fas fa-money-bill-wave"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;