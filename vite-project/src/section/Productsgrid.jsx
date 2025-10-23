import React, { useEffect } from "react";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { MdAddShoppingCart, MdOutlineRemoveRedEye } from "react-icons/md";
import AOS from "aos";
import "aos/dist/aos.css";
import { products } from "./export"; // Correct import path

const Productsgrid = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: "ease-in-out",
    });
    AOS.refresh();
  }, []);

  return (
    <div
      id="products"
      className="w-full lg:px-20 px-5 py-[80px] bg-gray-100 flex flex-col justify-center items-center gap-8"
    >
      <h1
        data-aos="zoom-in"
        data-aos-delay="100"
        className="text-purple-800 text-xl font-semibold"
      >
        Browse Collections
      </h1>
      <h1
        data-aos="zoom-in"
        data-aos-delay="200"
        className="text-blue-500 font-semibold text-[42px] leading-[50px] text-center"
      >
        Trending Products
      </h1>

      <div
        data-aos="zoom-in"
        data-aos-delay="300"
        className="w-full grid lg:grid-cols-4 grid-cols-1 gap-10 mt-10"
      >
        {products.map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center gap-2 bg-white p-4 rounded-lg cursor-pointer relative"
          >
            <img src={item.img} alt={item.name} className="w-full h-[200px] object-cover rounded-md" />
            
            {/* Icons overlay */}
            <div className="flex justify-center items-center gap-3 absolute top-4 right-4">
              <div className="bg-purple-700 hover:bg-yellow-500 p-3 rounded-full text-white">
                <MdOutlineRemoveRedEye />
              </div>
              <div className="bg-purple-700 hover:bg-yellow-500 p-3 rounded-full text-white">
                <FaRegHeart />
              </div>
              <div className="bg-purple-700 hover:bg-yellow-500 p-3 rounded-full text-white">
                <MdAddShoppingCart />
              </div>
            </div>

            <h1 className="text-lg text-gray-500 font-semibold">{item.category}</h1>
            <h1 className="text-xl text-black font-semibold">{item.name}</h1>
            <h1 className="text-lg text-purple-700 font-semibold">{item.price}</h1>

            <div className="w-full mt-2">
              <hr className="mb-2" />
              <div className="flex justify-start items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-500" />
                ))}
              </div>
              <button className="bg-green-700 text-white px-4 py-2 rounded-lg text-[13px] font-semibold mt-2">
                SALE 14%
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        data-aos="zoom-in"
        data-aos-delay="400"
        className="bg-purple-900 hover:bg-yellow-500 text-white hover:text-black font-semibold px-8 py-3 rounded-lg mt-8"
      >
        VIEW MORE
      </button>
    </div>
  );
};

export default Productsgrid;
