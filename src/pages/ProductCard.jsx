import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({product}) => {
  return (
    <Link to={`/products/${product.id}`}>
      <div className='hover:scale-105 duration-150 hover:shadow-xl flex flex-col items-center justify-center space-y-6 border border-gray-300 shadow-md p-4'>
                <img src={product.thumbnail} className='h-40' alt="" />
                <h1 className='font-bold text-md text-center'>{product.title}</h1>
                <h2 className='text-xl font-semibold'>Price : ${product.price}</h2>
                <Link to={"/products/123"} className='bg-neutral-400 hover:bg-neutral-500 text-sm text-white text-center p-2 w-full rounded-md font-semibold cursor-pointer'>View Products</Link>
            </div>
    </Link>
  )
}

export default ProductCard