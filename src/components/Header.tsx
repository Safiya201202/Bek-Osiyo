import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Phone, Globe, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  language: string;
  setLanguage: (lang: string) => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const translations = {
    en: {
      home: 'Home',
      menu: 'Menu',
      order: 'Order',
      about: 'About',
      branches: 'Branches',
      gallery: 'Gallery',
      contact: 'Contact',
      phone: '+998 78 150 40 40'
    },
    uz: {
      home: 'Bosh sahifa',
      menu: 'Menyu',
      order: 'Buyurtma',
      about: 'Biz haqimizda',
      branches: 'Filiallar',
      gallery: 'Galereya',
      contact: 'Aloqa',
      phone: '+998 78 150 40 40'
    },
    ru: {
      home: 'Главная',
      menu: 'Меню',
      order: 'Заказ',
      about: 'О нас',
      branches: 'Филиалы',
      gallery: 'Галерея',
      contact: 'Контакты',
      phone: '+998 78 150 40 40'
    }
  };

  const t = translations[language as keyof typeof translations];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: t.home },
    { path: '/menu', label: t.menu },
    { path: '/order', label: t.order },
    { path: '/about', label: t.about },
    { path: '/branches', label: t.branches },
    { path: '/gallery', label: t.gallery },
    { path: '/contact', label: t.contact }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
        : 'bg-white/90 backdrop-blur-md shadow-md py-6'
    }`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 ring-2 ring-yellow-400">
              <img 
                src="/src/images/305263209_421353440086242_953870901961770242_n.jpg" 
                alt="Bek Osiyo Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-xl text-blue-900 transition-colors duration-300">
                Bek Osiyo
              </h1>
              <p className="text-sm text-gray-600 transition-colors duration-300">
                Authentic Uzbek Cuisine
              </p>
            </div>
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <div className="flex items-center space-x-1">
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 font-medium transition-all duration-300 hover:text-yellow-400 group ${
                    location.pathname === item.path
                      ? 'text-yellow-400'
                      : 'text-blue-900'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="relative z-10">{item.label}</span>
                  {location.pathname === item.path && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 transform scale-x-100 transition-transform duration-300"></span>
                  )}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </Link>
              ))}
            </div>
          </nav>

          {/* Language & Contact */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent border border-yellow-400 text-yellow-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50 transition-all duration-300 hover:bg-yellow-400 hover:text-blue-900"
              >
                <option value="en">EN</option>
                <option value="uz">UZ</option>
                <option value="ru">RU</option>
              </select>
            </div>
            <div className="flex items-center space-x-2 text-blue-900 transition-colors duration-300">
              <Phone size={16} className="text-yellow-400" />
              <span className="text-sm font-medium">{t.phone}</span>
            </div>
            <Link
              to="/cart"
              className="flex items-center space-x-2 text-blue-900 hover:text-yellow-400 transition-colors duration-300 group"
            >
              <ShoppingCart size={20} className="text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-sm font-medium">Cart</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg transition-all duration-300 text-blue-900 hover:bg-blue-50"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-500 ease-in-out overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-white/95 backdrop-blur-md rounded-lg mt-4 p-6 shadow-xl">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-medium transition-all duration-300 hover:text-yellow-400 hover:translate-x-2 ${
                    location.pathname === item.path ? 'text-yellow-400' : 'text-blue-900'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="border border-yellow-400 text-yellow-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="en">EN</option>
                  <option value="uz">UZ</option>
                  <option value="ru">RU</option>
                </select>
                <div className="flex items-center space-x-4">
                  <Link
                    to="/cart"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-900 hover:text-yellow-400 transition-colors duration-300"
                  >
                    <ShoppingCart size={16} className="text-yellow-400" />
                    <span className="text-sm font-medium">Cart</span>
                  </Link>
                  <div className="flex items-center space-x-2 text-blue-900">
                    <Phone size={16} className="text-yellow-400" />
                    <span className="text-sm font-medium">{t.phone}</span>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;