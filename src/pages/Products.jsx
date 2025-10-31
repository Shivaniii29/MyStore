import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

const Products = () => {
     
    const [products,setProducts] =useState([])

   
   const fetchProducts = async() =>{
    // const res = await fetch('https://fakestoreapi.com/products')
    const res = await fetch('https://dummyjson.com/products')
    const data = await res.json()
    setProducts(data.products)
   }


   useEffect(()=>{
    fetchProducts()
   },[])
   
   
   
   
   
   
   
   
    if(products.length===0){
        return(
            <div className='min-h-[90vh] p-8 my-4'>
        <h1 className='text-center font-bold text-2xl my-4'>Loading...</h1>  
    </div>
        )
    }

  return (
     <div className='min-h-[90vh] p-8 my-4'>
        <h1 className='text-center font-bold text-2xl my-4'>All Products</h1>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-4 p-5 items-stretch'>
          {
            products.map(product => <ProductCard key={product.id} product={product}/>)
          }
        </div>
    </div>
  )
}

export default Products