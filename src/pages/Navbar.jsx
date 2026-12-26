import { ArrowRight, Brain } from 'lucide-react'
import React from 'react'
import { NavLink, useNavigate } from 'react-router'

function Navbar() {
    const navigate = useNavigate();
  return (
    <nav className='bg-[#0E0E10] py-4 text-[#F5F2EB] border border-[#29292B]'>
      <div className='flex justify-between rounded-full border-[#18181A] bg-[#161618] p-4 items-center'>
        <div className='flex gap-2 items-center justify-center'>
            <div className='bg-[#30230D] p-2 text-[#F5A000] flex items-center justify-center h-8 w-8 rounded-full'>
                <Brain size={25}/>
            </div>
            <span className='font-serif '>TalentForge</span>
        </div>
        <div className='md:flex justify-between gap-3 text-sm hidden'>
            <NavLink to="/" className={({isActive}) => isActive ? "text-[#F5A000]" : ""}>Overview</NavLink>
            <NavLink to="/plan-builder" className={({isActive}) => isActive ? "text-[#F5A000]" : ""}>Plan Builder</NavLink>
            <NavLink to="/About" className={({isActive}) => isActive ? "text-[#F5A000]" : ""}>How It Works</NavLink>
        </div>
        <div className='flex gap-4 items-center justify-center'>
            <span className='hidden md:block'>Resume Upload</span>
            <button type="button" onClick={() => navigate("/interviewReportInput")} className='flex items-center justify-center gap-2 bg-[#F5A000] hover:bg-[#d68b01] cursor-pointer rounded-2xl p-2 text-[#0E0E10]'>
                <span>Build Plan</span>
                <ArrowRight size={20}/>
            </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
