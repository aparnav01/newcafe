// import React, { useState } from "react";
// import "../App.css";
// import Book from "./Book"; // ✅ Import Popup Component

// // Images
// import dish1 from "../assets/dish1.jpeg";
// import b4 from "../assets/b4.png";
// import dish8 from "../assets/dish8.jpeg";
// import dish11 from "../assets/dish11.png";
// import Group3 from "../assets/Group3.png";
// import Group from "../assets/Group.png";
// import Group2 from "../assets/Group2.png";
// import Group4 from "../assets/Group4.png";
// import Group5 from "../assets/Group5.png";
// import GarlicBg from "../assets/GarlicBg.png";
// import Group6 from "../assets/Group6.png";
// import Group7 from "../assets/Group7.png";
// import tea from "../assets/tea.jpeg";

// const dishes = [
//   {
//     name: "MAIN COURSE",
//     img: dish1,
//     desc: "Delight in the authentic flavors of Calicut cuisine with our carefully crafted main course dishes. Each plate is rich in tradition, blending bold spices and homely comfort to bring you the true taste of Calicut.",
//   },
//   {
//     name: "BREADS",
//     img: b4,
//     desc: "Enjoy the soft and comforting flavors of traditional Calicut breads like appam, idiyappam, and fresh bread — perfect companions to our rich and flavorful curries.",
//   },
//   {
//     name: "FRESH JUICES ",
//     img: dish8,
//     desc: "Refresh yourself with our selection of fresh Calicut-style juices, including lime, mint lime, nannari sarbath, watermelon, and pineapple — perfectly blended for a cool, natural burst of flavor.",
//   },
//   {
//     name: "HOT BEVERAGES",
//     img: tea,
//     desc: "Warm up with our comforting range of hot beverages, including tea, coffee, boost, and horlicks — the perfect way to relax and refresh any time of the day.",
//   },
// ];

// const SpecialDishes = () => {
//   const [showPopup, setShowPopup] = useState(false); // ✅ Popup state

//   return (
//     <div className="relative text-gray-800 py-20 px-6 md:px-20 h-full font-sans bg-fixed overflow-hidden bg-[#f3f3f4]">
//       {/* Background Images */}
//       <img src={Group3} alt="" className="absolute top-0 ml-260 mt-240 size-20 opacity-100 pointer-events-none z-0" />
//       <img src={Group} alt="" className="absolute top-0 ml-290 mt-220 size-40 opacity-100 pointer-events-none z-0" />
//       <img src={Group4} alt="" className="absolute top-0 ml-60 mt-10 size-50 opacity-100 pointer-events-none z-0" />
//       <img src={Group6} alt="" className="absolute top-0 ml-230 size-50 opacity-100 pointer-events-none z-0" />
//       <img src={Group7} alt="" className="absolute top-0 ml-60 mt-120 size-50 opacity-100 pointer-events-none z-0" />
//       <img src={Group7} alt="" className="absolute top-0 ml-290 mt-290 size-40 opacity-100 pointer-events-none z-0" />
//       <img src={Group2} alt="" className="absolute top-0 ml-100 mt-290 size-50 opacity-100 pointer-events-none z-0" />
//       <img src={Group4} alt="" className="absolute top-0 ml-150 mt-400 size-50 opacity-100 pointer-events-none z-0" />
//       <img src={Group3} alt="" className="absolute top-0 ml-190 mt-450 size-20 opacity-100 pointer-events-none z-0" />
//       <img src={Group3} alt="" className="absolute top-0 ml-200 mt-300 size-20 opacity-100 pointer-events-none z-0" />
//       <img src={GarlicBg} alt="" className="absolute top-0 ml-220 mt-470 size-20 opacity-100 pointer-events-none z-0" />
//       <img src={Group5} alt="" className="absolute top-0 ml-290 mt-470 size-80 opacity-100 pointer-events-none z-0" />
//       <img src={Group4} alt="" className="absolute top-0 ml-290 mt-350 size-80 opacity-100 pointer-events-none z-0" />

