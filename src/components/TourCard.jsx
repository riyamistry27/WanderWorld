import React from 'react';
import '../style/TourCard.css';

const TourCard = ({ image, title, type, location, features, price }) => {
  return (
    <div className="tour-card">
      <img src={image} alt={title} />
      <div className="tour-info">
        <h3 className="tour-title">{title}</h3>
        <p><strong>Type:</strong> {type}</p>
        <p><strong>Location:</strong> {location}</p>
        <p><strong>Features:</strong> {features}</p>
        <p><strong>USD {price}</strong></p>
        <button className="details-button">Details</button>
      </div>
    </div>
  );
};

export default TourCard;
