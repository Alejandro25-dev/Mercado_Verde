import { useState, useEffect } from 'react'
import './App.css'

// Componentes
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ProductGrid from './components/ProductGrid'
import CartModal from './components/CartModal'
import CartPage from './components/CartPage'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'

// Datos de productos
const initialProducts = [
  {
    id: 1,
    name: "Papa Criolla",
    price: 2500,
    unit: "por libra",
    category: "Verduras",
    stock: 50,
    organic: false,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1552661397-4233881ea8c8?w=300&h=200&fit=crop",
    description: "Papa criolla fresca del altiplano boyacense",
    producer: "Finca Los Andes"
  },
  {
    id: 2,
    name: "Tomate Chonto",
    price: 3200,
    unit: "por libra",
    category: "Verduras",
    stock: 30,
    organic: false,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=200&fit=crop",
    description: "Tomate chonto maduro y jugoso",
    producer: "Huerta San José"
  },
  {
    id: 3,
    name: "Lechuga Crespa",
    price: 1800,
    unit: "por unidad",
    category: "Verduras",
    stock: 25,
    organic: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=300&h=200&fit=crop",
    description: "Lechuga crespa orgánica",
    producer: "Cultivos Orgánicos Boyacá"
  },
  {
    id: 4,
    name: "Zanahoria",
    price: 2800,
    unit: "por libra",
    category: "Verduras",
    stock: 40,
    organic: false,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=200&fit=crop",
    description: "Zanahoria fresca y dulce",
    producer: "Granja El Rosal"
  },
  {
    id: 5,
    name: "Fresa",
    price: 4500,
    unit: "por libra",
    category: "Frutas",
    stock: 20,
    organic: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=200&fit=crop",
    description: "Fresas orgánicas dulces y aromáticas",
    producer: "Fresas del Altiplano"
  },
  {
    id: 6,
    name: "Manzana Roja",
    price: 3800,
    unit: "por libra",
    category: "Frutas",
    stock: 35,
    organic: false,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop",
    description: "Manzana roja crujiente y dulce",
    producer: "Frutales de Boyacá"
  },
  {
    id: 7,
    name: "Durazno",
    price: 4200,
    unit: "por libra",
    category: "Frutas",
    stock: 15,
    organic: false,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1532704868953-d85f24176d73?w=300&h=200&fit=crop",
    description: "Durazno maduro y jugoso",
    producer: "Huerto San Miguel"
  },
  {
    id: 8,
    name: "Acelga Orgánica",
    price: 2200,
    unit: "por atado",
    category: "Productos Orgánicos",
    stock: 18,
    organic: true,
    rating: 4.5,
    image: "https://plus.unsplash.com/premium_photo-1725623987682-a39ad9cc40de?w=300&h=200&fit=crop",
    description: "Acelga orgánica fresca",
    producer: "Cultivos Orgánicos Boyacá"
  },
  {
    id: 9,
    name: "Espinaca Orgánica",
    price: 2500,
    unit: "por atado",
    category: "Productos Orgánicos",
    stock: 22,
    organic: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=200&fit=crop",
    description: "Espinaca orgánica tierna",
    producer: "Cultivos Orgánicos Boyacá"
  },
  // Nuevos 20 productos agregados
  {
    id: 10,
    name: "Cebolla Cabezona",
    price: 2200,
    unit: "por libra",
    category: "Verduras",
    stock: 45,
    organic: false,
    rating: 4.3,
    image: "https://plus.unsplash.com/premium_photo-1668076517573-fa01307d87ad?w=300&h=200&fit=crop",
    description: "Cebolla cabezona fresca para cocinar",
    producer: "Finca Los Andes"
  },
  {
    id: 11,
    name: "Plátano Verde",
    price: 1800,
    unit: "por libra",
    category: "Frutas",
    stock: 60,
    organic: false,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=200&fit=crop",
    description: "Plátano verde para preparaciones culinarias",
    producer: "Platanales del Valle"
  },
  {
    id: 12,
    name: "Yuca",
    price: 2000,
    unit: "por libra",
    category: "Verduras",
    stock: 35,
    organic: false,
    rating: 4.4,
    image: "https://plus.unsplash.com/premium_photo-1725467480335-bae427eb198a?w=300&h=200&fit=crop",
    description: "Yuca fresca del campo boyacense",
    producer: "Cultivos Tradicionales"
  },
  {
    id: 13,
    name: "Maíz Amarillo",
    price: 3500,
    unit: "por libra",
    category: "Granos",
    stock: 40,
    organic: true,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&h=200&fit=crop",
    description: "Maíz amarillo orgánico recién cosechado",
    producer: "Granos Orgánicos del Campo"
  },
  {
    id: 14,
    name: "Frijol Rojo",
    price: 4200,
    unit: "por libra",
    category: "Granos",
    stock: 25,
    organic: false,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1582280722302-a9a04506eb03?w=300&h=200&fit=crop",
    description: "Frijol rojo de excelente calidad",
    producer: "Legumbres San Pedro"
  },
  {
    id: 15,
    name: "Leche Fresca",
    price: 3200,
    unit: "por litro",
    category: "Lácteos",
    stock: 30,
    organic: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=200&fit=crop",
    description: "Leche fresca orgánica de vacas boyacenses",
    producer: "Lácteos La Pradera"
  },
  {
    id: 16,
    name: "Queso Campesino",
    price: 8500,
    unit: "por libra",
    category: "Lácteos",
    stock: 15,
    organic: false,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1605264659220-f5d473dac15c?w=300&h=200&fit=crop",
    description: "Queso campesino artesanal",
    producer: "Quesería Artesanal Boyacá"
  },
  {
    id: 17,
    name: "Pollo Campesino",
    price: 12000,
    unit: "por libra",
    category: "Carnes",
    stock: 20,
    organic: true,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=200&fit=crop",
    description: "Pollo campesino criado al aire libre",
    producer: "Avícola Campo Verde"
  },
  {
    id: 18,
    name: "Carne de Res",
    price: 18000,
    unit: "por libra",
    category: "Carnes",
    stock: 12,
    organic: false,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1690983330536-3b0089d07cf9?w=300&h=200&fit=crop",
    description: "Carne de res fresca de ganado boyacense",
    producer: "Ganadería El Porvenir"
  },
  {
    id: 19,
    name: "Fertilizante Orgánico",
    price: 15000,
    unit: "por bulto 50kg",
    category: "Productos Agrícolas",
    stock: 25,
    organic: true,
    rating: 4.4,
    image: "https://plus.unsplash.com/premium_photo-1680125265832-ffaf364a8aca?w=300&h=200&fit=crop",
    description: "Fertilizante orgánico para cultivos saludables",
    producer: "AgroInsumos Naturales"
  },
  {
    id: 20,
    name: "Insecticida Natural",
    price: 25000,
    unit: "por litro",
    category: "Productos Agrícolas",
    stock: 18,
    organic: true,
    rating: 4.3,
    image: "https://plus.unsplash.com/premium_photo-1661942064041-a15c0c93d2a5?w=300&h=200&fit=crop",
    description: "Insecticida natural a base de plantas",
    producer: "BioControl Boyacá"
  },
  {
    id: 21,
    name: "Fungicida Ecológico",
    price: 22000,
    unit: "por litro",
    category: "Productos Agrícolas",
    stock: 15,
    organic: true,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop",
    description: "Fungicida ecológico para proteger cultivos",
    producer: "BioControl Boyacá"
  },
  {
    id: 22,
    name: "Semillas de Tomate",
    price: 8500,
    unit: "por paquete",
    category: "Productos Agrícolas",
    stock: 30,
    organic: true,
    rating: 4.7,
    image: "https://plus.unsplash.com/premium_photo-1678371210267-44e0aeee4b72?w=300&h=200&fit=crop",
    description: "Semillas de tomate de alta germinación",
    producer: "Semillas Premium"
  },
  {
    id: 23,
    name: "Semillas de Lechuga",
    price: 6500,
    unit: "por paquete",
    category: "Productos Agrícolas",
    stock: 35,
    organic: true,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1617488983195-93997cb57cdd?w=300&h=200&fit=crop",
    description: "Semillas de lechuga orgánica certificada",
    producer: "Semillas Premium"
  },
  {
    id: 24,
    name: "Pala de Jardín",
    price: 35000,
    unit: "por unidad",
    category: "Herramientas",
    stock: 20,
    organic: false,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1712912828048-c2cde21a6885?w=300&h=200&fit=crop",
    description: "Pala resistente para trabajo en el campo",
    producer: "Herramientas del Campo"
  },
  {
    id: 25,
    name: "Azadón",
    price: 45000,
    unit: "por unidad",
    category: "Herramientas",
    stock: 15,
    organic: false,
    rating: 4.7,
    image: "https://plus.unsplash.com/premium_photo-1678655689148-c4fba76d4427?w=300&h=200&fit=crop",
    description: "Azadón de acero para labores agrícolas",
    producer: "Herramientas del Campo"
  },
  {
    id: 26,
    name: "Regadera",
    price: 28000,
    unit: "por unidad",
    category: "Herramientas",
    stock: 25,
    organic: false,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1599277100479-3252d492a19a?w=300&h=200&fit=crop",
    description: "Regadera de 10 litros para riego",
    producer: "Equipos de Riego"
  },
  {
    id: 27,
    name: "Guantes de Jardinería",
    price: 12000,
    unit: "por par",
    category: "Herramientas",
    stock: 40,
    organic: false,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1582586131076-6c308a437385?w=300&h=200&fit=crop",
    description: "Guantes resistentes para jardinería",
    producer: "Protección Agrícola"
  },
  {
    id: 28,
    name: "Manguera de Riego",
    price: 55000,
    unit: "por rollo 50m",
    category: "Herramientas",
    stock: 12,
    organic: false,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1588501985911-6932ea666801?w=300&h=200&fit=crop",
    description: "Manguera flexible para sistema de riego",
    producer: "Equipos de Riego"
  },
  {
    id: 29,
    name: "Apio",
    price: 2800,
    unit: "por atado",
    category: "Verduras",
    stock: 28,
    organic: true,
    rating: 4.2,
    image: "https://plus.unsplash.com/premium_photo-1723485646947-c73bf14ccdb7?w=300&h=200&fit=crop",
    description: "Apio fresco y crujiente",
    producer: "Cultivos Orgánicos Boyacá"
  }
];

