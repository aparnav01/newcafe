import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Star } from "lucide-react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebaseConfig";
import bgImage from "../assets/frypan.jpg"; // ✅ background image
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Testimonial = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    // ✅ Real-time listener — newest first
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewsList = snapshot.docs.map((doc) => doc.data());
      setTestimonials(reviewsList);
    });

    return () => unsubscribe();
  }, []);

  const settings = {
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="relative py-20 px-6 md:px-20 overflow-x-hidden font-sans">
      {/* ✅ Background Image */}
      <img
        src={bgImage}
        alt="Background"
        className="absolute top-0 left-0 w-[22rem] opacity-60 mt-36 -z-10"
      />

      <section className="relative z-10 text-gray-800">
        <div className="text-center mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Happy Customers
          </h2>
          <p className="text-gray-500 mt-5 max-w-md mx-auto">
            Hear what our valued customers have to say about us.
          </p>
        </div>

        <div className="px-3 md:px-40 mt-10">
          <Slider {...settings}>
            {testimonials.length > 0 ? (
              testimonials.map((item, index) => (
                <div key={index} className="px-4 py-10">
                  <div className="bg-gray-100 rounded-[15px] rounded-br-[90px] rounded-tl-[90px] shadow-md p-8 pt-16 text-center relative flex flex-col justify-between min-h-[320px]">
                    {/* ✅ Actual Gmail Profile Picture */}
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                      <img
                        src={
                          item.photo
                            ? item.photo
                            : "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                        }
                        alt={item.name}
                        className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                        referrerPolicy="no-referrer" // ✅ Important for Google Photos
                      />
                    </div>

                    {/* ⭐ Star Rating */}
                    <div className="flex justify-center mb-3 text-yellow-400">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>

                    {/* 💬 Review Message */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {item.message}
                    </p>

                    {/* 👤 Reviewer Name */}
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">
                No reviews yet. Be the first to add one!
              </p>
            )}
          </Slider>
        </div>
      </section>
    </div>
  );
};

export default Testimonial;
