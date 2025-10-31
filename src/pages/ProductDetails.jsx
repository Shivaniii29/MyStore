import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {


  const [product , setProduct] = useState(null)

 const params = useParams()

  const getProduct = async(id)=>{
    const response = await fetch(`https://dummyjson.com/products/${id}`)
    const data = await response.json()
    setProduct(data)
  }

  useEffect(()=>{
    getProduct(params.id)
  },[params.id])

  if(!product){
        return(
            <div className='min-h-[90vh] p-8 my-4'>
        <h1 className='text-center font-bold text-2xl my-4'>Loading...</h1>  
    </div>
        )
    }
  return (
     <div className='min-h-[90vh] p-8'>
      <h1 className="my-6 text-center font-semibold text-2xl">Product Details</h1>
       <div className='border border-gray-200 p-4 rounded-md flex flex-col md:flex-row w-full h-[300px]'>
         <div className='md:w-1/2 w-full flex items-center flex-col justify-center'>
          <img className='h-60' src={product.thumbnail} alt="" />
         </div>
         <div className='md:w-1/2 w-full my-4 md:my-0'>
         <h1 className='text-2xl font-bold my-4 overflow-hidden text-ellipsis whitespace-nowrap'>{product.title}</h1>
         <h1 className='text-xl font-bold my-4'>Price : ${product.price}</h1>
         <p className='text-sm text-gray-500 my-4'>{product.description}</p>
         <button className='text-white w-full text-md font-bold bg-neutral-400 hover:bg-neutral-500 rounded-md p-2 cursor-pointer'>Add to cart</button>
         </div>
       </div>
    </div>
  )
}

export default ProductDetails