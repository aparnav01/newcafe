// import React, { useState } from "react";
// import Group3 from "../assets/Group3.png"; // Keep only garlic image
// import Group from "../assets/Group.png";
// import Group2 from "../assets/Group2.png";
// import Group5 from "../assets/Group5.png";
// import GarlicBg from "../assets/GarlicBg.png";


// const ContactPage = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(
//       `Thank you, ${formData.name}! Your message has been noted:\n\nPhone: ${formData.phone}\nMessage: ${formData.message}`
//     );
//     setFormData({ name: "", phone: "", message: "" });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-4">
//       {/* Main Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
//         {/* Left Info */}
//         <div className="space-y-6 bg-white p-8 rounded-2xl shadow-md flex flex-col justify-center">
//           <div>
//             <h3 className="font-semibold text-lg text-gray-800">Opening Hours</h3>
//             <p className="text-gray-600 mt-1">11:00 AM – 11:00 PM</p>
//           </div>
//           <div>
//             <h3 className="font-semibold text-lg text-gray-800">Working Days</h3>
//             <p className="text-gray-600 mt-1">Tuesday – Sunday</p>
//             <p className="text-red-600 mt-1 font-medium">Monday: Closed</p>
//           </div>
//           <div>
//             <h3 className="font-semibold text-lg text-gray-800">Visit / Call</h3>
//             <p className="text-gray-600 mt-1">Trivandrum, Kerala</p>
//             <p className="text-gray-600 mt-1">Phone: +91 9562418312</p>
//           </div>
//         </div>

//         {/* Right Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white p-8 rounded-2xl shadow-md space-y-5 flex flex-col justify-center"
//         >
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Your Name"
//             className="p-3 border rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-[#EA6D27]"
//             required
//           />
//           <input
//             type="text"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             placeholder="Phone Number"
//             className="p-3 border rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-[#EA6D27]"
//             required
//           />
//           <textarea
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             placeholder="Your Message"
//             rows={4}
//             className="p-3 border rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-[#EA6D27] resize-none"
//             required
//           />
//           <button
//             type="submit"
//             className="sm:col-span-2  sm:py-4 hover:shadow-lg hover:scale-105 transition-transform duration-300 text-sm sm:text-base bg-[#101a45] text-white px-8 py-3 font-semibold rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md over:scale-105  hover:bg-[#ff4500]"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ContactPage;
