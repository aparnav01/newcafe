import React from "react";
import Commonlayoutdish from "../../Components/Dishes/Commonlayoutdish"
import b1 from "../../assets/b1.jpeg"
import b2 from "../../assets/b2.jpeg"
import b3 from "../../assets/b3.jpeg"
import b4 from "../../assets/b4.png"

const mainCourseDishes = [
  { name: "Appam", price: "₹10", img: b1, desc: "Soft, fluffy South Indian pancakes made from fermented rice batter and coconut milk, perfectly paired with spicy beef fry or tender chicken fry." },
  { name: "Idiyappam", price: "₹10", img: b2, desc: "Delicate, steamed rice noodles with a light and airy texture, traditionally enjoyed with flavorful curries, coconut milk, or spiced meat dishes like chicken or beef fry." },
  { name: "Bread", price: "₹20", img: b3, desc: "Soft, fresh, and lightly toasted, perfect as a side or to enjoy with your favorite curry or spread." },
  { name: "Porotta", price: "₹15", img: b4, desc: "Flaky, layered Indian flatbread, golden and soft on the inside, perfect to pair with spicy curries, beef fry, or chicken dishes." },
];

const MainCourse = () => (
  <Commonlayoutdish
    title="Bread"
    subtitle="Delight in every bite — our chef's special creations made with love."
    dishes={mainCourseDishes}
  />
);

export default MainCourse;