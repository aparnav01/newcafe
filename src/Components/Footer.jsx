import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import logo from "../assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-200 border-t border-gray-800">
      {/* Main Footer Layout */}
      <div className="container mx-auto px-6 md:px-16 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Logo and Info */}
        <div>
          <div className="flex items-center mb-4">
            <img
              src={logo}
              alt="logo"
              className="w-14 h-14 rounded-full object-cover mr-3"
            />
            <span className="font-bold text-lg text-white">CALICUT CUISINE</span>
          </div>
          <p className="text-sm text-gray-300">
            Taste the magic of spices, tender meat, and aromatic rice in every unforgettable biriyani.
          </p>
          
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-sm font-semibold uppercase text-white mb-4">Navigation</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-orange-500">Home</a></li>
            <li><a href="/about" className="hover:text-orange-500">About us</a></li>
            <li><a href="/SpecialDishes" className="hover:text-orange-500">Menu</a></li>
            <li><a href="/chef" className="hover:text-orange-500">Chef</a></li>
            <li><a href="/testimonial" className="hover:text-orange-500">Testimonials</a></li>
            <li><a href="/WriteReview" className="hover:text-orange-500">Review</a></li>
          </ul>
        </div>

        {/* Menu */}
        <div>
          <h3 className="text-sm font-semibold uppercase text-white mb-4">Menu</h3>
          <ul className="space-y-2">
            <li><a href="/MainCourse" className="hover:text-orange-500">Main Course</a></li>
            <li><a href="/Bread" className="hover:text-orange-500">Breads</a></li>
            <li><a href="/Hot" className="hover:text-orange-500">Hot Beverages</a></li>
            <li><a href="/Juice" className="hover:text-orange-500">Fresh Juices</a></li>
          </ul>
        </div>

        {/* Address */}
        <div>
          <h3 className="text-sm font-semibold uppercase text-white mb-4">Address</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            TC 1/3788/1, Ground Floor,<br />
            AI Radwa Tower, Kazhakkoottam,<br />
            Trivandrum.<br/>
            +91- 9605462971
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-400">
        © 2025 CALICUT CUISINE. All Rights Reserved. Designed by{" "}
        <span className="font-semibold text-white">Blitzcodeitsolutionsllp</span>.
      </div>
    </footer>
  );
};

export default Footer;
