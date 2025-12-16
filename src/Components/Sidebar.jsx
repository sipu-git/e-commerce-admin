import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <nav className='fixed top-0 w-full bg-green-500 text-white flex justify-center items-center gap-x-12 p-5 shadow-md z-50'>
      <Link to='/dashboard/home' className='hover:underline'>
        Home
      </Link>
      <Link to='/dashboard/addProduct' className='hover:underline'>
        Add Product
      </Link>
      <Link to='/dashboard/viewProduct' className='hover:underline'>
        View Product
      </Link>
    </nav>
  )
}

export default Sidebar
