import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, CheckCircle } from 'lucide-react';

interface ContactProps {
  language: string;
}

const translations = {
  en: {
    title: 'Contact Us',
    subtitle: 'We are always happy to connect with you!',
    address: 'Chilanzar District, Tashkent, Uzbekistan',
    phone: '+998 78 150 40 40',
    email: 'info@hullasbekosiyo.uz',
    workingHours: 'Mon-Sun: 10:00 AM - 10:00 PM',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Working Hours',
    followUs: 'Follow Us',
  },
  uz: {
    title: 'Biz bilan bog‘laning',
    subtitle: 'Siz bilan doim aloqadamiz!',
    address: 'Chilonzor tumani, Toshkent, O‘zbekiston',
    phone: '+998 78 150 40 40',
    email: 'info@hullasbekosiyo.uz',
    workingHours: 'Dushanba-Yakshanba: 10:00-22:00',
    addressLabel: 'Manzil',
    phoneLabel: 'Telefon',
    emailLabel: 'Email',
    hoursLabel: 'Ish vaqti',
    followUs: 'Ijtimoiy tarmoqlarda',
  },
  ru: {
    title: 'Свяжитесь с нами',
    subtitle: 'Мы всегда рады общению с вами!',
    address: 'Чиланзарский район, Ташкент, Узбекистан',
    phone: '+998 78 150 40 40',
    email: 'info@hullasbekosiyo.uz',
    workingHours: 'Пн-Вс: 10:00-22:00',
    addressLabel: 'Адрес',
    phoneLabel: 'Телефон',
    emailLabel: 'Email',
    hoursLabel: 'Время работы',
    followUs: 'Мы в соцсетях',
  },
};

const uzbekImage = 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&w=800&q=80'; // Uzbek bread as national symbol

const Contact: React.FC<ContactProps> = ({ language }) => {
  const t = translations[language as keyof typeof translations];
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const telegramBotToken = '8109038111:AAHoRMuGTNHfPJ2I-Fnf53UkNimwVzttimM';
      const chatId = '7476772532';
      
      const message = `
🆕 Yangi so'rov yuborildi!

👤 Ism: ${formData.name}
📧 Email: ${formData.email}
💬 Xabar: ${formData.message}

⏰ Vaqt: ${new Date().toLocaleString('uz-UZ')}
      `;

      const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'HTML'
        })
      });

      if (response.ok) {
        setIsSent(true);
        setFormData({ name: '', email: '', message: '' });
        
        // Reset sent status after 3 seconds
        setTimeout(() => {
          setIsSent(false);
        }, 3000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Xabar yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
      {/* Removed adras background pattern for a clean look */}
      <div className="container mx-auto px-4 py-20 mt-16 relative z-10">
        <div className="max-w-5xl mx-auto bg-white/90 rounded-3xl shadow-2xl p-6 md:p-12 backdrop-blur-md animate-fade-in-up">
          <div className="flex flex-col md:flex-row gap-10 items-stretch">
            {/* Left: Contact info and Uzbek image */}
            <div className="flex-1 flex flex-col gap-8 justify-between">
              <div>
                <img src={uzbekImage} alt="Uzbek National" className="rounded-2xl shadow-lg w-full h-48 object-cover object-center animate-scale-in mb-6" />
                <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2 animate-fade-in-up" style={{animationDelay:'0.1s'}}>{t.title}</h1>
                <p className="text-lg text-gray-700 mb-4 animate-fade-in-up" style={{animationDelay:'0.2s'}}>{t.subtitle}</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 animate-fade-in-left" style={{animationDelay:'0.3s'}}>
                    <MapPin className="w-7 h-7 text-yellow-400" />
                    <div>
                      <div className="font-bold text-blue-900">{t.addressLabel}</div>
                      <div className="text-gray-700">{t.address}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 animate-fade-in-left" style={{animationDelay:'0.4s'}}>
                    <Phone className="w-7 h-7 text-yellow-400" />
                    <div>
                      <div className="font-bold text-blue-900">{t.phoneLabel}</div>
                      <div className="text-gray-700">{t.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 animate-fade-in-left" style={{animationDelay:'0.5s'}}>
                    <Mail className="w-7 h-7 text-yellow-400" />
                    <div>
                      <div className="font-bold text-blue-900">{t.emailLabel}</div>
                      <div className="text-gray-700">{t.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 animate-fade-in-left" style={{animationDelay:'0.6s'}}>
                    <Clock className="w-7 h-7 text-yellow-400" />
                    <div>
                      <div className="font-bold text-blue-900">{t.hoursLabel}</div>
                      <div className="text-gray-700">{t.workingHours}</div>
                    </div>
                  </div>
                </div>
                {/* Socials */}
                <div className="mt-6 animate-fade-in-up" style={{animationDelay:'0.7s'}}>
                  <div className="font-bold text-blue-900 mb-2">{t.followUs}</div>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"><Instagram className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"><Facebook className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"><Twitter className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
              {/* Google Map */}
              <div className="mt-8 animate-fade-in-up" style={{animationDelay:'0.8s'}}>
                <div className="font-bold text-blue-900 mb-2">Lokatsiya</div>
                <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-yellow-400">
                  <iframe
                    title="Google Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.870964295028!2d69.2286343154227!3d41.28548397927309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b1b0e2e7e2d%3A0x7e2b7e2b7e2b7e2b!2sChilanzar%20District%2C%20Tashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
            {/* Right: Feedback form */}
            <div className="flex-1 flex flex-col justify-center animate-fade-in-right" style={{animationDelay:'0.5s'}}>
              <div className="bg-white/95 rounded-2xl shadow-xl p-8 md:p-10">
                <h2 className="text-2xl font-bold text-blue-900 mb-6">{language === 'uz' ? 'So‘rov yuborish' : language === 'ru' ? 'Отправить запрос' : 'Send Request'}</h2>
                {/* Success Message */}
                {isSent && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-400 rounded-lg animate-fade-in-up">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-green-700 font-medium">
                        {language === 'uz' ? 'Jo\'natildi!' : language === 'ru' ? 'Отправлено!' : 'Sent!'}
                      </span>
                    </div>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{language === 'uz' ? 'Ism' : language === 'ru' ? 'Имя' : 'Name'}</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all duration-300" 
                      placeholder={language === 'uz' ? 'Ismingiz' : language === 'ru' ? 'Ваше имя' : 'Your name'} 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all duration-300" 
                      placeholder="your@email.com" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{language === 'uz' ? 'Xabar' : language === 'ru' ? 'Сообщение' : 'Message'}</label>
                    <textarea 
                      rows={4} 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all duration-300 resize-none" 
                      placeholder={language === 'uz' ? 'Xabaringiz...' : language === 'ru' ? 'Ваше сообщение...' : 'Your message...'} 
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center ${
                      isSubmitting 
                        ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900'
                    }`}
                  >
                    {isSubmitting 
                      ? (language === 'uz' ? 'Yuborilmoqda...' : language === 'ru' ? 'Отправка...' : 'Sending...')
                      : (language === 'uz' ? 'Yuborish' : language === 'ru' ? 'Отправить' : 'Send')
                    }
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;