import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/navbar/Navbar';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import ProductGrid from './products/ProductGrid';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout'; // 👈 NY
import { CartProvider } from './pages/CartContext';
import './App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Header />
          <div className="wrapper">
            <Routes>
              <Route path="/" element={<ProductGrid />} />
              <Route path="/Erbjudanden" element={<About />} />
              <Route path="/Kontakt" element={<Contact />} />
              <Route path="/checkout" element={<Checkout />} /> {/* 👈 NY */}
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
