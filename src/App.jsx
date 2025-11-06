import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";
import Homepage from "./Components/Homepage";
import SpecialDishes from "./Components/SpecialDishes";
// import Contactus from "./Components/Contactus";
import Bread from "./Components/Dishes/Bread";
import Juice from "./Components/Dishes/Juice";
import Hot from "./Components/Dishes/Hot";
import MainCourse from "./Components/Dishes/MainCourse";
import Book from "./Components/Book";
import Chef from "./Components/Chef";
import Testimonial from "./Components/Testimonial";
// import Newsletter from "./Components/Newsletter";
import About from "./Components/About";
import WriteReview from "./Components/WriteReview";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ Layout wraps all pages that need Navbar + Footer */}
        <Route element={<Layout />}>
          {/* <Route index element={<Homepage />} /> */}
          <Route
                index
                element={
                  <div className="scroll-container">
                    <section className="scroll-section">
                      <Homepage/>
                    </section>
                    <section className="scroll-section">
                      <About />
                    </section>
                    <section className="scroll-section">
                      <SpecialDishes />
                    </section>
                    <section className="scroll-section">
                      <Chef />
                    </section>
                    <section className="scroll-section">
                      <WriteReview />
                    </section>
                    <section className="scroll-section">
                      <Testimonial />
                    </section>
                    
                    {/* <section className="scroll-section">
                      <Book />
                    </section> */}
                  </div>
                }
              />
          <Route path="SpecialDishes" element={<SpecialDishes />} />
          {/* <Route path="Contactus" element={<Contactus />} /> */}
          <Route path="Bread" element={<Bread />} />
          <Route path="Juice" element={<Juice />} />
          <Route path="Hot" element={<Hot />} />
          <Route path="MainCourse" element={<MainCourse />} />          
          <Route path="Book" element={<Book />} />
          <Route path="testimonial" element={<Testimonial />} />
          <Route path="Footer" element={<Footer />} />
          {/* <Route path="newsletter" element={<Newsletter />} /> */}
          <Route path="navbar" element={<Navbar />} />
          <Route path="about" element={<About />} />
          <Route path="writereview" element={<WriteReview />} />
          <Route path="Chef" element={<Chef />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};


export default App;


