import { useState } from "react";

function Card({ id, name, image, price, info, removeTour }) {
  const [readmore, setReadmore] = useState(false);

  const description = readmore
    ? info
    : `${info.substring(0, 200)}...`;

  return (
    <div className="tour-card">
      

      <img src={image} alt={name} />

      <h4 className="tour-price">₹ {price}</h4>
      <h3 className="tour-name">{name}</h3>

      <p className="tour-info">
        {description}
        <span
          className="readmore"
          onClick={() => setReadmore(!readmore)}
        >
          {readmore ? " show less" : " read more"}
        </span>
      </p>

      <button
        className="tour-button"
        onClick={() => removeTour(id)}
      >
        Not Interested
      </button>
    </div>
  );
}

export default Card;
