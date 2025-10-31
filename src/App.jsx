import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'

const App = () => {
  return (
    <>
    <BrowserRouter>
   <NavBar/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/products/:id' element={<ProductDetails/>}/>

    <Route path='/cart' element={<Cart/>}/>


   </Routes>
   
   <Footer/>

   </BrowserRouter>
   </>
  )
}

export default App