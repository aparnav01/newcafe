import React from "react";
import Commonlayoutdish from "../../Components/Dishes/Commonlayoutdish"
import h1 from "../../assets/h1.jpeg"
import h2 from "../../assets/h2.jpeg"
import h3 from "../../assets/h3.jpeg"


const mainCourseDishes = [
  { name: "Tea", price: "₹10", img: h1, desc: "Freshly brewed and aromatic, a perfect blend of warmth and flavor to refresh your day." },
  { name: "Coffee", price: "₹20", img: h2, desc: "Rich, bold, and energizing — made from premium roasted beans for a perfect start or pick-me-up." },
  { name: "Boost/Horlicks", price: "₹22", img: h3, desc: "Deliciously malty and nourishing energy drinks, loved for their comforting taste and healthy goodness." },
];

const MainCourse = () => (
  <Commonlayoutdish
    title="Hot Beverages"
    subtitle="Delight in every bite — our chef's special creations made with love."
    dishes={mainCourseDishes}
  />
);

export default MainCourse;