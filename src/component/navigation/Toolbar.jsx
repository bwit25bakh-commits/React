import React from 'react'
import Logo from '../../assets/apex.png'
import { IoMdMenu } from "react-icons/io";
import { Link } from 'react-router-dom'
function Toolbar() {
    const navitem=[
        {path:"/",title:"Home"},
        {path:"/about",title:"About"}

    ]
  return (
    <div className=' w-full shadow-md'>
        <div className='flex w-11/12 xl:w-10/12 py-6 mx-auto justify-between items-center '>
            <div>
                <img src={Logo} alt='logo' className='h-14 ' />
            </div>
            <div className='hidden xl:flex  gap-6'>
                {
                    navitem.map((val,i)=>{
                        return <Link key={i} to={val.path} className='font-semibold hover:animate-bounce hover:text-red-500 transition-all ease-in-out duration-1000 delay-75 '>{val.title}</Link>
                    })
                }
            </div>
            <div className='flex xl:hidden'>
                <IoMdMenu  className='text-4xl'/>
            </div>
        </div>
    </div>
  )
}

export default Toolbar