import React from "react";
import "./CarCard.css";

export default function CarCard({ car, isEditing, onEdit }) {
  return (
    <article className={isEditing ? "car-card editing" : "car-card"}>
      <img className="car-image" src={car.imageUrl} alt={`${car.vendor} ${car.model}`} />

      <div className="car-info">
        <h3>{car.model}</h3>
        <p>{car.vendor}</p>
        <p className="car-price">${car.price.toLocaleString()}</p>
      </div>

      <button type="button" className="edit-btn" onClick={() => onEdit(car.id)}>
        Edit
      </button>
    </article>
  );
}
