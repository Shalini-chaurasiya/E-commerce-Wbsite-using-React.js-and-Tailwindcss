import React, { useEffect } from 'react'   // ✅ added useEffect
import banner1 from '../assets/banner1.jpg'
import banner2 from '../assets/banner2.jpg'
import banner3 from '../assets/banner3.jpg'

import AOS from 'aos'
import 'aos/dist/aos.css'

const Type = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in-out',
    })
    AOS.refresh()
  }, [])

  return (
    <div className="w-full flex flex-col items-center justify-center py-10">
      <h1
        data-aos="fade-up"
        className="text-3xl font-bold text-yellow-400 mb-6"
      >
        Type Section
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        <img
          data-aos="zoom-in"
          src={banner1}
          alt="banner1"
          className="w-80 h-56 object-cover rounded-xl shadow-lg"
        />
        <img
          data-aos="zoom-in"
          data-aos-delay="100"
          src={banner2}
          alt="banner2"
          className="w-80 h-56 object-cover rounded-xl shadow-lg"
        />
        <img
          data-aos="zoom-in"
          data-aos-delay="200"
          src={banner3}
          alt="banner3"
          className="w-80 h-56 object-cover rounded-xl shadow-lg"
        />
      </div>
    </div>
  )
}

export default Type
