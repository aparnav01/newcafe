import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import about from "../assets/about.jpeg";
import Group from "../assets/Group.jpg";
import Group5 from "../assets/Group5.jpg";
import Group6 from "../assets/Group6.jpg";
import Garlic from "../assets/Garlic.jpg";

const About = () => {
  return (
    <section className="relative bg-white py-12 px-4 sm:px-8 md:px-16 lg:px-24 overflow-hidden">
      {/* 🌿 Decorative Background Images */}
      <img
        src={Group}
        alt=""
        className="absolute top-10 right-4 sm:right-10 w-16 sm:w-24 md:w-32 opacity-80 pointer-events-none z-0 hidden sm:block"
      />
      <img
        src={Group6}
        alt=""
        className="absolute top-0 left-1/2 -translate-x-1/2 w-20 sm:w-36 md:w-48 opacity-80 pointer-events-none z-0 hidden sm:block"
      />
      <img
        src={Garlic}
        alt=""
        className="absolute bottom-0 right-6 sm:right-20 w-16 sm:w-24 md:w-32 opacity-80 pointer-events-none z-0 hidden sm:block"
      />
      <img
        src={Group5}
        alt=""
        className="absolute bottom-10 left-6 sm:left-10 w-16 sm:w-24 md:w-32 opacity-80 pointer-events-none z-0 hidden sm:block"
      />

      {/* 🌟 Main Content */}
      <div className="relative flex flex-col md:flex-row items-center gap-10 md:gap-16 z-10">
        {/* 🍽️ Left - Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start mt-30 ">
          <img
            src={about}
            alt="About Us"
            className="shadow-xl w-[95%] sm:w-[80%] md:w-[90%] h-[240px] sm:h-[340px] md:h-[460px] object-cover rounded-[40px] rounded-bl-[15px] rounded-tr-[5px] transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* 📝 Right - Text */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-5 px-2 sm:px-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101A24] leading-snug">
            Welcome to Our Restaurant
          </h2>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-[16px]">
            We provide the best food experience for our customers with fresh
            ingredients, authentic recipes, and a cozy atmosphere. Our chefs are
            passionate about creating dishes that combine tradition and
            innovation.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-[16px]">
            Whether you're joining us for a casual lunch, a family dinner, or a
            special occasion, we’re here to make your experience memorable. We
            believe good food brings people together.
          </p>

          <div className="pt-2">
            <Link to="/Specialdishes">
              <button className="bg-[#101A24] text-white px-6 sm:px-8 py-3 font-semibold rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md transition-all duration-300 hover:bg-[#EA6D27]">
                Explore our Menu
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

