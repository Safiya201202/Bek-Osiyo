import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Utensils } from 'lucide-react';

interface FooterProps {
  language: string;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const translations = {
    en: {
      slogan: 'Taste the Authentic Flavors of Uzbekistan',
      quickLinks: 'Quick Links',
      contact: 'Contact Info',
      hours: 'Opening Hours',
      social: 'Follow Us',
      copyright: '© 2025 Bek Osiyo. All rights reserved. Developed by Abubakr Abdulbositov',
      address: 'Multiple locations across Uzbekistan',
      phone: '+998 78 150 40 40',
      email: 'info@hullasbek.uz',
      weekdays: 'Mon - Thu: 10:00 AM - 11:00 PM',
      weekends: 'Fri - Sun: 10:00 AM - 12:00 AM'
    },
    uz: {
      slogan: 'O\'zbekistonning asl ta\'mini tatib ko\'ring',
      quickLinks: 'Tezkor havolalar',
      contact: 'Aloqa ma\'lumotlari',
      hours: 'Ish vaqti',
      social: 'Bizni kuzatib boring',
      copyright: '© 2025 Bek Osiyo. Barcha huquqlar himoyalangan. Abubakr Abdulbositov tomonidan ishlab chiqilgan',
      address: 'O\'zbekiston bo\'ylab bir nechta filiallar',
      phone: '+998 78 150 40 40',
      email: 'info@hullasbek.uz',
      weekdays: 'Dush - Pay: 10:00 - 23:00',
      weekends: 'Ju - Yak: 10:00 - 24:00'
    },
    ru: {
      slogan: 'Почувствуйте подлинный вкус Узбекистана',
      quickLinks: 'Быстрые ссылки',
      contact: 'Контактная информация',
      hours: 'Часы работы',
      social: 'Следите за нами',
      copyright: '© 2025 Bek Osiyo. Все права защищены. Разработано Абубакром Абдулбоситовым',
      address: 'Множество филиалов по всему Узбекистану',
      phone: '+998 78 150 40 40',
      email: 'info@hullasbek.uz',
      weekdays: 'Пн - Чт: 10:00 - 23:00',
      weekends: 'Пт - Вс: 10:00 - 24:00'
    }
  };

  const t = translations[language as keyof typeof translations];

  return (
    <footer className="bg-gradient-to-b from-blue-900 to-blue-950 text-white">
      {/* Decorative Pattern */}
      <div className="h-2 bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400"></div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                <Utensils className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl">Bek Osiyo</h3>
                <p className="text-gray-300 text-sm">Authentic Uzbek Cuisine</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t.slogan}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-yellow-400">{t.quickLinks}</h4>
            <ul className="space-y-2">
              {[
                { path: '/menu', label: language === 'en' ? 'Menu' : language === 'uz' ? 'Menyu' : 'Меню' },
                { path: '/order', label: language === 'en' ? 'Order Online' : language === 'uz' ? 'Onlayn buyurtma' : 'Заказать онлайн' },
                { path: '/branches', label: language === 'en' ? 'Locations' : language === 'uz' ? 'Filiallar' : 'Филиалы' },
                { path: '/about', label: language === 'en' ? 'About Us' : language === 'uz' ? 'Biz haqimizda' : 'О нас' }
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-yellow-400">{t.contact}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="text-yellow-400 mt-1" size={16} />
                <span className="text-gray-300 text-sm">{t.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-yellow-400" size={16} />
                <span className="text-gray-300 text-sm">{t.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-yellow-400" size={16} />
                <span className="text-gray-300 text-sm">{t.email}</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-yellow-400">{t.hours}</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="text-yellow-400" size={16} />
                <div>
                  <p className="text-gray-300 text-sm">{t.weekdays}</p>
                  <p className="text-gray-300 text-sm">{t.weekends}</p>
                </div>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-medium text-yellow-400 mb-3">{t.social}</h5>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-400 transition-colors duration-200">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-400 transition-colors duration-200">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;