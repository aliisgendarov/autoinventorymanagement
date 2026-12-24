import React from "react";
import "./SortControls.css";

const options = [
  { value: "price", label: "Higher To Lower" },
  { value: "name", label: "A-Z" },
];

export default function SortControls({ sortBy, onSort }) {
  return (
    <div className="sort-controls">
      {options.map((option) => (
        <button key={option.value} type="button" className={sortBy === option.value ? "active" : ""}
          onClick={() => onSort(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
