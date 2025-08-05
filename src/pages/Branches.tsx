import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Navigation, 
  Car, 
  Users, 
  Award,
  ArrowRight,
  Heart
} from 'lucide-react';

interface BranchesProps {
  language: string;
}

const Branches: React.FC<BranchesProps> = ({ language }) => {
  const [selectedBranch, setSelectedBranch] = useState(0);

  const translations = {
    en: {
      title: 'Our Branches',
      subtitle: 'Find the Nearest Bek Osiyo Restaurant',
      findNearest: 'Find Nearest Branch',
      viewOnMap: 'View on Map',
      callNow: 'Call Now',
      directions: 'Get Directions',
      openNow: 'Open Now',
      closed: 'Closed',
      rating: 'Rating',
      customers: 'Happy Customers',
      specialties: 'Specialties',
      workingHours: 'Working Hours',
      address: 'Address',
      phone: 'Phone'
    },
    uz: {
      title: 'Bizning Filiallar',
      subtitle: 'Eng yaqin Bek Osiyo restoranini toping',
      findNearest: 'Eng yaqin filialni toping',
      viewOnMap: 'Xaritada ko\'rish',
      callNow: 'Hoziroq qo\'ng\'iroq qiling',
      directions: 'Yo\'l ko\'rsatmalarini oling',
      openNow: 'Hozir ochiq',
      closed: 'Yopiq',
      rating: 'Reyting',
      customers: 'Baxtli mijozlar',
      specialties: 'Maxsus taomlar',
      workingHours: 'Ish vaqti',
      address: 'Manzil',
      phone: 'Telefon'
    },
    ru: {
      title: 'Наши Филиалы',
      subtitle: 'Найдите ближайший ресторан Bek Osiyo',
      findNearest: 'Найти ближайший филиал',
      viewOnMap: 'Посмотреть на карте',
      callNow: 'Позвонить сейчас',
      directions: 'Получить маршрут',
      openNow: 'Открыто сейчас',
      closed: 'Закрыто',
      rating: 'Рейтинг',
      customers: 'Довольных клиентов',
      specialties: 'Специальности',
      workingHours: 'Часы работы',
      address: 'Адрес',
      phone: 'Телефон'
    }
  };

  const t = translations[language as keyof typeof translations];

  const branches = [
    {
      id: 1,
      name: 'Tashkent Central',
      address: 'Chilanzar District, Tashkent',
      phone: '+998 78 150 40 40',
      rating: 4.9,
      customers: '5000+',
      specialties: ['Plov', 'Manti', 'Shashlik'],
      workingHours: '10:00 - 22:00',
      isOpen: true,
      image: 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=800',
      distance: '0.5 km',
      features: ['Parking', 'WiFi', 'Delivery']
    },
    {
      id: 2,
      name: 'Samarkand Historical',
      address: 'Registan Square, Samarkand',
      phone: '+998 66 150 40 40',
      rating: 4.8,
      customers: '3000+',
      specialties: ['Lagman', 'Samsa', 'Chak-Chak'],
      workingHours: '09:00 - 23:00',
      isOpen: true,
      image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=800',
      distance: '2.1 km',
      features: ['Terrace', 'Live Music', 'Tourist Menu']
    },
    {
      id: 3,
      name: 'Bukhara Traditional',
      address: 'Po-i-Kalyan, Bukhara',
      phone: '+998 65 150 40 40',
      rating: 4.7,
      customers: '2500+',
      specialties: ['Naryn', 'Dimlama', 'Kazan Kabob'],
      workingHours: '10:00 - 21:00',
      isOpen: false,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      distance: '1.8 km',
      features: ['Garden', 'Traditional Decor', 'Private Rooms']
    }
  ];

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-8">
            <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                 <div className="mb-6 mt-4">
                <MapPin className="w-16 h-16 text-yellow-400 mx-auto" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {t.title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8">
                {t.subtitle}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { icon: MapPin, label: 'Branches', value: '15+', color: 'text-yellow-400' },
                { icon: Users, label: 'Customers', value: '10K+', color: 'text-yellow-400' },
                { icon: Star, label: 'Rating', value: '4.8', color: 'text-yellow-400' }
              ].map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg p-4 rounded-xl border border-white/20 animate-fade-in-up" style={{ animationDelay: `${0.4 + index * 0.2}s` }}>
                  <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                  <div className="text-xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Branches Grid */}
      <section ref={ref} className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <div
                key={branch.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group cursor-pointer ${
                  selectedBranch === index ? 'ring-4 ring-yellow-400' : ''
                } ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => setSelectedBranch(index)}
              >
                {/* Branch Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={branch.image}
                    alt={branch.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Status Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-bold ${
                    branch.isOpen 
                      ? 'bg-green-500 text-white' 
                      : 'bg-red-500 text-white'
                  }`}>
                    {branch.isOpen ? t.openNow : t.closed}
                  </div>

                  {/* Distance Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-blue-900">
                    {branch.distance}
                  </div>
                </div>

                {/* Branch Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-blue-900 group-hover:text-blue-700 transition-colors duration-300">
                      {branch.name}
                    </h3>
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-sm font-medium">{branch.rating}</span>
                    </div>
                  </div>

                  {/* Address & Phone */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600 text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-yellow-400" />
                      {branch.address}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Phone className="w-4 h-4 mr-2 text-yellow-400" />
                      {branch.phone}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Clock className="w-4 h-4 mr-2 text-yellow-400" />
                      {branch.workingHours}
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-blue-900 mb-2">{t.specialties}:</h4>
                    <div className="flex flex-wrap gap-2">
                      {branch.specialties.map((specialty, idx) => (
                        <span key={idx} className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {branch.features.map((feature, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold py-2 px-4 rounded-lg transition-all duration-300 text-sm transform hover:scale-105">
                      {t.callNow}
                    </button>
                    <button className="flex-1 border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-900 font-bold py-2 px-4 rounded-lg transition-all duration-300 text-sm transform hover:scale-105">
                      {t.directions}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Branch Details */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Branch Image */}
                <div className="relative h-64 lg:h-full overflow-hidden">
                  <img
                    src={branches[selectedBranch].image}
                    alt={branches[selectedBranch].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h2 className="text-2xl font-bold mb-2">{branches[selectedBranch].name}</h2>
                    <p className="text-sm opacity-90">{branches[selectedBranch].address}</p>
                  </div>
                </div>

                {/* Branch Details */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 font-medium">{branches[selectedBranch].rating}</span>
                      <span className="ml-2 text-gray-600">({t.rating})</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-900">{branches[selectedBranch].customers}</div>
                      <div className="text-sm text-gray-600">{t.customers}</div>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">{t.phone}:</span>
                      <span className="font-medium">{branches[selectedBranch].phone}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">{t.workingHours}:</span>
                      <span className="font-medium">{branches[selectedBranch].workingHours}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">{t.address}:</span>
                      <span className="font-medium text-right">{branches[selectedBranch].address}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                      <Phone className="w-4 h-4 mr-2" />
                      {t.callNow}
                    </button>
                    <button className="flex-1 border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                      <Navigation className="w-4 h-4 mr-2" />
                      {t.directions}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '15+', label: 'Branches', icon: MapPin },
              { number: '10000+', label: 'Happy Customers', icon: Users },
              { number: '4.8', label: 'Average Rating', icon: Star },
              { number: '25+', label: 'Years Experience', icon: Award }
            ].map((stat, index) => (
              <div key={index} className="text-white group">
                <div className={`w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 ${
                  statsInView ? 'animate-scale-in' : 'opacity-0'
                }`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <stat.icon className="text-blue-900" size={24} />
                </div>
                <div className="text-3xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                <div className="text-gray-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Branches; 