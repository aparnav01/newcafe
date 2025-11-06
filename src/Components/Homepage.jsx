import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import cafe from "../assets/cafe.jpeg";
import dish11 from "../assets/dish11.png";
import Group4 from "../assets/Group4.png";
import Group6 from "../assets/Group6.png";
import Group1 from "../assets/Group1.png";
import Group12 from "../assets/Group12.png";
import Book from "./Book"; // ✅ Import popup modal

const HeroSection = () => {
  const [showPopup, setShowPopup] = useState(false); // ✅ Modal control

  return (
    <section className="flex flex-col lg:flex-row items-center justify-between px-8 lg:px-24 py-16 bg-white relative">
      {/* Background Images */}
      <img src={Group1} alt="" className="absolute top-0 left-0 size-90 opacity-80 pointer-events-none z-0" />
      <img src={Group4} alt="" className="absolute ml-270 mb-100 size-60 opacity-100 pointer-events-none z-0" />
      <img src={Group6} alt="" className="absolute ml-290 mt-60 size-50 opacity-100 pointer-events-none z-0" />
      <img src={Group12} alt="" className="absolute ml-170 mb-120 size-40 opacity-100 pointer-events-none z-0 transform rotate-[-20deg] skew-x-3" />

      {/* Left Side */}
      <div className="lg:w-1/2 space-y-6 text-center lg:text-left mt-20 relative z-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
          We provide the <br /> best food for you
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
          Biryani is not food, it’s mood. Life is too short to say no to Biryani.
          Every grain tells a story of flavor. One bite, and happiness begins.
        </p>

        {/* Buttons */}
        <div className="flex justify-center lg:justify-start gap-4">
          {/* Menu Button (kept as Link) */}
          <Link
            to="/SpecialDishes"
            className="bg-[#101a24] text-white px-8 py-3 font-semibold 
                       rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md
                       hover:bg-[#ea6027] hover:shadow-lg hover:scale-105
                       duration-300"
          >
            Menu
          </Link>

          {/* ✅ Book Table — Popup Trigger */}
          <button
            onClick={() => setShowPopup(true)}
            className="bg-[#101a24] text-white px-8 py-3 font-semibold 
                       rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md
                       hover:bg-[#ea6027] hover:shadow-lg hover:scale-105
                       duration-300"
          >
            Book a Table
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center lg:justify-start gap-5 ml-10 pt-4">
          <a
            href="tel:+91 9400297917"
            className="w-10 h-10 rounded-4xl border border-gray-800 flex items-center justify-center text-xl"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://www.instagram.com/calicut_cuisine?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-xl"
          >
            <FaInstagram />
          </a>
          <div className="w-60 bg-gray-300 ml-4 rounded-full self-center"></div>
        </div>
      </div>

      {/* Right Side */}
      <div className="lg:w-1/2 lg:mt-0 flex justify-center relative z-10">
        <div className="rounded-3xl overflow-hidden w-[90%] max-w-md">
          <img
            src={cafe}
            alt="Restaurant Interior"
            className="w-full h-140 object-cover mt-25
                       rounded-t-2xl rounded-l-2xl rounded-br-[4rem] rounded-tl-[4rem] 
                       rounded-tr-2xl rounded-b-2xl"
          />
        </div>
        <img src={dish11} alt="Food Dish" className="absolute bottom-10 -left-10 w-80" />
      </div>

      {/* ✅ Popup Display on the Same Page */}
      <Book isOpen={showPopup} onClose={() => setShowPopup(false)} />
    </section>
  );
};

export default HeroSection;
