import React, { useState } from 'react'
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import Modal from './Modal'
import { setSearchTerm } from '../redux/productSlice'

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLogin, setIsLogin] = useState(true)
  const [search, setSearch] = useState()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    dispatch(setSearchTerm(search))
    navigate('/filter-data')
  }
  const opensignUp = () => {
    setIsLogin(false)
    setIsModalOpen(true)
  }

  const openLogin = () => {
    setIsLogin(true)
    setIsModalOpen(true)
  }

  const products = useSelector(state => state.cart.products)
  return (
    <>
      {/* navbar area */}
      <nav className='w-full bg-white shadow'>
        <div className='flex mx-auto px-4 md:px-16 lg:px-24 py-4'>

          <div className='text-lg font-bold py-1'>
            <Link to="/">ShopEase</Link>
          </div>

          <div className='relative flex-1 mx-4'>
            <form onSubmit={handleSearch}>
              <input type="text"
                placeholder='Search Product'
                className='w-full border py-2 px-4'
                onChange={(e)=> setSearch(e.target.value)} />
              <FaSearch className='absolute top-3 right-3 text-red-500' />
            </form>

          </div>

          <div className='flex items-center space-x-4'>
            <Link to='/cart' className='relative'>
              <FaShoppingCart className='text-lg' />
              {products.length > 0 && (
                <span className='absolute -top-2 -right-2 w-3
      bg-red-600 text-white
      text-xs font-bold
      rounded-full
      flex items-center justify-center'>
                  {products.length}
                </span>
              )}
            </Link>

            <button className='hidden md:block'
              onClick={() => setIsModalOpen(true)}>
              Login | SignUp
            </button>
            <button className='block md:hidden'
             onClick={() => setIsModalOpen(true)}>
              <FaUser  />
            </button>

          </div>
        </div>

        {/* navbar pages */}
        <div className="flex items-center justify-center space-x-10 text-sm font-bold py-4">
          <Link to='/' className='hover:underline'>Home</Link>
          <Link to='/shop' className='hover:underline'>Shop</Link>
          <Link to='/contact' className='hover:underline'>Contact</Link>
          <Link to='/about' className='hover:underline'>About</Link>
        </div>
        <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
          {isLogin ? <Login opensignUp={opensignUp} /> : <Register openLogin={openLogin} />}
        </Modal>
      </nav>
    </>
  )
}

export default Navbar
