import React from 'react'
import ecommerce from "../assets/ecommerce.jpg"
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='min-h-[90vh] p-8 flex-col md:flex-row flex items-center justify-center'>
       <div className='p-8 w-1/2'>
        <h1 className='text-2xl font-bold'>Shop Products Anytime</h1>
        <p className='text-sm my-2 mb-6'>24/7 Online Shopping</p>
        <Link className='bg-neutral-400 p-2 text-sm text-white font-bold rounded-md hover:bg-neutral-500' to="/products" >Browse Products</Link>
       </div>
       <div className='w-1/2 flex items-center justify-center'>
        <img src={ecommerce} alt="" />
       </div>
    </div>
  )
}

export default Home