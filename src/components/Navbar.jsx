import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex bg-violet-600 justify-between text-white'>
      <div className="logo mx-8 py-4">
        <span className='font-bold text-xl'>iTasks</span>
      </div>
      <ul className='flex mx-8 gap-5 py-4'>
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
