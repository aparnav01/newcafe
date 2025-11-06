import React from "react";
import Commonlayoutdish from "../../Components/Dishes/Commonlayoutdish"
import i1 from "../../assets/i1.jpeg"
import dish1 from "../../assets/dish1.jpeg"
import dish2 from "../../assets/dish2.png"
import i3 from "../../assets/i3.jpeg"
import i4 from "../../assets/i4.jpeg"
import i5 from "../../assets/i5.jpeg"
import dish7 from "../../assets/dish7.png"
import i6 from "../../assets/i6.jpeg"
import i7 from "../../assets/i7.jpeg"
import i8 from "../../assets/i8.jpeg"


const mainCourseDishes = [
  { name: "Malabar Chicken Dum Biriyani", price: "₹110/170", img: i1, desc: "A rich Calicut special, layered with fragrant rice, tender chicken, and aromatic spices." },
  { name: "Fry Biriyani(Half/Full)", price: "₹120/180", img: dish1, desc: "Spiced fried chicken layered with fragrant rice and rich masala." },
  { name: "Ghee Rice", price: "₹80", img: dish2, desc: "Fragrant basmati rice cooked in pure ghee with subtle spices and garnished with fried onions." },
  { name: "Beef Fry", price: "₹140", img: i3, desc: "A dry-fried delicacy with roasted coconut, curry leaves, and black pepper." },
  { name: "Beef Roast", price: "₹150", img: i4, desc: "Slow-roasted beef in a dark, spicy masala — bold Kerala flavors." },
  { name: "Special Calicut Chicken Fry", price: "₹130", img: i5, desc: "Crispy, spicy, and juicy — traditional Calicut spices." },
  { name: "Chicken Stew", price: "₹100", img: dish7, desc: "Tender chicken slow-cooked in creamy coconut milk with mild spices." },
  { name: "Special Calicut Chicken Curry", price: "₹120", img: i6, desc: "Crispy, spicy, and juicy — traditional Calicut style." },
  { name: "Veg Curry", price: "₹60", img: i7, desc: "A flavorful mix of seasonal vegetables in rich coconut gravy." },
  { name: "Kappa", price: "₹50", img: i8, desc: "Soft-boiled tapioca seasoned with coconut and spices — perfect with curries." },
];

const MainCourse = () => (
  <Commonlayoutdish
    title="Main Course"
    subtitle="Delight in every bite — our chef's special creations made with love."
    dishes={mainCourseDishes}
  />
);

export default MainCourse;