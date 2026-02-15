import { Trash } from 'lucide-react'
import React from 'react'

const Carditem = () => {
  return (
    <div className='flex items-center space-x-4 bg-white-50 rounded-xl'>
        <img src="" alt="" />
        <div className='flex-1 min-w-0'>
            <h4 className="text-lg font-medium text-gray-900 truncate">Item Name</h4>
            <p className="text-sm text-gray-500 truncate">Item Description</p>
        </div>
        <div className='flex items-center space-x-4'>
            <button className='px-3 py-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 transition-colors duration-300 hover:scale-110 transition-all duration-500'>
                <Minus classNamew="w-4 h-4"/>
            </button>
            <span className="w-8 text-center font-medium">Qty: 1</span>
            <button className='px-3 py-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 transition-colors duration-300 hover:scale-110 transition-all duration-500'>
                <Plus classNamew="w-4 h-4"/>
            </button>
        </div>
        <div className='flex items-center space-x-4'>
            <span className="font-medium">Total Price: $29.99</span>
            <button className='p-1 text-red-500 rounded-full hover:bg-red-50 transition-colors duration-200 cursor-pointer'>
                <Trash className='w-6 h-6 text-red-500'/>
                </button>
        </div>
      
    </div>
  )
}

export default Carditem
