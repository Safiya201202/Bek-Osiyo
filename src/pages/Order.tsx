import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { 
  ShoppingCart, 
  Clock, 
  MapPin, 
  Phone, 
  CreditCard, 
  Truck, 
  CheckCircle, 
  Star, 
  ArrowRight, 
  Plus, 
  Minus,
  Calendar,
  Clock as ClockIcon,
  User,
  Mail,
  MessageSquare,
  Shield,
  Award,
  Heart,
  Check
} from 'lucide-react';

interface OrderProps {
  language: string;
}

const Order: React.FC<OrderProps> = ({ language }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<Array<{id: number, name: string, price: number, quantity: number, image: string}>>([]);
  const [showAddedNotification, setShowAddedNotification] = useState<number | null>(null);

  const translations = {
    en: {
      title: 'Order Your Favorite Uzbek Cuisine',
      subtitle: 'Fresh, authentic dishes delivered to your door',
      categories: {
        all: 'All Dishes',
        plov: 'Plov & Rice',
        soups: 'Soups',
        meat: 'Meat Dishes',
        vegetarian: 'Vegetarian',
        desserts: 'Desserts',
        drinks: 'Drinks'
      },
      addToCart: 'Add to Cart',
      addedToCart: 'Added to Cart!',
      viewCart: 'View Cart',
      checkout: 'Checkout',
      delivery: 'Delivery',
      pickup: 'Pickup',
      payment: 'Payment',
      orderSummary: 'Order Summary',
      total: 'Total',
      placeOrder: 'Place Order',
      estimatedTime: 'Estimated Delivery Time',
      minutes: 'minutes',
      freeDelivery: 'Free Delivery',
      over: 'over',
      deliveryFee: 'Delivery Fee',
      popular: 'Popular',
      spicy: 'Spicy',
      vegetarian: 'Vegetarian',
      prepTime: 'Prep Time'
    },
    uz: {
      title: 'Sevimli O\'zbek Taomlarini Buyurtma Bering',
      subtitle: 'Yangi, asl taomlar uyingizgacha yetkazib beriladi',
      categories: {
        all: 'Barcha Taomlar',
        plov: 'Palov va Guruch',
        soups: 'Shorvalar',
        meat: 'Go\'shtli Taomlar',
        vegetarian: 'Vegetarian',
        desserts: 'Shirinliklar',
        drinks: 'Ichimliklar'
      },
      addToCart: 'Savatga qo\'shish',
      addedToCart: 'Savatga qo\'shildi!',
      viewCart: 'Savatni ko\'rish',
      checkout: 'To\'lov',
      delivery: 'Yetkazib berish',
      pickup: 'Olib ketish',
      payment: 'To\'lov',
      orderSummary: 'Buyurtma xulosasi',
      total: 'Jami',
      placeOrder: 'Buyurtma berish',
      estimatedTime: 'Taxminiy yetkazib berish vaqti',
      minutes: 'daqiqa',
      freeDelivery: 'Bepul yetkazib berish',
      over: 'dan ortiq',
      deliveryFee: 'Yetkazib berish to\'lovi',
      popular: 'Mashhur',
      spicy: 'Achchiq',
      vegetarian: 'Vegetarian',
      prepTime: 'Tayyorlash vaqti'
    },
    ru: {
      title: 'Закажите Ваши Любимые Узбекские Блюда',
      subtitle: 'Свежие, аутентичные блюда доставлены к вашей двери',
      categories: {
        all: 'Все Блюда',
        plov: 'Плов и Рис',
        soups: 'Супы',
        meat: 'Мясные Блюда',
        vegetarian: 'Вегетарианские',
        desserts: 'Десерты',
        drinks: 'Напитки'
      },
      addToCart: 'Добавить в корзину',
      addedToCart: 'Добавлено в корзину!',
      viewCart: 'Посмотреть корзину',
      checkout: 'Оформить заказ',
      delivery: 'Доставка',
      pickup: 'Самовывоз',
      payment: 'Оплата',
      orderSummary: 'Сводка заказа',
      total: 'Итого',
      placeOrder: 'Разместить заказ',
      estimatedTime: 'Примерное время доставки',
      minutes: 'минут',
      freeDelivery: 'Бесплатная доставка',
      over: 'свыше',
      deliveryFee: 'Плата за доставку',
      popular: 'Популярное',
      spicy: 'Острое',
      vegetarian: 'Вегетарианское',
      prepTime: 'Время приготовления'
    }
  };

  const t = translations[language as keyof typeof translations];

  const categories = [
    { id: 'all', name: t.categories.all, icon: '🍽️' },
    { id: 'plov', name: t.categories.plov, icon: '🍚' },
    { id: 'soups', name: t.categories.soups, icon: '🥣' },
    { id: 'meat', name: t.categories.meat, icon: '🥩' },
    { id: 'vegetarian', name: t.categories.vegetarian, icon: '🥬' },
    { id: 'desserts', name: t.categories.desserts, icon: '🍰' },
    { id: 'drinks', name: t.categories.drinks, icon: '🥤' }
  ];

  const dishes = [
    {
      id: 1,
      name: 'Uzbek Plov',
      description: 'Traditional rice dish with tender lamb and aromatic spices',
      price: 25000,
      image: 'https://images.pexels.com/photos/6419714/pexels-photo-6419714.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'plov',
      rating: 4.9,
      prepTime: 25,
      spicy: false,
      popular: true
    },
    {
      id: 2,
      name: 'Lagman Soup',
      description: 'Hand-pulled noodle soup with vegetables and meat',
      price: 18000,
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'soups',
      rating: 4.7,
      prepTime: 20,
      spicy: true,
      popular: true
    },
    {
      id: 3,
      name: 'Manti',
      description: 'Steamed dumplings filled with seasoned meat and onions',
      price: 15000,
      image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'meat',
      rating: 4.8,
      prepTime: 15,
      spicy: false,
      popular: true
    },
    {
      id: 4,
      name: 'Shashlik',
      description: 'Grilled meat skewers marinated in traditional spices',
      price: 22000,
      image: 'https://images.pexels.com/photos/8629067/pexels-photo-8629067.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'meat',
      rating: 4.6,
      prepTime: 30,
      spicy: false,
      popular: false
    },
    {
      id: 5,
      name: 'Somsa',
      description: 'Flaky pastry filled with meat and onions, baked to perfection',
      price: 8000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'meat',
      rating: 4.5,
      prepTime: 20,
      spicy: false,
      popular: true
    },
    {
      id: 6,
      name: 'Chuchvara',
      description: 'Small dumplings in clear broth with herbs and spices',
      price: 12000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'soups',
      rating: 4.4,
      prepTime: 18,
      spicy: false,
      popular: false
    },
    {
      id: 7,
      name: 'Naryn',
      description: 'Hand-rolled noodles with horse meat and aromatic spices',
      price: 20000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'meat',
      rating: 4.7,
      prepTime: 25,
      spicy: true,
      popular: false
    },
    {
      id: 8,
      name: 'Dimlama',
      description: 'Stewed vegetables with tender meat in rich sauce',
      price: 16000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'vegetarian',
      rating: 4.3,
      prepTime: 35,
      spicy: false,
      popular: false
    },
    {
      id: 9,
      name: 'Halva',
      description: 'Traditional sweet dessert made with sesame seeds and honey',
      price: 6000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'desserts',
      rating: 4.6,
      prepTime: 10,
      spicy: false,
      popular: true
    },
    {
      id: 10,
      name: 'Green Tea',
      description: 'Traditional Uzbek green tea served with sweets',
      price: 3000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'drinks',
      rating: 4.8,
      prepTime: 5,
      spicy: false,
      popular: true
    },
    {
      id: 11,
      name: 'Kazan Kebab',
      description: 'Lamb cooked in traditional kazan with vegetables',
      price: 28000,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'meat',
      rating: 4.9,
      prepTime: 40,
      spicy: false,
      popular: true
    },
    {
      id: 12,
      name: 'Uzbek Bread',
      description: 'Fresh traditional bread baked in tandoor oven',
      price: 4000,
      image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'vegetarian',
      rating: 4.7,
      prepTime: 15,
      spicy: false,
      popular: true
    }
  ];

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('uzbekCart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setCart([]);
      }
    }
  }, []);

  const addToCart = (dish: any) => {
    console.log('=== ADD TO CART START ===');
    console.log('Dish to add:', dish);
    
    // Get existing cart from localStorage
    const existingCart = localStorage.getItem('uzbekCart');
    let currentCart = existingCart ? JSON.parse(existingCart) : [];
    
    console.log('Existing cart:', currentCart);
    
    // Check if item already exists in cart
    const existingItem = currentCart.find((item: any) => item.id === dish.id);
    
    if (existingItem) {
      // Update quantity if item exists
      currentCart = currentCart.map((item: any) => 
        item.id === dish.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      console.log('Updated existing item quantity');
    } else {
      // Add new item to cart
      const cartItem = {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        quantity: 1,
        image: dish.image,
        category: dish.category,
        rating: dish.rating
      };
      currentCart = [...currentCart, cartItem];
      console.log('Added new item to cart:', cartItem);
    }
    
    // Save to localStorage
    localStorage.setItem('uzbekCart', JSON.stringify(currentCart));
    console.log('Saved to localStorage:', currentCart);
    
    // Update local state
    setCart(currentCart);
    console.log('Updated local cart state');
    
    // Show notification
    setShowAddedNotification(dish.id);
    setTimeout(() => setShowAddedNotification(null), 2000);
    
    console.log('=== ADD TO CART END ===');
    
    // Navigate to cart page
    setTimeout(() => {
      window.location.href = '/cart';
    }, 1000);
  };

  const removeFromCart = (dishId: number) => {
    setCart(prev => prev.filter(item => item.id !== dishId));
  };

  const updateQuantity = (dishId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(dishId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === dishId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cartTotal > 25 ? 0 : 3.99;
  const finalTotal = cartTotal + deliveryFee;

  const filteredDishes = selectedCategory === 'all' 
    ? dishes 
    : dishes.filter(dish => dish.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="pt-12">
                <ShoppingCart className="w-16 h-16 text-yellow-400 mx-auto" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              {t.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {t.subtitle}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full mb-8"></div>
            
            {/* Cart Indicator */}
            <div className="text-center mb-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <ShoppingCart className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-medium">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} in cart
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filter */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  } animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Dishes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" ref={ref}>
            {filteredDishes.map((dish, index) => (
              <div
                key={dish.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {dish.popular && (
                      <span className="bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-xs font-bold">
                        {t.popular}
                      </span>
                    )}
                    {dish.spicy && (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        {t.spicy}
                      </span>
                    )}
                    {dish.category === 'vegetarian' && (
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        {t.vegetarian}
                      </span>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-bold text-gray-800">{dish.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{dish.name}</h3>
                    <span className="text-2xl font-bold text-blue-900">{dish.price} so'm</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{dish.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{dish.prepTime} {t.minutes}</span>
                    </div>
                  </div>
                  
                                      <button
                      onClick={() => addToCart(dish)}
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
                    >
                      {showAddedNotification === dish.id ? (
                        <div className="flex items-center justify-center animate-fade-in-up">
                          <div className="flex items-center space-x-2 text-white">
                            <Check className="w-5 h-5" />
                            <span className="font-bold">{t.addedToCart}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="flex items-center justify-center">
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          {t.addToCart}
                        </span>
                      )}
                    </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Order; 