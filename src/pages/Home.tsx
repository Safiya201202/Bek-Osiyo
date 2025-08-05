import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Star, Clock, Users, Award, ArrowRight, Play } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

interface HomeProps {
  language: string;
}

const Home: React.FC<HomeProps> = ({ language }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const translations = {
    en: {
      heroTitle: 'Authentic Uzbek Cuisine',
      heroSubtitle: 'Experience the Rich Flavors of Traditional Uzbekistan',
      heroDescription: 'From the legendary Plov to handmade Manti, discover centuries-old recipes passed down through generations.',
      orderNow: 'Order Now',
      exploreMenu: 'Explore Menu',
      whyChoose: 'Why Choose Bek Osiyo?',
      freshIngredients: 'Fresh Ingredients',
      freshDesc: 'Only the finest, locally-sourced ingredients',
      traditionalRecipes: 'Traditional Recipes',
      traditionalDesc: 'Authentic dishes prepared by master chefs',
      fastDelivery: 'Fast Delivery',
      fastDesc: 'Hot, fresh meals delivered to your door',
      excellentService: 'Excellent Service',
      serviceDesc: 'Outstanding hospitality in true Uzbek tradition',
      featuredDishes: 'Featured Dishes',
      specialties: 'Our Specialties',
      viewAll: 'View All Dishes',
      testimonials: 'What Our Customers Say',
      stats: {
        customers: 'Happy Customers',
        dishes: 'Traditional Dishes',
        branches: 'Branches',
        experience: 'Years of Experience'
      }
    },
    uz: {
      heroTitle: 'Asl O\'zbek Taomlar',
      heroSubtitle: 'An\'anaviy O\'zbekiston ta\'mlarini his eting',
      heroDescription: 'Afsonaviy Palovdan qo\'lda tayyorlangan Mantigacha, avloddan-avlodga o\'tib kelgan asrlik retseptlarni kashf eting.',
      orderNow: 'Hoziroq buyurtma bering',
      exploreMenu: 'Menyuni ko\'rish',
      whyChoose: 'Nega Bek Osiyoni tanlaysiz?',
      freshIngredients: 'Yangi Mahsulotlar',
      freshDesc: 'Faqat eng yaxshi, mahalliy mahsulotlar',
      traditionalRecipes: 'An\'anaviy Retseptlar',
      traditionalDesc: 'Mohir oshpazlar tomonidan tayyorlangan asl taomlar',
      fastDelivery: 'Tez Yetkazib Berish',
      fastDesc: 'Issiq, yangi taomlar uyingizgacha',
      excellentService: 'Mukammal Xizmat',
      serviceDesc: 'Asl o\'zbek an\'analarida ajoyib mehmondo\'stlik',
      featuredDishes: 'Mashhur Taomlar',
      specialties: 'Bizning Maxsus Taomlarimiz',
      viewAll: 'Barcha taomlarni ko\'rish',
      testimonials: 'Mijozlarimiz nima deyishadi',
      stats: {
        customers: 'Baxtli Mijozlar',
        dishes: 'An\'anaviy Taomlar',
        branches: 'Filiallar',
        experience: 'Yillik Tajriba'
      }
    },
    ru: {
      heroTitle: 'Подлинная Узбекская Кухня',
      heroSubtitle: 'Ощутите богатые вкусы традиционного Узбекистана',
      heroDescription: 'От легендарного Плова до рукодельных Манты, откройте для себя вековые рецепты, передаваемые из поколения в поколение.',
      orderNow: 'Заказать сейчас',
      exploreMenu: 'Посмотреть меню',
      whyChoose: 'Почему выбирают Bek Osiyo?',
      freshIngredients: 'Свежие Ингредиенты',
      freshDesc: 'Только лучшие местные продукты',
      traditionalRecipes: 'Традиционные Рецепты',
      traditionalDesc: 'Подлинные блюда от мастеров-поваров',
      fastDelivery: 'Быстрая Доставка',
      fastDesc: 'Горячие, свежие блюда прямо к вашей двери',
      excellentService: 'Отличный Сервис',
      serviceDesc: 'Выдающееся гостеприимство в духе узбекских традиций',
      featuredDishes: 'Рекомендуемые Блюда',
      specialties: 'Наши Фирменные Блюда',
      viewAll: 'Посмотреть все блюда',
      testimonials: 'Что говорят наши клиенты',
      stats: {
        customers: 'Довольных Клиентов',
        dishes: 'Традиционных Блюд',
        branches: 'Филиалов',
        experience: 'Лет Опыта'
      }
    }
  };

  const t = translations[language as keyof typeof translations];

  const heroImages = [
    'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ];

  const featuredDishes = [
    {
      name: 'Plov',
      description: 'Traditional Uzbek rice dish with tender lamb and aromatic spices',
      price: '$12.99',
      image: 'https://images.pexels.com/photos/6419714/pexels-photo-6419714.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Lagman',
      description: 'Hand-pulled noodle soup with vegetables and meat',
      price: '$9.99',
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Manti',
      description: 'Steamed dumplings filled with seasoned meat and onions',
      price: '$8.99',
      image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Shashlik',
      description: 'Grilled meat skewers marinated in traditional spices',
      price: '$11.99',
      image: 'https://images.pexels.com/photos/8629067/pexels-photo-8629067.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const testimonials = [
    {
      name: 'Alisher Karimov',
      comment: 'The most authentic Uzbek food I\'ve had outside of my grandmother\'s kitchen!',
      rating: 5,
      location: 'Tashkent'
    },
    {
      name: 'Sarah Johnson',
      comment: 'Amazing flavors and excellent service. The plov is absolutely incredible!',
      rating: 5,
      location: 'Tourist from USA'
    },
    {
      name: 'Nodira Islamova',
      comment: 'Feels like home. The traditional recipes are preserved perfectly.',
      rating: 5,
      location: 'Samarkand'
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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            >
              <img
                src={image}
                alt={`Hero ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
            </div>
          ))}
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Removed decorative circular elements */}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <span className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold rounded-full text-sm shadow-lg transform hover:scale-105 transition-all duration-300">
                  Authentic • Traditional • Delicious
                </span>
              </div>
              
              {/* Main Title */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 animate-fade-in-up leading-tight" style={{ animationDelay: '0.4s' }}>
                {t.heroTitle}
              </h1>
              
              {/* Subtitle */}
              <h2 className="text-xl md:text-2xl lg:text-3xl text-yellow-400 mb-8 animate-fade-in-up font-medium" style={{ animationDelay: '0.6s' }}>
                {t.heroSubtitle}
              </h2>
              
              {/* Description */}
              <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                {t.heroDescription}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: '1s' }}>
                <Link
                  to="/order"
                  className="group bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center min-w-[200px] shadow-lg"
                >
                  {t.orderNow}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
                </Link>
                <Link
                  to="/menu"
                  className="group border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center min-w-[200px] backdrop-blur-sm hover:backdrop-blur-none"
                >
                  {t.exploreMenu}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Removed slide indicators */}

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10000+', label: t.stats.customers },
              { number: '50+', label: t.stats.dishes },
              { number: '15', label: t.stats.branches },
              { number: '25+', label: t.stats.experience }
            ].map((stat, index) => (
              <div key={index} className="text-white group">
                <div className={`text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-400 mb-3 transition-all duration-500 ${
                  statsInView ? 'animate-count-up' : 'opacity-0'
                } group-hover:scale-110`}>
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-200 group-hover:text-white transition-colors duration-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-400/5 to-red-500/5 rounded-full -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-400/5 to-blue-600/5 rounded-full translate-y-40 -translate-x-40"></div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
              {t.whyChoose}
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ChefHat,
                title: t.freshIngredients,
                description: t.freshDesc,
                color: 'text-yellow-500',
                bgColor: 'bg-yellow-50'
              },
              {
                icon: Award,
                title: t.traditionalRecipes,
                description: t.traditionalDesc,
                color: 'text-red-500',
                bgColor: 'bg-red-50'
              },
              {
                icon: Clock,
                title: t.fastDelivery,
                description: t.fastDesc,
                color: 'text-blue-500',
                bgColor: 'bg-blue-50'
              },
              {
                icon: Users,
                title: t.excellentService,
                description: t.serviceDesc,
                color: 'text-green-500',
                bgColor: 'bg-green-50'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`${feature.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group ${
                  inView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-20 h-20 ${feature.color} bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={feature.color} size={36} />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4 text-center group-hover:text-blue-700 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23dc2626' fill-opacity='0.1'%3E%3Cpath d='M20 20c0 11.046-8.954 20-20 20s-20-8.954-20-20 8.954-20 20-20 20 8.954 20 20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
              {t.featuredDishes}
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">{t.specialties}</p>
            <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {featuredDishes.map((dish, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-yellow-400 text-blue-900 font-bold px-3 py-1 rounded-full text-sm transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {dish.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">{dish.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-yellow-500">{dish.price}</span>
                    <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold py-2 px-4 rounded-full transition-all duration-300 text-sm transform hover:scale-105 shadow-md">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/menu"
              className="inline-flex items-center bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg group"
            >
              {t.viewAll}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40zm0-40h2l-2 2V0zm0 4l4-4h2l-6 6V4zm0 4l8-8h2L40 10V8zm0 4L52 0h2L40 14v-2zm0 4L56 0h2L40 18v-2zm0 4L60 0h2L40 22v-2zm0 4L64 0h2L40 26v-2zm0 4L68 0h2L40 30v-2zm0 4L72 0h2L40 34v-2zm0 4L76 0h2L40 38v-2zm0 4L80 0v2L42 40h-2zm4 0L80 4v2L46 40h-2zm4 0L80 8v2L50 40h-2zm4 0l28-28v2L54 40h-2zm4 0l24-24v2L58 40h-2zm4 0l20-20v2L62 40h-2zm4 0l16-16v2L66 40h-2zm4 0l12-12v2L70 40h-2zm4 0l8-8v2l-6 6h-2zm4 0l4-4v2l-2 2h-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.testimonials}
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 group border border-white/20"
              >
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-white mb-6 italic leading-relaxed text-lg group-hover:text-gray-100 transition-colors duration-300">
                  "{testimonial.comment}"
                </p>
                <div>
                  <p className="text-yellow-400 font-bold text-lg">{testimonial.name}</p>
                  <p className="text-gray-300 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;