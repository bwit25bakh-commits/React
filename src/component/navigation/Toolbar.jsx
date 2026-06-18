import React from 'react'
import Logo from '../../assets/apex.png'
import { IoMdMenu } from "react-icons/io"
import { Link } from 'react-router-dom'

function Toolbar() {
    const [active, setActive] = React.useState(false)

    const navitem = [
        { path: "/", title: "Home" },
        { path: "/about", title: "About" }
    ]

    return (
        <div className='w-full shadow-md'>
            <div className='flex w-11/12 xl:w-10/12 py-6 mx-auto justify-between items-center'>
                
                {/* Logo */}
                <div>
                    <img src={Logo} alt='logo' className='h-14' />
                </div>

                <div className='hidden xl:flex gap-6'>
                    {navitem.map((val, i) => (
                        <Link
                            key={i}
                            to={val.path}
                            className='font-semibold hover:text-red-500 hover:animate-bounce transition-all duration-300'
                        >
                            {val.title}
                        </Link>
                    ))}
                </div>

                <div className='flex xl:hidden'>
                    <IoMdMenu
                        onClick={() => setActive(!active)}
                        className='text-4xl cursor-pointer'
                    />
                </div>
            </div>

            {active && (
                <div className='xl:hidden flex flex-col gap-4 px-6 pb-4'>
                    {navitem.map((val, i) => (
                        <Link
                            key={i}
                            to={val.path}
                            onClick={() => setActive(false)}
                            className='font-semibold hover:text-red-500'
                        >
                            {val.title}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Toolbar