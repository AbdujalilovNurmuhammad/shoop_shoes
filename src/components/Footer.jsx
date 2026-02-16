import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brend haqida */}
        <div className="space-y-4">
          <h3 className="text-white text-2xl font-black tracking-tighter italic">SHOPIN.</h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Siz uchun eng sifatli va zamonaviy kiyimlarni saralab oldik. Biz bilan uslubingizni yarating.
          </p>
          <div className="flex space-x-4">
            <Instagram className="w-5 h-5 hover:text-pink-500 cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 hover:text-blue-500 cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 hover:text-blue-400 cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Bo'limlar */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Kategoriyalar</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">Erkaklar</li>
            <li className="hover:text-white cursor-pointer transition-colors">Ayollar</li>
            <li className="hover:text-white cursor-pointer transition-colors">Bolalar</li>
            <li className="hover:text-white cursor-pointer transition-colors">Yangi to'plam</li>
          </ul>
        </div>

        {/* Foydali linklar */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Yordam</h4>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">Yetkazib berish</li>
            <li className="hover:text-white cursor-pointer transition-colors">Qaytarish siyosati</li>
            <li className="hover:text-white cursor-pointer transition-colors">Savollar (FAQ)</li>
          </ul>
        </div>

        {/* Bog'lanish */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Kontaktlar</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span>Toshkent, O'zbekiston</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-500" />
              <span>+998 90 123 45 67</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>info@shopin.uz</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500">
        <p>© 2026 SHOPIN Inc. Barcha huquqlar himoyalangan.</p>
        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer">Maxfiylik siyosati</span>
          <span className="hover:text-white cursor-pointer">Xizmat ko'rsatish shartlari</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;