import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';
import About from './pages/About';
import Branches from './pages/Branches';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Cart from './pages/Cart';

function App() {
  const [language, setLanguage] = useState('en');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header language={language} setLanguage={setLanguage} />
        <main>
          <Routes>
            <Route path="/" element={<Home language={language} />} />
            <Route path="/menu" element={<Menu language={language} />} />
            <Route path="/order" element={<Order language={language} />} />
            <Route path="/about" element={<About language={language} />} />
            <Route path="/branches" element={<Branches language={language} />} />
            <Route path="/gallery" element={<Gallery language={language} />} />
            <Route path="/contact" element={<Contact language={language} />} />
            <Route path="/cart" element={<Cart language={language} />} />
          </Routes>
        </main>
        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;