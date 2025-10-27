import React, { useEffect } from 'react'
import client1 from '../assets/client1.png'
import client2 from '../assets/client2.png'
import client3 from '../assets/client3.png'
import client4 from '../assets/client4.png'
import client5 from '../assets/client5.png'
import client6 from '../assets/client6.png'
import apple from '../assets/apple.jpg'
import google from '../assets/google.jpg'
import pay1 from '../assets/pay1.jpg'
import pay2 from '../assets/pay2.jpg'
import pay3 from '../assets/pay3.jpg'
import pay4 from '../assets/pay4.jpg'
import { Link } from 'react-scroll'
import { FaArrowUp } from 'react-icons/fa'
import AOS from 'aos'
import 'aos/dist/aos.css'

function Footer() {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in-out',
    })
    AOS.refresh()
  }, [])

  return (
    <div id='contact' className='w-full flex flex-col justify-center items-center'>

      {/* Client logos */}
      <div
        data-aos="zoom-in"
        data-aos-delay="100"
        className='w-full bg-purple-900 lg:px-20 px-10 py-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 justify-center items-center gap-10'
      >
        <img src={client1} alt="" className='w-[130px] opacity-70 cursor-pointer hover:opacity-100' />
        <img src={client2} alt="" className='w-[130px] opacity-70 cursor-pointer hover:opacity-100' />
        <img src={client3} alt="" className='w-[130px] opacity-70 cursor-pointer hover:opacity-100' />
        <img src={client4} alt="" className='w-[130px] opacity-70 cursor-pointer hover:opacity-100' />
        <img src={client5} alt="" className='w-[130px] opacity-70 cursor-pointer hover:opacity-100' />
        <img src={client6} alt="" className='w-[130px] opacity-70 cursor-pointer hover:opacity-100' />
      </div>

      {/* Footer grid */}
      <div className='w-full lg:px-20 px-5 py-[60px] bg-gray-100 
      grid grid-cols-1 lg:grid-cols-6 justify-between items-start gap-10'>

        {/* Left section */}
        <div className='lg:col-span-2 flex flex-col justify-center items-start gap-6'>
          <div data-aos="zoom-in" data-aos-delay="200" className='flex flex-col justify-center items-start gap-4'>
            <h1 className='text-4xl font-bold text-purple-900 underline italic'>ElectraShop</h1>
            <p className='text-gray-500 text-justify'>
              Lorem ipsum dolor sit amet consectetur <br />
              adipisicing elit. Voluptatem, quas, <br />harum iure odio id
              doloremque illum vel tempora.
            </p>
          </div>

          <div className='flex flex-col justify-center items-start gap-4'>
            <h1 className='text-black text-xl font-semibold capitalize'>Download our app</h1>
            <div className='flex justify-center items-center gap-4'>
              <img src={google} alt="" />
              <img src={apple} alt="" />
            </div>
          </div>
        </div>

        {/* Useful Links columns */}
        {[...Array(4)].map((_, index) => (
          <div key={index} data-aos="zoom-in" data-aos-delay="200" className='flex flex-col justify-center items-start'>
            <h1 className='text-black text-xl font-semibold capitalize'>Useful Links</h1>
            <ul className='mt-8 flex flex-col gap-2'>
              <li className='text-gray-500 cursor-pointer hover:text-black'>Home</li>
              <li className='text-gray-500 cursor-pointer hover:text-black'>About</li>
              <li className='text-gray-500 cursor-pointer hover:text-black'>Shop</li>
              <li className='text-gray-500 cursor-pointer hover:text-black'>Contact</li>
              <li className='text-gray-500 cursor-pointer hover:text-black'>FAQs</li>
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className='w-full lg:px-20 px-5 py-[40px] bg-gray-100'>
        <hr className='border-t border-gray-300 py-3' />

        {/* Payment icons */}
        <div className='lg:w-[20%] w-full flex justify-center items-center gap-4'>
          <img src={pay1} alt="" className='w-[50px] rounded-lg'/>
          <img src={pay2} alt="" className='w-[50px] rounded-lg'/>
          <img src={pay3} alt="" className='w-[50px] rounded-lg'/>
          <img src={pay4} alt="" className='w-[50px] rounded-lg'/>
        </div>

        {/* Subscribe Section */}
        <div className='lg:w-[60%] w-full flex flex-col justify-center items-center gap-4 flex-grow mt-6'>
          <h1 className='text-black font-semibold text-2xl text-center'>
            Subscribe Newsletter
          </h1>

          <input
            type="email"
            placeholder='Enter valid email'
            className='border border-gray-300 bg-white text-gray-600 px-4 py-2 rounded-lg w-full max-w-md text-center'
          />

          <button className='bg-purple-900 w-full max-w-md text-white hover:bg-yellow-500 hover:text-black 
             px-6 py-3 rounded-lg font-semibold'>
            SUBMIT
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className='lg:w-[20%] w-full py-4'>
        <p className='text-gray-500 lg:text-end text-center'>
          © 2024 Powered by Debug Entity
        </p>
      </div>

      {/* Scroll to Top Button */}
      <div
        id='icon-box'
        className='fixed bg-purple-900 text-white p-3 rounded-full hover:bg-yellow-500 hover:text-black 
                   cursor-pointer bottom-6 right-6 z-50'
      >
        <Link to='hero' spy={true} offset={-100} smooth={true}>
          <FaArrowUp className='w-[35px] h-[35px]' />
        </Link>
      </div>
    </div>
  )
}

export default Footer
