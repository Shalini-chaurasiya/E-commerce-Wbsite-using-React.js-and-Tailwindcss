import React, { useEffect } from 'react';
import client1 from '../assets/client1.png';
import client2 from '../assets/client2.png';
import client3 from '../assets/client3.png';
import client4 from '../assets/client4.png';
import client5 from '../assets/client5.png';
import client6 from '../assets/client6.png';
import google from '../assets/google.jpg';
import apple from '../assets/apple.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer() {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: 'ease-in-out',
    });
    AOS.refresh();
  }, []);

  return (
    <footer className="w-full flex flex-col justify-center items-center">
      {/* 🟣 Client Logos Section */}
      <div
        id="contact"
        data-aos="zoom-in"
        data-aos-delay="100"
        className="w-full bg-purple-900 lg:px-20 px-10 py-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 justify-center items-center gap-10"
      >
        {[client1, client2, client3, client4, client5, client6].map((client, index) => (
          <img
            key={index}
            src={client}
            alt={`Client ${index + 1}`}
            className="w-[130px] opacity-70 cursor-pointer hover:opacity-100 transition-all duration-300"
          />
        ))}
      </div>

      {/* ⚪ Footer Main Section */}
      <div className="w-full lg:px-20 px-5 py-[60px] bg-gray-100 grid lg:grid-cols-5 grid-cols-1 justify-between items-start gap-10">
        {/* 🔹 Brand Info */}
        <div data-aos="zoom-in" data-aos-delay="200" className="flex flex-col justify-center items-start gap-10">
          <div className="flex flex-col justify-center items-start gap-4">
            <h1 className="text-4xl font-bold text-purple-900 underline italic">ElectraShop</h1>
            <p className="text-gray-500 text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem excepturi cum quos cupiditate ipsum?
              Laudantium natus enim ex reiciendis culpa.
            </p>
          </div>
          <div className="flex flex-col justify-center items-start gap-4">
            <h1 className="text-black text-xl font-semibold capitalize">Download our app</h1>
            <div className="flex justify-center items-center gap-4">
              <img src={google} alt="Google Play" className="w-[120px] cursor-pointer hover:scale-105 transition-all" />
              <img src={apple} alt="Apple Store" className="w-[120px] cursor-pointer hover:scale-105 transition-all" />
            </div>
          </div>
        </div>

        {/* 🔹 Useful Links */}
        <div data-aos="zoom-in" data-aos-delay="200">
          <h1 className="text-black text-xl font-semibold capitalize">Useful Links</h1>
          <ul className="mt-8 flex flex-col justify-center items-start gap-2 text-gray-500">
            <li className="hover:text-purple-800 cursor-pointer">Home</li>
            <li className="hover:text-purple-800 cursor-pointer">About Us</li>
            <li className="hover:text-purple-800 cursor-pointer">Products</li>
            <li className="hover:text-purple-800 cursor-pointer">Contact</li>
            <li className="hover:text-purple-800 cursor-pointer">FAQ</li>
          </ul>
        </div>

        {/* 🔹 Customer Service */}
        <div data-aos="zoom-in" data-aos-delay="250">
          <h1 className="text-black text-xl font-semibold capitalize">Customer Service</h1>
          <ul className="mt-8 flex flex-col justify-center items-start gap-2 text-gray-500">
            <li className="hover:text-purple-800 cursor-pointer">Shipping Policy</li>
            <li className="hover:text-purple-800 cursor-pointer">Return Policy</li>
            <li className="hover:text-purple-800 cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-purple-800 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* 🔹 Social Links */}
        <div data-aos="zoom-in" data-aos-delay="300">
          <h1 className="text-black text-xl font-semibold capitalize">Follow Us</h1>
          <ul className="mt-8 flex flex-col justify-center items-start gap-2 text-gray-500">
            <li className="hover:text-purple-800 cursor-pointer">Instagram</li>
            <li className="hover:text-purple-800 cursor-pointer">Twitter</li>
            <li className="hover:text-purple-800 cursor-pointer">Facebook</li>
            <li className="hover:text-purple-800 cursor-pointer">LinkedIn</li>
          </ul>
        </div>
      </div>

      {/* 🖤 Bottom Section */}
      <div className="w-full bg-purple-900 text-center text-white py-4 text-sm">
        © {new Date().getFullYear()} ElectraShop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
