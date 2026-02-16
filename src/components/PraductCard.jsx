import React from 'react'
import { Star } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { addtoCard } from '../store/CardSlice';
const PraductCard = ({ product }) => {

      const dispatch = useDispatch();

   const handleAddToCart = () => {
     dispatch(addtoCard(product));
     console.log("Praduct added to card", product )
   }; 


    const RederStart = () => {
        return Array.from({length: 5}, (_, index) => (
            <Star key={index} className={`w-4 h-4 ${index < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}/> )
        )

    }

    return (
        <div className='group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 border border-gray-100'>
            <div className='relative overflow-hidden'>
                {/* Asl rasm endi product ichidan olinadi */}
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className='w-full h-64 object-cover group-hover:scale-110 transition-all duration-500' 
                />
                
                <div className='absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end'>
                    <span className='m-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-gray-800 font-medium text-sm'>
                        {product.category}
                    </span>
                </div>
            </div>

            <div className='p-4'>
                <h3 className='text-lg font-semibold text-gray-900 truncate'>{product.name}</h3>
                <p className='text-gray-500 mb-2 text-sm line-clamp-1'>High quality footwear for daily use.</p>
                
                <div className='flex items-center mb-4 gap-2'>
                    <div className='flex text-yellow-400 text-sm'>
                      {RederStart(product.rating)}
                    </div>
                    <span className='text-gray-400 text-xs'>({product.reviews} reviews)</span>
                </div>

                <div className='flex items-center justify-between'>
                    <div className='flex flex-col'>
                        <span className='text-lg font-bold text-gray-900'>${product.price}</span>
                        <span className='text-xs text-gray-400 line-through'>${product.originalPrice}</span>
                    </div>
                    <button className='px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 active:scale-95' onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PraductCard