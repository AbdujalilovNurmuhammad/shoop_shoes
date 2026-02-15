import React from 'react'
import PraductCard from './PraductCard'
import {products} from '../data/praducts'
const PraductGrid = () => {
  console.log(products)
  return (
    <div className='p-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <h2 className='text-4xl font-bold text-gray-900 mb-4'>Features Product</h2>
          <p className='text-gray-600 text-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.</p>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-6'>
          {products.map((product) =>{
          return  <PraductCard key={product.id} product={product} />
          } )}
        </div>
      </div>
    </div>
  )
}

export default PraductGrid
