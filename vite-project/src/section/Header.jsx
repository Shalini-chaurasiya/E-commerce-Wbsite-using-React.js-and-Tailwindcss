import React, { useState, useEffect } from 'react'
import { FaSearch, FaHeart, FaShoppingCart, FaPhoneVolume, FaMapMarkerAlt } from 'react-icons/fa'
import { IoPerson } from 'react-icons/io5'
import { FaXmark, FaBars } from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'
import { Link } from 'react-scroll'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Header = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in-out',
    })
    AOS.refresh()
  }, [])

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)

  const navItems = [
    { link: 'Home', path: 'home' },
    { link: 'About', path: 'about' },
    { link: 'Products', path: 'products' },
    { link: 'Testimonials', path: 'testimonials' },
    { link: 'Contact', path: 'contact' },
  ]

  return (
    <>
      {/* Top Contact Bar */}
      <div className='w-full px-16 py-2 bg-yellow-300 lg:flex hidden justify-between items-center gap-6'>
        <h1 className='text-sm font-semibold flex items-center gap-2'>
          <FaPhoneVolume className='size-[18px]' />
          <span>+91 890 929 0912</span>
        </h1>

        <h1 className='text-sm font-semibold flex items-center gap-2'>
          <FaMapMarkerAlt className='size-[18px]' />
          <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</span>
        </h1>

        <h1 className='text-sm font-semibold flex items-center gap-2'>
          <MdEmail className='size-[18px]' />
          <span>electrashop@company.com</span>
        </h1>
      </div>

      {/* Main Navbar */}
      <nav className='w-full bg-gray-100 flex justify-between items-center gap-1 
         lg:px-16 px-6 py-5 sticky top-0 z-50'>

        {/* Logo */}
        <h1 className='text-purple-900 font-bold text-3xl underline italic'>
          ElectraShop
        </h1>

        {/* Desktop Menu */}
        <ul className='lg:flex justify-center items-center gap-10 hidden'>
          {navItems.map(({ link, path }) => (
            <Link
              key={path}
              to={path}
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
              className='text-black text-sm uppercase font-semibold hover:text-purple-900 cursor-pointer'
            >
              {link}
            </Link>
          ))}
        </ul>

        {/* Icons */}
        <div className='lg:flex hidden justify-center items-center gap-6 text-black'>
          <FaSearch className='w-[20px] h-[20px] hover:scale-125 transition-transform duration-300 cursor-pointer hover:text-purple-900' />
          <IoPerson className='w-[20px] h-[20px] hover:scale-125 transition-transform duration-300 cursor-pointer hover:text-purple-900' />
          <FaHeart className='w-[20px] h-[20px] hover:scale-125 transition-transform duration-300 cursor-pointer hover:text-purple-900' />
          <div className='relative'>
            <FaShoppingCart className='w-[20px] h-[20px] hover:scale-125 transition-transform duration-300 cursor-pointer hover:text-purple-900' />
            <div className='bg-purple-900 text-white text-xs font-bold rounded-full w-[18px] h-[18px] flex justify-center items-center absolute -top-2 -right-2'>
              2
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className='flex justify-center items-center lg:hidden' onClick={toggleMenu}>
          {isMenuOpen ? (
            <FaXmark className='text-purple-900 text-3xl cursor-pointer' />
          ) : (
            <FaBars className='text-purple-900 text-3xl cursor-pointer' />
          )}
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className='w-full h-fit bg-purple-900 p-4 absolute top-[80px] left-0 flex flex-col justify-center items-center gap-2'
            onClick={closeMenu}>
            {navItems.map(({ link, path }) => (
              <Link
                key={path}
                to={path}
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                className='text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-yellow-300
                hover:text-black w-full text-center'
              >
                {link}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}

export default Header