function App() {
  const [currentView, setCurrentView] = useState('buyer'); // 'buyer' o 'admin'
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showCartPage, setShowCartPage] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [notification, setNotification] = useState('');

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Funciones del carrito
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    showNotification(`${product.name} agregado al carrito`);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    showNotification('Producto eliminado del carrito');
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    showNotification('Carrito vaciado');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Funciones de productos (Admin)
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
      rating: 0
    };
    setProducts(prevProducts => [...prevProducts, product]);
    showNotification('Producto agregado exitosamente');
  };

  const updateProduct = (updatedProduct) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
    showNotification('Producto actualizado exitosamente');
  };

  const deleteProduct = (productId) => {
    setProducts(prevProducts => prevProducts.filter(product => product.id !== productId));
    showNotification('Producto eliminado exitosamente');
  };

  // Notificaciones
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="App">
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
      
      {currentView === 'buyer' ? (
        <>
          <Header 
            cartItemsCount={getCartItemsCount()}
            cartTotal={getCartTotal()}
            onCartClick={() => setShowCartModal(true)}
            onAdminClick={() => setCurrentView('admin')}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          
          {!showCartPage ? (
            <>
              <Hero />
              <Categories 
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                products={products}
              />
              <ProductGrid 
                products={filteredProducts}
                onAddToCart={addToCart}
              />
              <Testimonials />
              <Footer />
            </>
          ) : (
            <CartPage 
              cart={cart}
              onUpdateQuantity={updateCartQuantity}
              onRemoveItem={removeFromCart}
              onClearCart={clearCart}
              onContinueShopping={() => setShowCartPage(false)}
              total={getCartTotal()}
            />
          )}
          
          {showCartModal && (
            <CartModal 
              cart={cart}
              onClose={() => setShowCartModal(false)}
              onViewCart={() => {
                setShowCartModal(false);
                setShowCartPage(true);
              }}
              onUpdateQuantity={updateCartQuantity}
              onRemoveItem={removeFromCart}
              total={getCartTotal()}
            />
          )}
        </>
      ) : (
        <AdminPanel 
          products={products}
          onAddProduct={addProduct}
          onUpdateProduct={updateProduct}
          onDeleteProduct={deleteProduct}
          onBackToBuyer={() => setCurrentView('buyer')}
          cart={cart}
        />
      )}
    </div>
  );
}

export default App;
