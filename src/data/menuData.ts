export interface MenuItem {
  id: number;
  name: string;
  nameUz: string;
  nameRu: string;
  description: string;
  descriptionUz: string;
  descriptionRu: string;
  price: number;
  image: string;
  category: 'mains' | 'soups' | 'appetizers' | 'desserts' | 'drinks';
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  rating: number;
}

export const menuItems: MenuItem[] = [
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
  }
  // Additional menu items can be added here
];

export interface Branch {
  id: number;
  name: string;
  nameUz: string;
  nameRu: string;
  city: string;
  cityUz: string;
  cityRu: string;
  address: string;
  addressUz: string;
  addressRu: string;
  phone: string;
  hours: string;
  hoursUz: string;
  hoursRu: string;
  image: string;
  coordinates: [number, number];
}

export const branches: Branch[] = [
  {
    id: 1,
    name: 'Bek Osiyo - Tashkent Central',
    nameUz: 'Bek Osiyo - Toshkent Markaz',
    nameRu: 'Bek Osiyo - Ташкент Центральный',
    city: 'Tashkent',
    cityUz: 'Toshkent',
    cityRu: 'Ташкент',
    address: '15 Amir Timur Street, Tashkent',
    addressUz: '15 Amir Timur ko\'chasi, Toshkent',
    addressRu: '15 улица Амира Тимура, Ташкент',
    phone: '+998 78 150 40 40',
    hours: 'Daily: 10:00 AM - 11:00 PM',
    hoursUz: 'Har kuni: 10:00 - 23:00',
    hoursRu: 'Ежедневно: 10:00 - 23:00',
    image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=500',
    coordinates: [41.2995, 69.2401]
  },
  {
    id: 2,
    name: 'Bek Osiyo - Samarkand',
    nameUz: 'Bek Osiyo - Samarqand',
    nameRu: 'Bek Osiyo - Самарканд',
    city: 'Samarkand',
    cityUz: 'Samarqand',
    cityRu: 'Самарканд',
    address: '8 Registan Street, Samarkand',
    addressUz: '8 Registon ko\'chasi, Samarqand',
    addressRu: '8 улица Регистан, Самарканд',
    phone: '+998 66 235 55 55',
    hours: 'Daily: 9:00 AM - 12:00 AM',
    hoursUz: 'Har kuni: 9:00 - 24:00',
    hoursRu: 'Ежедневно: 9:00 - 24:00',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500',
    coordinates: [39.6542, 66.9597]
  }
];