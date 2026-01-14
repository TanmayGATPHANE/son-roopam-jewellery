import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';


import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Checkout } from './pages/Checkout';
import { Cart } from './pages/Cart';
import { CartDrawer } from './components/shop/CartDrawer';

// Placeholder components until implemented
const About = () => <div className="container" style={{ padding: '4rem 0' }}><h2>About Page (Coming Soon)</h2></div>;
const Contact = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Contact Page (Coming Soon)</h2></div>;
const BuyingGuide = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Buying Guide (Coming Soon)</h2></div>;
const SizeGuide = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Size Guide (Coming Soon)</h2></div>;
const JewelleryCare = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Jewellery Care (Coming Soon)</h2></div>;
const Certification = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Hallmark Certification (Coming Soon)</h2></div>;
const Privacy = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Privacy Policy (Coming Soon)</h2></div>;
const Terms = () => <div className="container" style={{ padding: '4rem 0' }}><h2>Terms of Service (Coming Soon)</h2></div>;

import { ScrollToTop } from './components/layout/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <CartProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <CartDrawer />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/guide/buying" element={<BuyingGuide />} />
              <Route path="/guide/size" element={<SizeGuide />} />
              <Route path="/guide/care" element={<JewelleryCare />} />
              <Route path="/guide/certification" element={<Certification />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
