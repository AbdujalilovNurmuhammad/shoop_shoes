import { ShoppingCart } from 'lucide-react'
import React from 'react'

const Header = ({ ontoggleCart} ) => {
    return (
        <div className='bg-white/80 backdrop-md shadow-lg border-gray-200/50 sticky top-0 z-40 py-2'>
            <div className='max-[1200px] mx-auto px-4 sm:px-6 lg:px-8' >
                <div className='flex justify-between items-center h-16'>
                    <div className='flex items-center gap-1'>
                        <h1 className='text-4xl font-bold text-gray-900'>Shoop</h1>
                    </div>
                    <div>
                        <input type="text" placeholder='Search Praduct' className='bg-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 w-2xl' />
                    </div>
                    <button className='relative p-2 bg-gray-300 text-gray-700 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer' onClick={ontoggleCart}>
                        <ShoppingCart className='w-6 h-6'/>
                        <span className='absolute -top-3 right-2 bg-red-500 text-white text-xs font-semibold rounded-full 
                        w-6 h-6 flex items-center justify-center '>
                            1
                        </span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Header
