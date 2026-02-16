import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react'; // Trash2 yanada chiroyliroq
import { useDispatch } from 'react-redux';
import { removeFromCard, incrementQuantity, decrementQuantity } from "../store/CardSlice";

const Carditem = ({ item }) => {
    const dispatch = useDispatch();

    return (
        <div className='group relative flex items-center space-x-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300 transform hover:-translate-y-1'>

            {/* Rasm qismi - Hover bo'lganda kattalashadi */}
            <div className="relative overflow-hidden w-20 h-20 rounded-xl bg-gray-50 shrink-0">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            {/* Ma'lumotlar qismi */}
            <div className='flex-1 min-w-0'>
                <h4 className="text-sm font-bold text-gray-800 truncate group-hover:text-blue-600 transition-colors">
                    {item.name}
                </h4>
                <div className="flex items-center mt-1 space-x-2">
                    <span className="text-blue-600 font-extrabold text-base">${item.price}</span>
                    {/* Agar oldingi narxi bo'lsa (optional) */}
                    <span className="text-xs text-gray-400 line-through italic">${(item.price * 1.2).toFixed(0)}</span>
                </div>
            </div>

            {/* Miqdorni boshqarish - Zamonaviy dizayn */}
            <div className='flex items-center bg-gray-50 rounded-full p-1 border border-gray-100'>
                <button
                    onClick={() => dispatch(decrementQuantity(item.id))}
                    className='w-7 h-7 flex items-center justify-center bg-white text-gray-600 rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-all active:scale-90 disabled:opacity-50'
                    disabled={item.quantity <= 1}
                >
                    <Minus className="w-3.5 h-3.5" />
                </button>

                <span className="w-8 text-center text-sm font-bold text-gray-700">{item.quantity}</span>

                <button
                    onClick={() => dispatch(incrementQuantity(item.id))}
                    className='w-7 h-7 flex items-center justify-center bg-white text-gray-600 rounded-full shadow-sm hover:bg-green-50 hover:text-green-600 transition-all active:scale-90'
                >
                    <Plus className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* Jami narx va O'chirish */}
            <div className='flex flex-col items-end space-y-2'>
                <span className="font-black text-gray-900 text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                    onClick={() => dispatch(removeFromCard(item.id))}
                    className='p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200 group/trash'
                >
                    <Trash2 className='w-5 h-5 group-hover/trash:shake animate-none' />
                </button>
            </div>

            {/* Dekorativ element - Hoverda paydo bo'ladi */}
            <div className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
    );
};

export default Carditem;