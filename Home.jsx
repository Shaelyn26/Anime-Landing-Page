import React from "react";
import Navbar from "./Navbar";
import Headline from "./Headline";
import Card from "./Card";
import Footer from "./Footer";

// store all data for the CARDS in an ARRAY so REACT can LOOP through it.
// (better than html repetitive writing)

const cardData = [
  {
    title: "Naruto",
    img: "https://i.pinimg.com/736x/3c/17/13/3c171372e2ef27248f5f99e66231e1d9.jpg",
    description: "Naruto Uzumaki, a young ninja with dreams of becoming the strongest leader (Hokage) of his village, despite being shunned for hosting a dangerous fox spirit. Along the way, he forms bonds, faces deadly enemies, and discovers the true meaning of friendship and perseverance.",
    button: "Read More",
  },
  {
    title: "Demon Slayer",
    img: "https://upload.wikimedia.org/wikipedia/en/e/ea/Tanjirou_manga.png",
    description: "Tanjiro Kamado becomes a demon slayer after his family is slaughtered and his sister turned into a demon. He travels across dangerous lands to defeat demons, cure his sister, and protect humanity from evil.",
    button: "Read More",
  },
  {
    title: "One Piece",
    img: "https://static.tvtropes.org/pmwiki/pub/images/op_luffy_5.png",
    description: "Monkey D. Luffy sails the seas with his quirky crew to find the legendary treasure One Piece and become the Pirate King. Along the journey, they face formidable foes, explore mysterious islands, and grow stronger through friendship and adventure.",
    button: "Read More",
  },
  {
    title: "Dan Da Dan",
    img: "https://m.media-amazon.com/images/M/MV5BM2U4MmI2ZTQtZTIzZC00ZTI5LTlkNGUtYzU1Mzk1Mzc4NzlkXkEyXkFqcGc@._V1_.jpg",
    description:"Ken (Okarun) Takakura gains supernatural powers and becomes involved in a battle against mysterious forces. Balancing school life and fighting, he uncovers secrets about his own abilities and the hidden world around him.",
    button: "Read More",
  },
];

// creating the first component
const Home = () => {
  return (

    /*    ALWAYS start with ONE PARENT ELEMENT, cannot return a {} by it self, needs a wrapper element*/
    <div className="card-grid mt-4 bg-success-subtle">
      <Navbar />
      <Headline />
      
      <div className="row">
        {/* DATA comes from the objects array holding the .. data... */}
        {cardData.map((data, index) => (
            <div className="col-12 col-sm-6 col-md-4 mb-4" key={index}>
              <Card Naruto={data} />
            </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Home;

// MAP is a JS function 
// inside the map() MUST PASS a call back function a.k.a arrow function 
// need JSX CODE  , must define key inside the div
// REACT needs the KEY to be on the ELEMENT that was created for EACH ITEM


// EXAMPLE COMPONENT RETURN --
// return (
//   <div>
//     {JS HERE}
//   </div>
// )