import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard, Truck, MapPin, Phone, Clock, Star, Heart } from 'lucide-react';

interface CartProps {
  language: string;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
  rating: number;
}

const translations = {
  en: {
    title: 'Shopping Cart',
    subtitle: 'Your delicious order awaits',
    emptyCart: 'Your cart is empty',
    emptyCartSubtitle: 'Add some delicious Uzbek dishes to get started!',
    total: 'Total',
    subtotal: 'Subtotal',
    delivery: 'Delivery',
    tax: 'Tax',
    checkout: 'Proceed to Checkout',
    remove: 'Remove',
    quantity: 'Quantity',
    deliveryOptions: 'Delivery Options',
    paymentMethods: 'Payment Methods',
    orderSummary: 'Order Summary',
    estimatedDelivery: 'Estimated Delivery',
    orderNow: 'Place Order',
    orderSuccess: 'Order Placed Successfully!',
    orderSuccessSubtitle: 'Your delicious food is being prepared!',
    continueShopping: 'Continue Shopping',
    cashOnDelivery: 'Cash on Delivery',
    cardPayment: 'Card Payment',
    homeDelivery: 'Home Delivery',
    pickup: 'Pickup',
    address: 'Delivery Address',
    phone: 'Phone Number',
    specialInstructions: 'Special Instructions',
    addNote: 'Add a note for your order...',
    items: 'items',
    item: 'item',
    free: 'Free',
    minutes: 'minutes',
    today: 'Today',
    tomorrow: 'Tomorrow',
    browseMenu: 'Browse Menu'
  },
  uz: {
    title: 'Savat',
    subtitle: 'Sizning mazali buyurtmangiz kutyapti',
    emptyCart: 'Savat bo\'sh',
    emptyCartSubtitle: 'Boshlash uchun mazali o\'zbek taomlarini qo\'shing!',
    total: 'Jami',
    subtotal: 'Oraliq summa',
    delivery: 'Yetkazib berish',
    tax: 'Soliq',
    checkout: 'Buyurtma berish',
    remove: 'O\'chirish',
    quantity: 'Miqdori',
    deliveryOptions: 'Yetkazib berish turlari',
    paymentMethods: 'To\'lov turlari',
    orderSummary: 'Buyurtma xulosasi',
    estimatedDelivery: 'Taxminiy yetkazib berish',
    orderNow: 'Buyurtma berish',
    orderSuccess: 'Buyurtma muvaffaqiyatli berildi!',
    orderSuccessSubtitle: 'Sizning mazali ovqatingiz tayyorlanmoqda!',
    continueShopping: 'Xarid qilishda davom etish',
    cashOnDelivery: 'Yetkazib berishda to\'lov',
    cardPayment: 'Karta orqali to\'lov',
    homeDelivery: 'Uyga yetkazib berish',
    pickup: 'Olib ketish',
    address: 'Yetkazib berish manzili',
    phone: 'Telefon raqami',
    specialInstructions: 'Maxsus ko\'rsatmalar',
    addNote: 'Buyurtmangiz uchun izoh qo\'shing...',
    items: 'ta mahsulot',
    item: 'ta mahsulot',
    free: 'Bepul',
    minutes: 'daqiqa',
    today: 'Bugun',
    tomorrow: 'Ertaga',
    browseMenu: 'Menyuni ko\'rish'
  },
  ru: {
    title: 'Корзина',
    subtitle: 'Ваш вкусный заказ ждет',
    emptyCart: 'Корзина пуста',
    emptyCartSubtitle: 'Добавьте вкусные узбекские блюда для начала!',
    total: 'Итого',
    subtotal: 'Подытог',
    delivery: 'Доставка',
    tax: 'Налог',
    checkout: 'Оформить заказ',
    remove: 'Удалить',
    quantity: 'Количество',
    deliveryOptions: 'Варианты доставки',
    paymentMethods: 'Способы оплаты',
    orderSummary: 'Сводка заказа',
    estimatedDelivery: 'Примерная доставка',
    orderNow: 'Разместить заказ',
    orderSuccess: 'Заказ успешно размещен!',
    orderSuccessSubtitle: 'Ваша вкусная еда готовится!',
    continueShopping: 'Продолжить покупки',
    cashOnDelivery: 'Наличными при доставке',
    cardPayment: 'Оплата картой',
    homeDelivery: 'Доставка на дом',
    pickup: 'Самовывоз',
    address: 'Адрес доставки',
    phone: 'Номер телефона',
    specialInstructions: 'Особые указания',
    addNote: 'Добавьте заметку к заказу...',
    items: 'товаров',
    item: 'товар',
    free: 'Бесплатно',
    minutes: 'минут',
    today: 'Сегодня',
    tomorrow: 'Завтра',
    browseMenu: 'Просмотреть меню'
  }
};

