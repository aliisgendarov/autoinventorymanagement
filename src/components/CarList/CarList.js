import React from "react";
import CarCard from "../CarCard/CarCard";
import "./CarList.css";

export default function CarList({ cars, editingId, onEdit }) {
  if (cars.length === 0) {
    return <p>List is empty. Add a car from form.</p>;
  }

  return (
    <div className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} isEditing={car.id === editingId} onEdit={onEdit} />
      ))}
    </div>
  );
}
