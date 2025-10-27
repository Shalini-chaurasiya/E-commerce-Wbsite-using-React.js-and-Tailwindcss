import React, { useEffect } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { reviewdata } from "./export";

const Review = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 2, dots: true } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1, initialSlide: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in-out',
    });
    AOS.refresh();
  }, []);

  return (
    <div
      id='testimonials'
      className='w-full lg:px-20 py-[80px] bg-gray-100 flex flex-col justify-center items-center gap-4'
    >
      <h1
        data-aos="zoom-in"
        data-aos-delay="100"
        className='text-purple-900 text-xl font-semibold capitalize'
      >
        1300+ Customer reviews
      </h1>

      <h1
        data-aos="zoom-in"
        data-aos-delay="200"
        className='text-black font-semibold text-[42px] leading-[50px] text-center capitalize'
      >
        Our Customers Love Us
      </h1>

      <div data-aos="zoom-in" data-aos-delay="300" className='w-full mt-10'>
        <Slider className='w-full' {...settings}>
          {reviewdata.map((item, index) => (
            <div
              key={index}
              className='w-full flex flex-col justify-center items-center gap-4 lg:p-10 p-3 text-center'
            >
              <img
                src={item.img}
                alt={`Customer ${index + 1}`}
                className='rounded-full w-[100px] m-auto'
              />

              <div className='flex justify-center items-center mt-3 gap-1'>
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className='text-purple-900' />
                ))}
              </div>

              {/* Centered paragraph */}
              <p className='text-gray-500  text-lg max-w-2xl text-center  mt-4 leading-relaxed'>
                {item.para}
              </p>

              <div className='flex flex-col justify-center items-center gap-3 mt-4'>
                <FaQuoteLeft className='fill-purple-900 size-10' />
                <h1 className='text-black text-xl capitalize font-semibold'>
                  {item.name}
                </h1>
                <h1 className='text-gray-600 capitalize text-sm'>{item.post}</h1>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Review;
