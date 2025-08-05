import React, { useState } from 'react';
import { Star, Filter, Search } from 'lucide-react';

interface MenuProps {
  language: string;
}

const Menu: React.FC<MenuProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');



  const translations = {
    en: {
      title: 'Our Menu',
      subtitle: 'Discover the Rich Flavors of Uzbekistan',
      searchPlaceholder: 'Search dishes...',
      categories: {
        all: 'All Dishes',
        mains: 'Main Courses',
        soups: 'Soups',
        appetizers: 'Appetizers',
        desserts: 'Desserts',
        drinks: 'Beverages'
      },
      orderNow: 'Order Now',
      popular: 'Popular',
      spicy: 'Spicy',
      vegetarian: 'Vegetarian'
    },
    uz: {
      title: 'Bizning Menyu',
      subtitle: 'O\'zbekistonning boy ta\'mlarini kashf eting',
      searchPlaceholder: 'Taomlarni qidirish...',
      categories: {
        all: 'Barcha Taomlar',
        mains: 'Asosiy Taomlar',
        soups: 'Sho\'rvalar',
        appetizers: 'Appetitlar',
        desserts: 'Shirinliklar',
        drinks: 'Ichimliklar'
      },
      orderNow: 'Buyurtma berish',
      popular: 'Mashhur',
      spicy: 'Achchiq',
      vegetarian: 'Vegetarian'
    },
    ru: {
      title: 'Наше Меню',
      subtitle: 'Откройте богатые вкусы Узбекистана',
      searchPlaceholder: 'Поиск блюд...',
      categories: {
        all: 'Все Блюда',
        mains: 'Основные Блюда',
        soups: 'Супы',
        appetizers: 'Закуски',
        desserts: 'Десерты',
        drinks: 'Напитки'
      },
      orderNow: 'Заказать',
      popular: 'Популярное',
      spicy: 'Острое',
      vegetarian: 'Вегетарианское'
    }
  };

  const t = translations[language as keyof typeof translations];

  const menuItems = [
    {
      id: 1,
      name: 'Traditional Plov',
      nameUz: 'An\'anaviy Palov',
      nameRu: 'Традиционный Плов',
      description: 'The crown jewel of Uzbek cuisine - fragrant rice with tender lamb, carrots, and aromatic spices',
      descriptionUz: 'O\'zbek oshxonasining toji - xushbo\'y guruch go\'sht, sabzi va xushbo\'y ziravorlar bilan',
      descriptionRu: 'Жемчужина узбекской кухни - ароматный рис с нежной бараниной, морковью и специями',
      price: 12.99,
      image: 'https://images.pexels.com/photos/6419714/pexels-photo-6419714.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'mains',
      popular: true,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Lagman Soup',
      nameUz: 'Lag\'mon',
      nameRu: 'Лагман',
      description: 'Hand-pulled noodles in rich broth with vegetables and tender meat',
      descriptionUz: 'Qo\'lda tortilgan kesma boy sho\'rva ichida sabzavot va yumshoq go\'sht bilan',
      descriptionRu: 'Лапша ручной работы в насыщенном бульоне с овощами и нежным мясом',
      price: 9.99,
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'soups',
      spicy: true,
      rating: 4.7
    },
    {
      id: 3,
      name: 'Manti Dumplings',
      nameUz: 'Manti',
      nameRu: 'Манты',
      description: 'Steamed dumplings filled with seasoned meat and onions, served with sour cream',
      descriptionUz: 'Bug\'da pishirilgan chuchvara ziravorlangan go\'sht va piyoz bilan, smetana bilan beriladi',
      descriptionRu: 'Паровые пельмени с приправленным мясом и луком, подаются со сметаной',
      price: 8.99,
      image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'mains',
      popular: true,
      rating: 4.8
    },
    {
      id: 4,
      name: 'Shashlik Kebab',
      nameUz: 'Shashlik',
      nameRu: 'Шашлык',
      description: 'Grilled meat skewers marinated in traditional Uzbek spices',
      descriptionUz: 'An\'anaviy o\'zbek ziravorlarida marinadlangan grilda pishirilgan go\'sht',
      descriptionRu: 'Шашлыки из мяса, маринованного в традиционных узбекских специях',
      price: 11.99,
      image: 'https://images.pexels.com/photos/8629067/pexels-photo-8629067.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'mains',
      popular: true,
      rating: 4.9
    },
    {
      id: 5,
      name: 'Somsa Pastry',
      nameUz: 'Somsa',
      nameRu: 'Самса',
      description: 'Flaky pastry filled with seasoned meat and onions, baked in tandoor',
      descriptionUz: 'Ziravorlangan go\'sht va piyoz bilan to\'ldirilgan qatlamli xamir tandirda pishirilgan',
      descriptionRu: 'Слоеное тесто с приправленным мясом и луком, запеченное в тандыре',
      price: 3.99,
      image: 'https://images.pexels.com/photos/8879611/pexels-photo-8879611.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'appetizers',
      rating: 4.6
    },
    {
      id: 6,
      name: 'Mastava Soup',
      nameUz: 'Mastava',
      nameRu: 'Мастава',
      description: 'Hearty rice soup with meat and vegetables in aromatic broth',
      descriptionUz: 'Go\'sht va sabzavotlar bilan xushbo\'y sho\'rva ichida to\'yimli guruch sho\'rvasi',
      descriptionRu: 'Сытный рисовый суп с мясом и овощами в ароматном бульоне',
      price: 7.99,
      image: 'https://images.pexels.com/photos/6419714/pexels-photo-6419714.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'soups',
      rating: 4.5
    },
    {
      id: 7,
      name: 'Halva Dessert',
      nameUz: 'Halva',
      nameRu: 'Халва',
      description: 'Traditional sweet made from sesame seeds, honey, and nuts',
      descriptionUz: 'Kunjut urug\'i, asal va yong\'oqdan tayyorlangan an\'anaviy shirinlik',
      descriptionRu: 'Традиционная сладость из кунжута, меда и орехов',
      price: 4.99,
      image: 'https://images.pexels.com/photos/2067436/pexels-photo-2067436.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'desserts',
      vegetarian: true,
      rating: 4.4
    },
    {
      id: 8,
      name: 'Green Tea',
      nameUz: 'Ko\'k choy',
      nameRu: 'Зеленый чай',
      description: 'Traditional Uzbek green tea served in classic ceramic bowls',
      descriptionUz: 'An\'anaviy o\'zbek ko\'k choyi klassik sopol kosalarda beriladi',
      descriptionRu: 'Традиционный узбекский зеленый чай в классических керамических пиалах',
      price: 2.99,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'drinks',
      vegetarian: true,
      rating: 4.3
    }
  ];

  const categories = [
    { id: 'all', label: t.categories.all },
    { id: 'mains', label: t.categories.mains },
    { id: 'soups', label: t.categories.soups },
    { id: 'appetizers', label: t.categories.appetizers },
    { id: 'desserts', label: t.categories.desserts },
    { id: 'drinks', label: t.categories.drinks }
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.nameUz.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.nameRu.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getItemName = (item: any) => {
    if (language === 'uz') return item.nameUz;
    if (language === 'ru') return item.nameRu;
    return item.name;
  };

  const getItemDescription = (item: any) => {
    if (language === 'uz') return item.descriptionUz;
    if (language === 'ru') return item.descriptionRu;
    return item.description;
  };



  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {t.title}
          </h1>
          <p className="text-xl text-gray-200 mb-8">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all duration-300"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={getItemName(item)}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {item.popular && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {t.popular}
                    </span>
                  )}
                  {item.spicy && (
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {t.spicy}
                    </span>
                  )}
                  {item.vegetarian && (
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {t.vegetarian}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full px-2 py-1 flex items-center">
                  <Star className="text-yellow-400 fill-current" size={14} />
                  <span className="text-sm font-bold ml-1">{item.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {getItemName(item)}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {getItemDescription(item)}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-yellow-500">
                    ${item.price}
                  </span>
                  <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
                    {t.orderNow}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-600 mb-2">No dishes found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;