//       <div className="relative z-10 mt-35">
//         {/* Section Title */}
//         <div className="text-center mb-16 text-black">
//           <h2 className="text-4xl font-semibold mb-3">Our Special Dishes</h2>
//           <p className="max-w-xl mx-auto">
//             Delight in every bite — our chef's special creations made with love.
//           </p>
//         </div>

//         {/* Dish Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-20 mb-24">
//           {dishes.map((dish, index) => (
//             <div
//               key={index}
//               className="relative bg-gray shadow-md p-6 text-center rounded-t-2xl rounded-l-2xl rounded-br-[4rem] rounded-tl-[4rem] rounded-tr-2xl rounded-b-2xl h-80 hover:scale-105 transition-transform hover:bg-white hover:border-white border-2 border-white cursor-pointer"
//             >
//               <div className="w-36 h-36 mx-auto -mt-20 rounded-full overflow-hidden border-2 border-white shadow-md">
//                 <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
//               </div>

//               <div className="mt-9">
//                 <h3 className="font-semibold text-lg capitalize">{dish.name}</h3>
//                 <p className="text-gray-500 text-sm mt-2">{dish.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Welcome Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center text-black">
//           <div className="flex justify-center">
//             <img src={dish11} alt="Main Dish" className="w-full rounded-2xl" />
//           </div>

//           <div>
//             <h2 className="text-4xl font-semibold mb-4">
//               Welcome to Our <br />Restaurant
//             </h2>
//             <p className="mb-6">
//               Experience the authentic taste of Kerala with our handcrafted dishes
//               made from the freshest ingredients. Every plate tells a story of
//               flavor, tradition, and love.
//             </p>

//             {/* ✅ Popup Button (No Link, same page modal) */}
//             <div className="flex justify-center lg:justify-start gap-4">
//               <button
//                 onClick={() => setShowPopup(true)}
//                 className="bg-[#101a24] text-white px-8 py-3 font-semibold
//                            rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md
//                            hover:bg-[#ea6027] hover:shadow-lg hover:scale-105
//                            duration-300"
//               >
//                 Book a Table
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ✅ Popup Displayed on the Same Page */}
//       <Book isOpen={showPopup} onClose={() => setShowPopup(false)} />
//     </div>
//   );
// };

// export default SpecialDishes;
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import Bookpopup from "./Bookpopup";

import dish1 from "../assets/dish1.jpeg";
import b4 from "../assets/b4.png";
import dish8 from "../assets/dish8.jpeg";
import dish11 from "../assets/dish11.png";
import Group3 from "../assets/Group3.png";
import Group from "../assets/Group.png";
import Group2 from "../assets/Group2.png";
import Group4 from "../assets/Group4.png";
import Group5 from "../assets/Group5.png";
import GarlicBg from "../assets/GarlicBg.png";
import Group6 from "../assets/Group6.png";
import Group7 from "../assets/Group7.png";
import tea from "../assets/tea.jpeg";

const dishes = [
  {
    name: "MAIN COURSE",
    img: dish1,
    desc: "Delight in the authentic flavors of Calicut cuisine with our carefully crafted main course dishes.",
  },
  {
    name: "BREADS",
    img: b4,
    desc: "Enjoy the soft and comforting flavors of traditional Calicut breads.",
  },
  {
    name: "FRESH JUICES ",
    img: dish8,
    desc: "Refresh yourself with our fresh juices — lime, mint lime, nannari, watermelon & more.",
  },
  {
    name: "HOT BEVERAGES",
    img: tea,
    desc: "Warm beverages including tea, coffee, boost, and horlicks.",
  },
];

const dishLinks = {
  "MAIN COURSE": "/MainCourse",
  BREADS: "/bread",
  "FRESH JUICES ": "/Juice",
  "HOT BEVERAGES": "/hot",
};

