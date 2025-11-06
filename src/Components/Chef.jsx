import React, { useState } from "react";
import { Link } from "react-router-dom";
import chefImg from "../assets/chef.png";
import garlic from "../assets/Garlic.jpg";
import leaf from "../assets/leaf.jpg";
import { FaCheck } from "react-icons/fa";
import Book from "./Book"; // ✅ Import the popup

const Chef = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false); // ✅ Popup state handler

  return (
    <div className="relative bg-white overflow-hidden">
      {/* 🌿 Decorative Background */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 relative z-10">
        <img
          src={leaf}
          alt="Leaf"
          className="absolute top-0 left-0 size-40 opacity-20 pointer-events-none z-0"
        />
        <img
          src={garlic}
          alt="Garlic"
          className="absolute top-0 ml-3 size-60 opacity-20 pointer-events-none z-0"
        />

        {/* 🍳 Left Content */}
        <div className="md:w-1/2 space-y-8 relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black ml-36 mt-28">
              Our <span className="text-black">Expert Chef</span>
            </h2>
            <p className="text-gray-500 mt-7 mr-20 ml-38">
              Our expert chef brings passion, creativity, and years of
              experience to every dish, crafting flavors that delight every
              palate.
            </p>
          </div>

          {/* ✅ Bullet Points */}
          <div className="grid grid-cols-2 gap-y-6 text-gray-700 mr-36 ml-40">
            {[
              "Brings love and dedication to every recipe.",
              "Blends tradition with modern flavors beautifully.",
              "Trained and experienced in fine culinary techniques.",
              "Chooses only the freshest and finest ingredients.",
              "Crafts each dish to achieve a perfect balance of taste.",
              "Aims to make every meal a memorable experience.",
            ].map((text, i) => (
              <div key={i} className="flex items-start space-x-3">
                <div className="w-8 h-5 bg-orange-500 rounded-full flex items-center justify-center mt-1">
                  <FaCheck className="text-white text-xs" />
                </div>
                <p className="text-sm">{text}</p>
              </div>
            ))}
          </div>

          {/* 🍽️ Buttons */}
          <div className="flex justify-center lg:justify-start gap-4 pt-4 ml-40">
            <Link
              to="/SpecialDishes"
              className="bg-[#101a24] text-white px-8 py-3 font-semibold
                         rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md
                         hover:bg-[#ea6027] hover:shadow-lg hover:scale-105
                         duration-300"
            >
              Menu
            </Link>

            {/* ✅ Open Popup instead of routing */}
            <button
              onClick={() => setIsPopupOpen(true)}
              className="bg-[#101a24] text-white px-8 py-3 font-semibold
                         rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md
                         hover:bg-[#ea6027] hover:shadow-lg hover:scale-105
                         duration-300"
            >
              Book a Table
            </button>
          </div>
        </div>

        {/* 👨‍🍳 Right Image */}
        <div className="relative mt-10 md:mt-0 md:w-1/2 flex justify-center z-10">
          <div className="w-80 h-100 md:w-110 md:h-80 rounded-full flex items-center justify-center mt-0">
            <img
              src={chefImg}
              alt="chef"
              className="w-110 md:w-110 object-cover rounded-full"
            />
          </div>
        </div>
      </section>

      {/* ✅ Booking Popup (opens when button clicked) */}
      <Book isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </div>
  );
};

export default Chef;
