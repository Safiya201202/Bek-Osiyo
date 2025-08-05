import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Users, Award, Clock, MapPin, Heart, Star, ChefHat, Shield, Globe, Phone, Mail } from 'lucide-react';

interface AboutProps {
  language: string;
}

const About: React.FC<AboutProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('story');

  const translations = {
    en: {
      title: 'About Bek Osiyo',
      subtitle: 'Discover Our Story, Mission, and Passion for Authentic Uzbek Cuisine',
      story: {
        title: 'Our Story',
        content: 'Founded in 1998, Bek Osiyo began as a small family restaurant with a big dream: to bring the authentic flavors of Uzbekistan to the world.'
      },
      mission: {
        title: 'Our Mission',
        content: 'We are committed to preserving the rich culinary heritage of Uzbekistan while making it accessible to everyone.'
      },
      values: {
        title: 'Our Values',
        authenticity: 'Authenticity',
        quality: 'Quality',
        hospitality: 'Hospitality',
        innovation: 'Innovation'
      },
      stats: {
        customers: 'Happy Customers',
        dishes: 'Traditional Dishes',
        branches: 'Branches',
        experience: 'Years of Experience'
      }
    },
    uz: {
      title: 'Bek Osiyo Haqida',
      subtitle: 'Bizning Hikoyamiz, Vazifamiz va O\'zbek Taomlariga Muhabbatimizni Kashing',
      story: {
        title: 'Bizning Hikoyamiz',
        content: '1998-yilda tashkil topgan Bek Osiyo kichik oilaviy restoran sifatida katta orzu bilan boshlandi: O\'zbekistonning asl ta\'mlarini dunyoga olib kelish.'
      },
      mission: {
        title: 'Bizning Vazifamiz',
        content: 'Biz O\'zbekistonning boy oshpazlik merosini saqlash va uni hammaga qulay qilishga majburmiz.'
      },
      values: {
        title: 'Bizning Qadriyatlarimiz',
        authenticity: 'Asllik',
        quality: 'Sifat',
        hospitality: 'Mehmondo\'stlik',
        innovation: 'Yangilik'
      },
      stats: {
        customers: 'Baxtli Mijozlar',
        dishes: 'An\'anaviy Taomlar',
        branches: 'Filiallar',
        experience: 'Yillik Tajriba'
      }
    },
    ru: {
      title: 'О Bek Osiyo',
      subtitle: 'Узнайте Нашу Историю, Миссию и Страсть к Аутентичной Узбекской Кухне',
      story: {
        title: 'Наша История',
        content: 'Основанный в 1998 году, Bek Osiyo начался как небольшой семейный ресторан с большой мечтой: принести аутентичные вкусы Узбекистана в мир.'
      },
      mission: {
        title: 'Наша Миссия',
        content: 'Мы стремимся сохранить богатое кулинарное наследие Узбекистана, делая его доступным для всех.'
      },
      values: {
        title: 'Наши Ценности',
        authenticity: 'Аутентичность',
        quality: 'Качество',
        hospitality: 'Гостеприимство',
        innovation: 'Инновации'
      },
      stats: {
        customers: 'Довольных Клиентов',
        dishes: 'Традиционных Блюд',
        branches: 'Филиалов',
        experience: 'Лет Опыта'
      }
    }
  };

  const t = translations[language as keyof typeof translations];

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
      <section className="relative py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-12">
            <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="mb-6">
                <Users className="w-16 h-16 text-yellow-400 mx-auto" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {t.title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8">
                {t.subtitle}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              {[
                { number: '10000+', label: t.stats.customers },
                { number: '50+', label: t.stats.dishes },
                { number: '15', label: t.stats.branches },
                { number: '25+', label: t.stats.experience }
              ].map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 animate-fade-in-up" style={{ animationDelay: `${0.4 + index * 0.2}s` }}>
                  <div className="text-3xl font-bold text-yellow-400 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story & Mission Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { id: 'story', label: t.story.title, icon: '📖' },
                { id: 'mission', label: t.mission.title, icon: '🎯' },
                { id: 'values', label: t.values.title, icon: '💎' }
              ].map((tab, index) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {activeTab === 'story' && (
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">{t.story.title}</h2>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">{t.story.content}</p>
                </div>
              )}

              {activeTab === 'mission' && (
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">{t.mission.title}</h2>
                  <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">{t.mission.content}</p>
                </div>
              )}

              {activeTab === 'values' && (
                <div>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">{t.values.title}</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { title: t.values.authenticity, icon: Shield, color: 'text-blue-500' },
                      { title: t.values.quality, icon: Star, color: 'text-yellow-500' },
                      { title: t.values.hospitality, icon: Heart, color: 'text-red-500' },
                      { title: t.values.innovation, icon: Globe, color: 'text-green-500' }
                    ].map((value, index) => (
                      <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                        <div className={`w-12 h-12 ${value.color} bg-opacity-10 rounded-full flex items-center justify-center mb-4`}>
                          <value.icon className={value.color} size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-blue-900">{value.title}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 mb-6">The People Behind the Magic</p>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alisher Karimov',
                position: 'Master Chef',
                image: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?auto=compress&cs=tinysrgb&w=400',
                specialty: 'Traditional Plov'
              },
              {
                name: 'Nodira Islamova',
                position: 'Restaurant Manager',
                image: 'https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=400',
                specialty: 'Customer Service'
              },
              {
                name: 'Rustam Toshmatov',
                position: 'Sous Chef',
                image: 'https://images.pexels.com/photos/3814533/pexels-photo-3814533.jpeg?auto=compress&cs=tinysrgb&w=400',
                specialty: 'Grilled Dishes'
              }
            ].map((member, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group ${
                  inView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{member.name}</h3>
                  <p className="text-yellow-500 font-medium mb-2">{member.position}</p>
                  <p className="text-gray-500 text-sm">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Get in Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Phone, label: 'Phone', value: '+998 78 150 40 40', color: 'text-blue-500' },
              { icon: Mail, label: 'Email', value: 'info@hullasbek.com', color: 'text-yellow-500' },
              { icon: MapPin, label: 'Address', value: 'Tashkent, Uzbekistan', color: 'text-red-500' },
              { icon: Clock, label: 'Hours', value: 'Daily 10AM-10PM', color: 'text-green-500' }
            ].map((contact, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-12 h-12 ${contact.color} bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <contact.icon className={contact.color} size={24} />
                </div>
                <h4 className="font-bold text-blue-900 mb-2">{contact.label}</h4>
                <p className="text-gray-600">{contact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 