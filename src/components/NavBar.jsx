import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className='bg-neutral-400 flex items-center justify-between p-2 px-8'>
    <h1 className='text-lg font-bold text-white'><a href="/"> My.Store</a></h1>
    <ul className='flex space-x-4 md:space-x-10 text-white font-semibold'>
      <li><Link to={"/products"}>Products</Link></li>
      <li><Link to={"/cart"}>Cart</Link></li>

    </ul>
    </nav>
  )
}

export default NavBar