const SpecialDishes = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="relative text-gray-800 py-20 px-6 md:px-20 h-full font-sans bg-fixed overflow-hidden bg-[#f3f3f4]">
 {/* Background Images */}
     <img src={Group3} alt="" className="absolute top-0 ml-260 mt-240 size-20 opacity-100 pointer-events-none z-0" />
      <img src={Group} alt="" className="absolute top-0 ml-290 mt-220 size-40 opacity-100 pointer-events-none z-0" />
   <img src={Group4} alt="" className="absolute top-0 ml-60 mt-10 size-50 opacity-100 pointer-events-none z-0" />
     <img src={Group6} alt="" className="absolute top-0 ml-230 size-50 opacity-100 pointer-events-none z-0" />
     <img src={Group7} alt="" className="absolute top-0 ml-60 mt-120 size-50 opacity-100 pointer-events-none z-0" />
      <img src={Group7} alt="" className="absolute top-0 ml-290 mt-290 size-40 opacity-100 pointer-events-none z-0" />
     <img src={Group2} alt="" className="absolute top-0 ml-100 mt-290 size-50 opacity-100 pointer-events-none z-0" />
     <img src={Group4} alt="" className="absolute top-0 ml-150 mt-400 size-50 opacity-100 pointer-events-none z-0" />
     <img src={Group3} alt="" className="absolute top-0 ml-190 mt-450 size-20 opacity-100 pointer-events-none z-0" />
     <img src={Group3} alt="" className="absolute top-0 ml-200 mt-300 size-20 opacity-100 pointer-events-none z-0" />     <img src={GarlicBg} alt="" className="absolute top-0 ml-220 mt-470 size-20 opacity-100 pointer-events-none z-0" />
     <img src={Group5} alt="" className="absolute top-0 ml-290 mt-470 size-80 opacity-100 pointer-events-none z-0" />
    <img src={Group4} alt="" className="absolute top-0 ml-290 mt-350 size-80 opacity-100 pointer-events-none z-0" />

      <div className="relative z-10 mt-35">
        <div className="text-center mb-16 text-black">
          <h2 className="text-4xl font-semibold mb-3">Our Special Dishes</h2>
          <p className="max-w-xl mx-auto">
            Delight in every bite — our chef's special creations made with love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-20 mb-24">
          {dishes.map((dish, index) => {
            const link = dishLinks[dish.name];

            const cardContent = (
              <div className="relative bg-gray shadow-md p-6 text-center rounded-t-2xl rounded-l-2xl rounded-br-[4rem] rounded-tl-[4rem] rounded-tr-2xl rounded-b-2xl h-80 hover:scale-105 transition-transform hover:bg-white hover:border-white border-2 border-white cursor-pointer">
                <div className="w-36 h-36 mx-auto -mt-20 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
                </div>
                <div className="mt-9">
                  <h3 className="font-semibold text-lg capitalize">{dish.name}</h3>
                  <p className="text-gray-500 text-sm mt-2">{dish.desc}</p>
                </div>
              </div>
            );

            return link ? (
              <Link key={index} to={link}>{cardContent}</Link>
            ) : (
              <div key={index}>{cardContent}</div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center text-black">
          <div className="flex justify-center">
            <img src={dish11} alt="Main Dish" className="w-full rounded-2xl" />
          </div>

          <div>
            <h2 className="text-4xl font-semibold mb-4">
              Welcome to Our <br />Restaurant
            </h2>
            <p className="mb-6">
              Experience the authentic taste of Kerala with our handcrafted dishes.
            </p>

            <div className="flex justify-center lg:justify-start gap-4">
              <button
                onClick={() => setShowPopup(true)}
                className="bg-[#101a24] text-white px-8 py-3 font-semibold rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md hover:bg-[#ea6027] hover:shadow-lg hover:scale-105 duration-300"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Popup (fixed JSX comment issue) */}
      {showPopup && <Bookpopup isOpen={showPopup} onClose={() => setShowPopup(false)} />}

    </div>
  );
};

export default SpecialDishes;
