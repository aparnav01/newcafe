import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";
import Book from "./Book"; // ✅ Import Popup Component

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isPopupOpen, setIsPopupOpen] = useState(false); // ✅ Popup state
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // ✅ Detect scroll to change navbar background and active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (location.pathname === "/") {
        const sections = document.querySelectorAll(".scroll-section");
        let current = "home";

        sections.forEach((section, index) => {
          const sectionTop = section.offsetTop - 120;
          const sectionHeight = section.clientHeight;

          if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
          ) {
            switch (index) {
              case 0:
                current = "home";
                break;
              case 1:
                current = "about";
                break;
              case 2:
                current = "menu";
                break;
              case 3:
                current = "chef";
                break;
              case 4:
                current = "review";
                break;
              case 5:
                current = "testimonial";
                break;
              default:
                current = "home";
            }
          }
        });

        setActiveSection(current);
      } else {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // ✅ Smooth scroll to section
  const handleScrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.querySelectorAll(".scroll-section")[sectionId];
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 500);
    } else {
      const section = document.querySelectorAll(".scroll-section")[sectionId];
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
    closeMobileMenu();
  };

  // ✅ Navbar Links
  const navLinks = [
    { label: "Home", id: 0, section: "home", path: "/" },
    { label: "About Us", id: 1, section: "about", path: "/about" },
    { label: "Menu", id: 2, section: "menu", path: "/SpecialDishes" },
    { label: "Chef", id: 3, section: "chef", path: "/chef" },
    { label: "Review", id: 4, section: "review", path: "/Writereview" },
    { label: "Testimonial", id: 5, section: "testimonial", path: "/testimonial" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 font-arizona transition-all duration-300 ${
          isScrolled ? "bg-white/95 shadow-md backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 md:px-10 md:py-6">
          {/* ✅ Logo */}
          <div>
            <img
              src={logo}
              alt="logo"
              className="w-20 h-16 sm:w-24 sm:h-20 object-contain cursor-pointer"
              onClick={() => handleScrollToSection(0)}
            />
          </div>

          {/* ✅ Desktop Menu */}
          <div className="hidden lg:flex items-center gap-12 text-black text-lg font-medium ml-10">
            {navLinks.map((link) => {
              const isActive =
                (location.pathname === "/" && activeSection === link.section) ||
                (location.pathname !== "/" &&
                  location.pathname.toLowerCase() === link.path.toLowerCase());

              return (
                <button
                  key={link.label}
                  onClick={() => handleScrollToSection(link.id)}
                  className={`text-[18px] transition-colors duration-300 ${
                    isActive
                      ? "text-[#EA6D27] font-semibold"
                      : "hover:text-[#EA6D27]"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* ✅ Book Button (Popup Trigger) */}
          <div className="hidden lg:block">
            <button
              onClick={() => setIsPopupOpen(true)} // ✅ Opens popup
              className="bg-[#101A24] text-white px-10 py-2 font-semibold text-[18px] rounded-[15px] rounded-bl-[5px] rounded-tr-[5px] shadow-md transition-transform hover:bg-[#EA6D27] mr-10 hover:scale-105"
            >
              Book a Table
            </button>
          </div>

          {/* ✅ Mobile Toggle */}
          <div className="lg:hidden">
            <button onClick={toggleMobileMenu} className="text-black text-2xl">
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* ✅ Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden px-6 py-4 text-white text-lg font-semibold bg-[#101A24] space-y-4 transition-all duration-300">
            {navLinks.map((link) => {
              const isActive =
                (location.pathname === "/" && activeSection === link.section) ||
                (location.pathname !== "/" &&
                  location.pathname.toLowerCase() === link.path.toLowerCase());

              return (
                <button
                  key={link.label}
                  onClick={() => handleScrollToSection(link.id)}
                  className={`block w-full text-left ${
                    isActive ? "text-[#EA6D27]" : "hover:text-[#EA6D27]"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* ✅ Popup Trigger in Mobile */}
            <button
              onClick={() => {
                setIsPopupOpen(true);
                closeMobileMenu();
              }}
              className="w-full mt-4 bg-[#EA6D27] text-white px-6 py-2 rounded-lg text-lg font-bold hover:bg-white hover:text-[#EA6D27] transition-all duration-300"
            >
              Book a Table
            </button>
          </div>
        )}
      </nav>

      {/* ✅ Booking Popup */}
      <Book isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
};

export default Navbar;