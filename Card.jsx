import React from "react";

const Card = ({Naruto}) => {

  return (

    <div>

      <div className="anime-card" >

        <img src={Naruto.img} className="card-img-top" alt="..." />

        <div className="align-items-center m-2">

          <h5 className="card-title">{Naruto.title}</h5>

          <p className="card-text">
            {Naruto.description}
          </p>

          <a href="#" className="btn btn-success">
          {Naruto.button}
          </a>

        </div>

      </div>

    </div>
  );
};

export default Card;

// REACT expects a JS OBJECT 
// to use JAVASCRIPT inside JSX must wrap OUTER set in { }
// the INNER { } is the JAVASCRIPT OBJECT
// REACT treats styles like JS DATA and not Text.