const Cart: React.FC<CartProps> = ({ language }) => {
  const t = translations[language as keyof typeof translations];
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [showSuccess, setShowSuccess] = useState(false);
  const [removingItem, setRemovingItem] = useState<number | null>(null);

  // Load cart items from localStorage on component mount
  useEffect(() => {
    console.log('=== CART COMPONENT MOUNTED ===');
    
    const loadCart = () => {
      console.log('Loading cart from localStorage...');
      const savedCart = localStorage.getItem('uzbekCart');
      console.log('Raw savedCart:', savedCart);
      
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          console.log('Successfully parsed cart:', parsedCart);
          console.log('Cart items count:', parsedCart.length);
          setCartItems(parsedCart);
          console.log('Set cart items state');
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
          setCartItems([]);
        }
      } else {
        console.log('No cart found in localStorage');
        setCartItems([]);
      }
    };

    // Load immediately
    loadCart();
    
    // Also load after a short delay to ensure localStorage is updated
    setTimeout(() => {
      console.log('Reloading cart after delay...');
      loadCart();
    }, 500);
    
    // Listen for storage changes (when cart is updated from other pages)
    const handleStorageChange = (e: StorageEvent) => {
      console.log('Storage event detected:', e);
      if (e.key === 'uzbekCart') {
        console.log('uzbekCart changed, reloading...');
        loadCart();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Save cart items to localStorage whenever cart changes
  useEffect(() => {
    console.log('Cart items changed, saving to localStorage:', cartItems);
    localStorage.setItem('uzbekCart', JSON.stringify(cartItems));
    console.log('Saved to localStorage');
  }, [cartItems]);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = deliveryMethod === 'home' ? 5000 : 0;
  const tax = subtotal * 0.15;
  const total = subtotal + deliveryFee + tax;

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    
    const updatedItems = cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updatedItems);
    localStorage.setItem('uzbekCart', JSON.stringify(updatedItems));
    console.log('Updated quantity for item:', id, 'new quantity:', newQuantity);
  };

  const removeItem = (id: number) => {
    setRemovingItem(id);
    setTimeout(() => {
      const updatedItems = cartItems.filter(item => item.id !== id);
      setCartItems(updatedItems);
      localStorage.setItem('uzbekCart', JSON.stringify(updatedItems));
      setRemovingItem(null);
      console.log('Removed item from cart:', id);
    }, 300);
  };

  const placeOrder = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setCartItems([]);
      localStorage.removeItem('uzbekCart'); // Clear cart from localStorage
    }, 3000);
  };

  // Debug function to clear localStorage
  const clearCart = () => {
    console.log('Clearing cart...');
    localStorage.removeItem('uzbekCart');
    setCartItems([]);
    console.log('Cart cleared');
  };

  // Debug function to check localStorage
  const checkLocalStorage = () => {
    console.log('=== CHECKING LOCALSTORAGE ===');
    const savedCart = localStorage.getItem('uzbekCart');
    console.log('Raw localStorage:', savedCart);
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        console.log('Parsed localStorage:', parsed);
        console.log('Cart items count:', parsed.length);
      } catch (error) {
        console.error('Error parsing localStorage:', error);
      }
    } else {
      console.log('No data in localStorage');
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
        <div className="text-center text-white animate-fade-in-up">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">{t.orderSuccess}</h1>
          <p className="text-xl mb-8">{t.orderSuccessSubtitle}</p>
          <div className="flex justify-center space-x-4">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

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
            
            {/* Progress Bar */}
            <div className="max-w-md mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="flex justify-between text-sm text-gray-300 mb-2">
                <span>{cartItems.length} {cartItems.length === 1 ? t.item : t.items}</span>
                <span>{Math.round((cartItems.length / 5) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((cartItems.length / 5) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 animate-fade-in-up">
                  <ShoppingCart className="w-24 h-24 text-gray-400 mx-auto mb-6" />
                  <h2 className="text-2xl font-bold text-gray-600 mb-4">{t.emptyCart}</h2>
                  <p className="text-gray-500 mb-8">{t.emptyCartSubtitle}</p>
                                     <div className="space-y-4">
                     <a 
                       href="/order" 
                       className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105 inline-block"
                     >
                       {t.browseMenu}
                     </a>
                     <button
                       onClick={clearCart}
                       className="bg-red-500 text-white px-4 py-2 rounded-full text-sm hover:bg-red-600 transition-all duration-300"
                     >
                       Clear Cart (Debug)
                     </button>
                     <button
                       onClick={checkLocalStorage}
                       className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-600 transition-all duration-300"
                     >
                       Check localStorage (Debug)
                     </button>
                   </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <div
                      key={item.id}
                      className={`bg-white rounded-2xl shadow-lg p-6 transform transition-all duration-500 ${
                        removingItem === item.id ? 'scale-95 opacity-50 -translate-x-full' : 'scale-100 opacity-100 translate-x-0'
                      } animate-fade-in-up`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center space-x-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl shadow-md"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800 mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">{item.rating}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-white transition-all duration-300"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="text-lg font-bold text-gray-800 min-w-[2rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-white transition-all duration-300"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span className="text-lg font-bold text-blue-900">
                                {item.price * item.quantity} so'm
                              </span>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="text-red-500 hover:text-red-700 transition-colors duration-300"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.orderSummary}</h2>
                
                {/* Delivery Options */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">{t.deliveryOptions}</h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="delivery"
                        value="home"
                        checked={deliveryMethod === 'home'}
                        onChange={(e) => setDeliveryMethod(e.target.value)}
                        className="text-yellow-500"
                      />
                      <Truck className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{t.homeDelivery}</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="delivery"
                        value="pickup"
                        checked={deliveryMethod === 'pickup'}
                        onChange={(e) => setDeliveryMethod(e.target.value)}
                        className="text-yellow-500"
                      />
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{t.pickup}</span>
                    </label>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">{t.paymentMethods}</h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="payment"
                        value="cash"
                        checked={paymentMethod === 'cash'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="text-yellow-500"
                      />
                      <span className="text-gray-700">{t.cashOnDelivery}</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="text-yellow-500"
                      />
                      <CreditCard className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{t.cardPayment}</span>
                    </label>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>{t.subtotal}</span>
                    <span>{subtotal} so'm</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>{t.delivery}</span>
                    <span>{deliveryFee === 0 ? t.free : `${deliveryFee} so'm`}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>{t.tax}</span>
                    <span>{tax} so'm</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-xl font-bold text-blue-900">
                      <span>{t.total}</span>
                      <span>{total} so'm</span>
                    </div>
                  </div>
                </div>

                {/* Estimated Delivery */}
                <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-700">{t.estimatedDelivery}</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {deliveryMethod === 'home' ? `${t.today}, 30-45 ${t.minutes}` : `${t.today}, 15-20 ${t.minutes}`}
                  </p>
                </div>

                {/* Place Order Button */}
                <button
                  onClick={placeOrder}
                  disabled={cartItems.length === 0}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {t.orderNow}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart; 