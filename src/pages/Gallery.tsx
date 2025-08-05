import React, { useState } from 'react';
import { Camera, Heart } from 'lucide-react';

interface GalleryProps {
  language: string;
}

const translations = {
  en: {
    title: 'Gallery',
    subtitle: 'Uzbek Traditions & Flavors',
    filterAll: 'All',
    like: 'Like',
    funFacts: {
      Plov: 'Plov is the king of Uzbek cuisine!',
      Non: 'Uzbek bread is always sacred at the table.',
      Lagman: 'Lagman noodles are hand-pulled!',
      Manti: 'Manti are steamed dumplings, often huge!',
      Shashlik: 'Shashlik is a must at any Uzbek feast.',
      Interior: 'Uzbek interiors are full of color and patterns.'
    }
  },
  uz: {
    title: 'Galereya',
    subtitle: 'Oʻzbek Anʼanalari va Taʼmlari',
    filterAll: 'Hammasi',
    like: 'Yoqdi',
    funFacts: {
      Plov: 'Palov o‘zbek oshxonasining shohi!',
      Non: 'O‘zbek noni doim muqaddas!',
      Lagman: 'Lag‘mon qo‘lda tortiladi!',
      Manti: 'Manti — bug‘da pishirilgan katta chuchvara!',
      Shashlik: 'Shashliksiz to‘y bo‘lmaydi!',
      Interior: 'O‘zbek interyerlari naqsh va ranglarga boy.'
    }
  },
  ru: {
    title: 'Галерея',
    subtitle: 'Узбекские традиции и вкусы',
    filterAll: 'Все',
    like: 'Нравится',
    funFacts: {
      Plov: 'Плов — король узбекской кухни!',
      Non: 'Узбекский хлеб — всегда святыня на столе.',
      Lagman: 'Лагман — лапша тянется вручную!',
      Manti: 'Манты — большие паровые пельмени!',
      Shashlik: 'Шашлык — обязательное блюдо на любом празднике.',
      Interior: 'Узбекские интерьеры полны цвета и узоров.'
    }
  },
};

const galleryImages = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/6419714/pexels-photo-6419714.jpeg?auto=compress&w=800',
    alt: 'Uzbek Plov',
    category: 'Plov',
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&w=800',
    alt: 'Uzbek Restaurant Interior',
    category: 'Interior',
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&w=800',
    alt: 'Uzbek Bread',
    category: 'Non',
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&w=800',
    alt: 'Lagman Soup',
    category: 'Lagman',
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&w=800',
    alt: 'Manti',
    category: 'Manti',
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/8629067/pexels-photo-8629067.jpeg?auto=compress&w=800',
    alt: 'Shashlik',
    category: 'Shashlik',
  },
];

const categories = [
  'All', 'Plov', 'Non', 'Lagman', 'Manti', 'Shashlik', 'Interior'
];

const Gallery: React.FC<GalleryProps> = ({ language }) => {
  const t = translations[language as keyof typeof translations];
  const [activeCategory, setActiveCategory] = useState('All');
  const [liked, setLiked] = useState<number[]>([]);
  const [modalImg, setModalImg] = useState<null | typeof galleryImages[0]>(null);

  // Filter images
  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  // Random animation delay for grid
  const getDelay = (i: number) => `${0.2 + Math.random() * 0.3 + i * 0.07}s`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto pt-8">
            <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Camera className="w-16 h-16 text-yellow-400 mx-auto" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              {t.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {t.subtitle}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full mb-8"></div>
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat === 'All' ? t.filterAll : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filtered.map((img, i) => (
              <div
                key={img.id}
                className={`relative rounded-2xl overflow-hidden shadow-lg group bg-white/90 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 animate-fade-in-up border-4 border-yellow-100 hover:border-yellow-400`}
                style={{ animationDelay: getDelay(i) }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  onClick={() => setModalImg(img)}
                  style={{ cursor: 'zoom-in' }}
                />
                {/* Uzbek-style border effect */}
                <div className="absolute inset-0 pointer-events-none rounded-2xl border-2 border-dashed border-yellow-400 opacity-30 group-hover:opacity-60 transition-all duration-300"></div>
                {/* Like/heart button */}
                <button
                  className={`absolute top-4 right-4 z-10 bg-white/80 rounded-full p-2 shadow-md hover:bg-yellow-400 transition-all duration-300 ${liked.includes(img.id) ? 'scale-110' : ''}`}
                  onClick={e => { e.stopPropagation(); setLiked(liked => liked.includes(img.id) ? liked.filter(id => id !== img.id) : [...liked, img.id]); }}
                  aria-label={t.like}
                >
                  <Heart className={`w-6 h-6 ${liked.includes(img.id) ? 'text-red-500 fill-red-400 animate-pulse' : 'text-yellow-400'}`} />
                </button>
                {/* Category badge */}
                <div className="absolute top-4 left-4 bg-yellow-400/90 text-blue-900 px-4 py-1 rounded-full font-bold shadow-md text-sm animate-fade-in-down">
                  {img.category}
                </div>
                {/* Fun fact/description on hover */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/90 via-blue-900/60 to-transparent text-white text-center px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                  {t.funFacts[img.category as keyof typeof t.funFacts]}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Lightbox Modal */}
        {modalImg && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in-up" onClick={() => setModalImg(null)}>
            <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-lg w-full relative animate-scale-in" onClick={e => e.stopPropagation()}>
              <img src={modalImg.src} alt={modalImg.alt} className="w-full h-96 object-cover rounded-xl mb-4" />
              <div className="text-lg font-bold text-blue-900 mb-2">{modalImg.category}</div>
              <div className="text-gray-700 mb-4">{t.funFacts[modalImg.category as keyof typeof t.funFacts]}</div>
              <button className="absolute top-2 right-2 text-blue-900 bg-yellow-400 rounded-full px-3 py-1 font-bold shadow hover:bg-yellow-500 transition" onClick={() => setModalImg(null)}>
                ×
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Gallery;