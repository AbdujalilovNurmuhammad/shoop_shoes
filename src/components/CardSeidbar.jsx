import React from 'react';
import { CreditCard, ShoppingBag, X, Trash2 } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCard } from '../store/CardSlice'; // Tozalash funksiyasini import qiling
import Carditem from './Carditem';

const CardSeidbar = ({ isCartOpen, onclose }) => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.card.item);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

  return (
    <>
      {/* Background Overlay - Blur effekti bilan */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-500 ${
          isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onclose}
      />

      {/* Sidebar Content */}
      <div className={`fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) flex flex-col ${
        isCartOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        
        {/* Header - Glass effect */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-3">
              <ShoppingBag className="w-7 h-7 text-blue-600" />
              Savat
            </h2>
            <p className="text-sm text-gray-400 font-medium">{totalItems} ta mahsulot bor</p>
          </div>
          <button 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
            onClick={onclose}
          >
            <X className="w-6 h-6 text-gray-400 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Cart Items Area */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide space-y-4 bg-gray-50/50">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-gray-300" />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-800">Savat bo'sh</p>
                <p className="text-gray-400 max-w-[200px] mx-auto">Hali hech narsa qo'shmadingiz. Xaridni boshlang!</p>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <Carditem key={item.id} item={item} />
            ))
          )}
        </div>

        {/* Footer - Elegant Summary */}
        <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.04)]">
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center pt-2">
              <span className="text-xl font-black text-gray-900">Umumiy:</span>
              <span className="text-2xl font-black text-blue-600">${totalPrice}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-blue-200">
              <CreditCard className="w-5 h-5" />
              To'lovga o'tish
            </button>
            
            {items.length > 0 && (
              <button 
                onClick={() => dispatch(clearCard())}
                className="w-full bg-white border-2 border-red-50 text-red-500 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-red-50 hover:border-red-100 transition-all"
              >
                <Trash2 className="w-4 h-4" />
                Savatni bo'shatish
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CardSeidbar;