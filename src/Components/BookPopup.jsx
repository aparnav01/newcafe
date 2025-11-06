// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { CheckCircle, X } from "lucide-react";

// const BookPopup = ({ isOpen, onClose }) => {
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     date: "",
//     people: 1,
//     time: "",
//   });

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setShowSuccess(true);
//     setTimeout(() => {
//       setShowSuccess(false);
//       onClose();
//       setFormData({ name: "", phone: "", date: "", people: 1, time: "" });
//     }, 2000);
//   };

//   useEffect(() => {
//     document.body.style.overflow = isOpen ? "hidden" : "auto";
//   }, [isOpen]);

//   return (
//     <>
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               className="relative bg-white p-8 rounded-3xl shadow-2xl w-[90%] max-w-lg"
//               initial={{ y: 50, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               exit={{ y: 50, opacity: 0 }}
//               transition={{ duration: 0.3, ease: "easeOut" }}
//             >
//               <button
//                 onClick={onClose}
//                 className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
//               >
//                 <X size={24} />
//               </button>
//               <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
//                 Book a Table
//               </h2>
//               <p className="text-gray-600 text-center mb-6 text-sm">
//                 Reserve your table in advance.
//               </p>

//               <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 sm:gap-6">
//                 <input type="text" name="name" value={formData.name} onChange={handleChange}
//                   placeholder="Your Name"
//                   className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]" required />
//                 <input type="text" name="phone" value={formData.phone} onChange={handleChange}
//                   placeholder="Phone Number"
//                   className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]" required />
//                 <input type="date" name="date" value={formData.date} onChange={handleChange}
//                   className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]" required />
//                 <input type="number" name="people" value={formData.people} onChange={handleChange}
//                   placeholder="People" min={1}
//                   className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]" required />
//                 <select name="time" value={formData.time} onChange={handleChange}
//                   className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27] col-span-2" required>
//                   <option value="">Select Time Slot</option>
//                   {["11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM","10:00 PM"]
//                     .map((t) => <option key={t} value={t}>{t}</option>)}
//                 </select>
//                 <button type="submit"
//                   className="col-span-2 bg-[#101a24] text-white py-3 rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] hover:bg-[#ff4500] hover:scale-105 transition-all duration-300">
//                   Book Now
//                 </button>
//               </form>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <AnimatePresence>
//         {showSuccess && (
//           <motion.div
//             className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50"
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 40 }}
//             transition={{ duration: 0.4 }}
//           >
//             <motion.div className="bg-white rounded-2xl p-8 text-center shadow-2xl w-[90%] max-w-md">
//               <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
//               <h3 className="text-2xl font-semibold text-gray-800 mb-2">
//                 Thank You!
//               </h3>
//               <p className="text-gray-600">
//                 Your table has been booked successfully.
//               </p>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default BookPopup;
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, Clock, CalendarDays, MapPin, Phone } from "lucide-react";

const BookPopup = ({ isOpen, onClose }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    people: 1,
    time: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
      setFormData({ name: "", phone: "", date: "", people: 1, time: "" });
    }, 2000);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <>
      {/* ✅ Popup container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-white rounded-3xl shadow-2xl w-[95%] max-w-4xl overflow-hidden"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {/* ❌ Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              >
                <X size={24} />
              </button>

              {/* 🌿 Two-column layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* 🕓 Left side — Info section */}
                <div className="bg-[#f9f9f9] p-8 md:p-10 flex flex-col justify-center space-y-5 border-r border-gray-200">
                  <h3 className="text-2xl font-semibold text-[#101A24] mb-2">
                    Visit Us Anytime
                  </h3>

                  <div className="space-y-4 text-gray-700 text-sm sm:text-base">
                    <div className="flex items-start space-x-2">
                      <Clock size={18} className="text-[#EA6D27] mt-0.5" />
                      <p>
                        <span className="font-medium text-gray-800">
                          Opening Hours:
                        </span>{" "}
                        11:00 AM – 11:00 PM
                      </p>
                    </div>

                    <div className="flex items-start space-x-2">
                      <CalendarDays size={18} className="text-[#EA6D27] mt-0.5" />
                      <p>
                        <span className="font-medium text-gray-800">
                          Working Days:
                        </span>{" "}
                        Tuesday – Sunday <br />
                        <span className="text-red-600 font-medium">
                          Monday – Closed
                        </span>
                      </p>
                    </div>

                    <div className="flex items-start space-x-2">
                      <MapPin size={18} className="text-[#EA6D27] mt-0.5" />
                      <p>
                        <span className="font-medium text-gray-800">Location:</span>{" "}
                        Trivandrum, Kerala
                      </p>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Phone size={18} className="text-[#EA6D27] mt-0.5" />
                      <p>
                        <span className="font-medium text-gray-800">Call Us:</span>{" "}
                        <a
                          href="tel:+919562418312"
                          className="text-[#EA6D27] hover:underline"
                        >
                          +91 95624 18312
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* 📋 Right side — Booking form */}
                <div className="p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
                    Book a Table
                  </h2>
                  <p className="text-gray-600 text-center mb-6 text-sm">
                    Reserve your table in advance — we’re open from 11:00 AM to 11:00 PM.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-2 gap-4 sm:gap-6"
                  >
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]"
                      required
                    />
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]"
                      required
                    />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]"
                      required
                    />
                    <input
                      type="number"
                      name="people"
                      value={formData.people}
                      onChange={handleChange}
                      placeholder="People"
                      min={1}
                      className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27]"
                      required
                    />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="p-3 border rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6D27] col-span-2"
                      required
                    >
                      <option value="">Select Time Slot</option>
                      {[
                        "11:00 AM",
                        "12:00 PM",
                        "1:00 PM",
                        "2:00 PM",
                        "3:00 PM",
                        "4:00 PM",
                        "5:00 PM",
                        "6:00 PM",
                        "7:00 PM",
                        "8:00 PM",
                        "9:00 PM",
                        "10:00 PM",
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="col-span-2 bg-[#101a24] text-white py-3 rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] hover:bg-[#ff4500] hover:scale-105 transition-all duration-300"
                    >
                      Book Now
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✅ Success popup */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div className="bg-white rounded-2xl p-8 text-center shadow-2xl w-[90%] max-w-md">
              <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                Thank You!
              </h3>
              <p className="text-gray-600">
                Your table has been booked successfully.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BookPopup;
