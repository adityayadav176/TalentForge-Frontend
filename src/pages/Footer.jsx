import React from 'react'
import { NavLink } from 'react-router'

function Footer() {
  return (
    <footer className='w-full border-t bg-[#0E0E10] border-white/10 py-6'>
        <div className='flex justify-between items-center px-6 max-w-5xl font-serif'>
            <p className='text-sm font-medium text-[#A3A3A3]'>Atelier Prep · Interview Strategy</p>
            <NavLink to="/plan-builder" className="text-[#F5A623]  hover:text-[#FFC04D] transition">Go to Plan Builder</NavLink>
        </div>
    </footer>
  )
}

export default Footer
