import React from "react";
import "../App.css";

import i1 from "../assets/i1.jpeg";
import dish1 from "../assets/dish1.jpeg";
import dish2 from "../assets/dish2.png";
import i3 from "../assets/i3.jpeg";
import i4 from "../assets/i4.jpeg";
import i5 from "../assets/i5.jpeg";
import i6 from "../assets/i6.jpeg";
import dish7 from "../assets/dish7.png";
import dish11 from "../assets/dish11.png";
import i7 from "../assets/i7.jpeg";
import i8 from "../assets/i8.jpeg";
import Group3 from "../assets/Group3.png"; // Keep only garlic image
import Group from "../assets/Group.png";
import Group2 from "../assets/Group2.png";
import Group4 from "../assets/Group4.png";
import Group5 from "../assets/Group5.png";
import GarlicBg from "../assets/GarlicBg.png";
import Group6 from "../assets/Group6.png";
import Group7 from "../assets/Group7.png";


const dishes = [
  { name: "Malabar Chicken Dum Biriyani", price: "₹110/170", img: i1, desc: "A rich Calicut special, layered with fragrant rice, tender chicken, and aromatic spices, slow-cooked to bring out authentic Malabar flavors." },
  { name: "Fry Biriyani(Half/Full)", price: "₹120/180", img: dish1, desc: "A flavorful twist on the classic, featuring spiced fried chicken layered with fragrant rice and rich masala for a perfect Calicut-style treat." },
  { name: "Ghee Rice", price: "₹80", img: dish2, desc: "Fragrant basmati rice cooked in pure ghee with subtle spices and garnished with fried onions and cashews." },
  { name: "Beef Fry", price: "₹140", img: i3, desc: "A dry-fried delicacy with roasted coconut, curry leaves, and black pepper — a true Kerala classic." },
  { name: "Beef Roast", price: "₹150", img: i4, desc: "Slow-roasted beef in a dark, spicy masala — rich, bold, and full of Kerala’s signature flavors." },
  { name: "Special Calicut Chicken Fry", price: "₹130", img: i5, desc: "Crispy, spicy, and juicy — chicken marinated with traditional Calicut spices and fried to perfection." },
  { name: "Chicken Stew", price: "₹100", img: dish7, desc: "Tender chicken pieces slow-cooked in creamy coconut milk with mild spices and veggies for a soothing taste." },
  { name: "Special Calicut Chicken Curry", price: "₹120", img: i6, desc: "Crispy, spicy, and juicy — chicken marinated with traditional Calicut spices and fried to perfection." },
  { name: "Veg Curry ", price: "₹60", img: i7, desc: "A flavorful mix of seasonal vegetables simmered in a rich, spiced coconut gravy. Perfect comfort food for any meal." },
  { name: "Kappa ", price: "₹50", img: i8, desc: "Soft-boiled tapioca seasoned with coconut and spices — best enjoyed with spicy meat curries." },
];

const SpecialDishes = () => {
  return (
    <div
      className="relative text-gray-800 py-20 px-6 md:px-20 h-full font-sans bg-fixed overflow-hidden bg-[#f3f3f4]"
    >
      {/* Optional overlay for readability */}
      <div className="absolute inset-0 bg-opacity-0"></div>

      {/* Bottom Right Background Image */}
      <img src={Group3} alt="" className="absolute  top-0  ml-260 mt-240 size-20 opacity-100 pointer-events-none z-0"/>
      <img src={Group} alt="" className="absolute  top-0  ml-290 mt-220 size-40 opacity-100 pointer-events-none z-0"/>
      <img src={Group4} alt="" className="absolute  top-0  ml-60 mb-220 size-50 opacity-100 pointer-events-none z-0"/>
      <img src={Group6} alt="" className="absolute  top-0  ml-230 mb-220 size-50 opacity-100 pointer-events-none z-0"/>
      <img  src={Group7} alt="" className="absolute  top-0  ml-60 mt-120 size-50 opacity-100 pointer-events-none z-0"/>
      <img  src={Group7} alt="" className="absolute  top-0  ml-290 mt-290 size-40 opacity-100 pointer-events-none z-0"/>
       <img src={Group2} alt="" className="absolute  top-0  ml-100 mt-290 size-50 opacity-100 pointer-events-none z-0"/>
      <img src={Group4} alt=""  className="absolute  top-0  ml-150 mt-400 size-50 opacity-100 pointer-events-none z-0"/>
      <img src={Group3} alt=""  className="absolute  top-0  ml-190 mt-450 size-20 opacity-100 pointer-events-none z-0"/>
      <img src={Group3} alt=""  className="absolute  top-0  ml-200 mt-300 size-20 opacity-100 pointer-events-none z-0"/>
      <img src={GarlicBg} alt=""  className="absolute  top-0  ml-220 mt-470 size-20 opacity-100 pointer-events-none z-0"/>
      <img src={Group5} alt="" className="absolute  top-0  ml-290 mt-470 size-80 opacity-100 pointer-events-none z-0"/>
      <img src={Group4} alt="" className="absolute  top-0  ml-290 mt-350 size-80 opacity-100 pointer-events-none z-0"/>

      <div className="relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 text-black">
          <h2 className="text-4xl font-semibold mb-3">Our Special Dishes</h2>
          <p className="max-w-xl mx-auto">
            "Delight in every bite — our chef's special creations made with love."
          </p>
        </div>

        {/* Dish Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-20 mb-24 ">
          {dishes.map((dish, index) => (
            <div key={index}className="relative bg-gray shadow-md p-6 text-center rounded-t-2xl rounded-l-2xl rounded-br-[4rem] rounded-tl-[4rem] rounded-tr-2xl rounded-b-2xl h-80 hover:scale-105 transition-transform hover:bg-white hover:border-white border-2 border-white">
              <div className="w-36 h-36 mx-auto -mt-20 rounded-full overflow-hidden border-2 border-white shadow-md cursor-pointer">
                <img src={dish.img} alt={dish.name}className="w-full h-full object-cover" />
              </div>

              <div className="mt-16">
                <h3 className="font-semibold text-lg capitalize">{dish.name}</h3>
                <p className="text-gray-500 text-sm mt-2">{dish.desc}</p>
              </div>

              <div className="absolute top-[0] ml-45 mb-10 w-15 h-15 flex items-center justify-center bg-gray-900 text-white rounded-full text-sm font-semibold shadow-md">
                {dish.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecialDishes;



