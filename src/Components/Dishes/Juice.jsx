import React from "react";
import Commonlayoutdish from "../../Components/Dishes/Commonlayoutdish"
import j11 from "../../assets/j11.png"
import j2 from "../../assets/j2.jpeg"
import j3 from "../../assets/j33.jpeg"
import jj4 from "../../assets/jj4.png"
import j5 from "../../assets/j5.jpeg"


const mainCourseDishes = [
  { name: "Fresh Lime", price: "₹20", img: j11, desc: "A rich Calicut special, layered with fragrant rice, tender chicken, and aromatic spices." },
  { name: "Mint lime", price: "₹25", img: j2, desc: "Spiced fried chicken layered with fragrant rice and rich masala." },
  { name: "Nannari sarbath", price: "₹30", img: j3, desc: "Fragrant basmati rice cooked in pure ghee with subtle spices and garnished with fried onions." },
  { name: "Watermelon juice", price: "₹50", img: jj4, desc: "A dry-fried delicacy with roasted coconut, curry leaves, and black pepper." },
  { name: "Pineapple juice", price: "₹50", img: j5, desc: "Slow-roasted beef in a dark, spicy masala — bold Kerala flavors." },
];

const MainCourse = () => (
  <Commonlayoutdish
    title="Fresh Juices"
    subtitle="Delight in every bite — our chef's special creations made with love."
    dishes={mainCourseDishes}
  />
);

export default MainCourse;