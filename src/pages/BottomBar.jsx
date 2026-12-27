import { FileText, Home, Icon, Info, ListCheck } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router'

function BottomBar() {
    const navItems = [
        {name: "Overview", path: "/", icon: Home},
        {name: "Plan Builder", path: "/plan-builder", icon: ListCheck},
        {name: "About", path: "/about", icon: Info},
        {name: "Reports", path: "/reports", icon: FileText},
    ]
  return (
    <nav className='fixed bottom-0 inset-x-0 z-50 mx-3 mb-3
                bg-[#28282e] p-3 rounded-full
                text-[#F5F5F5] w-auto'>
        <div className='flex flex-nowrap gap-2 overflow-x-auto
                    [&::-webkit-scrollbar]:hidden
                    [-ms-overflow-style:none]
                    [scrollbar-width:none]'>
            {navItems.map(({name, path, icon: Icon}) => (
                <NavLink to={path} key={path} className={({isActive}) => `flex rounded-full gap-2 shrink-0 whitespace-nowrap items-center justify-center w-fit py-2 px-4 ${isActive ? "text-[#FFC247] border border-[#634719] bg-[#29200F]" : "text-[#B4B4BC]"}`}>
                <Icon className=' shrink-0' size={18}/>
                <span className={`font-bold text-xs`}>{name}</span>
            </NavLink>
            ))}
        </div>
    </nav>
  )
}

export default BottomBar
