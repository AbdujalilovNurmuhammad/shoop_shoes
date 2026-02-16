import { ShoppingCart, Search, Menu } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

const Header = ({ ontoggleCart, onSearch }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const totalItems = useSelector((state) => 
        state.card.item.reduce((total, item) => total + item.quantity, 0)
    );

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        if (onSearch) onSearch(value); // Qidiruvni asosiy sahifaga yuborish
    };

    return (
        <header className='bg-white/70 backdrop-blur-xl shadow-sm border-b border-gray-100 sticky top-0 z-40 transition-all duration-300'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center h-20 gap-4'>
                    
                    {/* Logo */}
                    <div className='flex items-center gap-2 group cursor-pointer'>
                        <div className='w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform'>
                            <span className='text-white font-black text-xl'>S</span>
                        </div>
                        <h1 className='text-2xl font-black text-gray-900 tracking-tighter'>
                            SHOP<span className='text-blue-600'>IN</span>
                        </h1>
                    </div>

                    {/* Qidiruv tizimi - Input */}
                    <div className='flex-1 max-w-2xl hidden md:block relative'>
                        <div className='relative group'>
                            <Search className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors w-5 h-5' />
                            <input 
                                type="text" 
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder='Mahsulotlarni qidirish...' 
                                className='w-full bg-gray-100/80 border-transparent focus:bg-white focus:ring-4 focus:ring-blue-100 p-3.5 pl-12 rounded-2xl outline-none transition-all duration-300 font-medium text-gray-700' 
                            />
                        </div>
                    </div>

                    {/* Action tugmalari */}
                    <div className='flex items-center gap-4'>
                        <button className='p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl md:hidden'>
                            <Search className='w-6 h-6' />
                        </button>
                        
                        <button 
                            className='relative p-3 bg-white border border-gray-100 text-gray-700 rounded-2xl hover:shadow-xl hover:shadow-blue-100 hover:border-blue-100 transform active:scale-95 transition-all duration-200 cursor-pointer group' 
                            onClick={ontoggleCart}
                        >
                            <ShoppingCart className='w-6 h-6 group-hover:text-blue-600 transition-colors'/>
                            {totalItems > 0 && (
                                <span className='absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-lg px-1.5 py-0.5 min-w-[22px] h-[22px] flex items-center justify-center border-2 border-white animate-bounce-short'>
                                    {totalItems}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header