import React from "react";
import "../../App.css";


// Background images
import Group3 from "../../assets/Group3.png";
import Group from "../../assets/Group.png"
import Group2 from "../../assets/Group2.png"
import Group4 from "../../assets/Group4.png"
import Group5 from "../../assets/Group5.png"
import GarlicBg from "../../assets/GarlicBg.png"
import Group6 from "../../assets/Group6.png"
import Group7 from "../../assets/Group7.png"


const Commonlayoutdish = ({ title, subtitle, dishes }) => {
  return (
    <div className="relative text-gray-800 py-20 px-6 md:px-20 h-full font-sans bg-fixed  overflow-hidden bg-[#f3f3f4]">
      {/* Background Images */}
      <img src={Group3} alt="" className="absolute top-0 ml-260 mt-240 size-20 z-0 pointer-events-none"/>
      <img src={Group} alt="" className="absolute top-0 ml-290 mt-220 size-40 z-0 pointer-events-none"/>
      <img src={Group4} alt="" className="absolute top-0 ml-60 mb-220 size-50 z-0 pointer-events-none"/>
      <img src={Group6} alt="" className="absolute top-0 ml-230 mb-220 size-50 z-0 pointer-events-none"/>
      <img src={Group7} alt="" className="absolute top-0 ml-60 mt-120 size-50 z-0 pointer-events-none"/>
      <img src={Group7} alt="" className="absolute top-0 ml-290 mt-290 size-40 z-0 pointer-events-none"/>
      <img src={Group2} alt="" className="absolute top-0 ml-100 mt-290 size-50 z-0 pointer-events-none"/>
      <img src={Group4} alt="" className="absolute top-0 ml-150 mt-400 size-50 z-0 pointer-events-none"/>
      <img src={Group3} alt="" className="absolute top-0 ml-190 mt-450 size-20 z-0 pointer-events-none"/>
      <img src={Group3} alt="" className="absolute top-0 ml-200 mt-300 size-20 z-0 pointer-events-none"/>
      <img src={GarlicBg} alt="" className="absolute top-0 ml-220 mt-470 size-20 z-0 pointer-events-none"/>
      <img src={Group5} alt="" className="absolute top-0 ml-290 mt-470 size-80 z-0 pointer-events-none"/>
      <img src={Group4} alt="" className="absolute top-0 ml-290 mt-350 size-80 z-0 pointer-events-none"/>

      <div className="relative z-10 mt-35">
        {/* Section Title */}
        <div className="text-center mb-16 mt-19 text-black">
          <h2 className="text-4xl font-semibold mb-3">{title}</h2>
          <p className="max-w-xl mx-auto">{subtitle}</p>
        </div>

        {/* Dish Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-20 mb-24">
          {dishes.map((dish, index) => (
            <div key={index} className="relative bg-gray shadow-md p-6 text-center rounded-t-2xl rounded-l-2xl rounded-br-[4rem] rounded-tl-[4rem] rounded-tr-2xl rounded-b-2xl h-80 hover:scale-105 transition-transform hover:bg-white hover:border-white border-2 border-white">
              <div className="w-36 h-36 mx-auto -mt-20 rounded-full overflow-hidden border-2 border-white shadow-md cursor-pointer">
                <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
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

export default Commonlayoutdish;