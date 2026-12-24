import React, { useState } from "react";
import { useImmer } from "use-immer";
import CarList from "./components/CarList/CarList";
import CarForm from "./components/CarForm/CarForm";
import SortControls from "./components/SortControls/SortControls";
import "./App.css";

const initialCars = [
  { id: 1, model: "M5", vendor: "BMW", price: 105000, imageUrl: "https://tse2.mm.bing.net/th/id/OIP.WkP3jDyDp28d8JHuYTcUIwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 2, model: "Camry", vendor: "Toyota", price: 32000, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST2BaTANa3KPLUqujffiFRUVa_G2VEHlvImD1wL-7-Zw&s=10" },
];

export default function App() {
  const [cars, setCars] = useImmer(initialCars);
  const [editingId, setEditingId] = useState(null);
  const [sortBy, setSortBy] = useState("");

  const editingCar = cars.find((car) => car.id === editingId);

  const sortedCars = [...cars];

  if (sortBy === "price") {
    sortedCars.sort((a, b) => b.price - a.price);
  }
  else if (sortBy === "name") {
    sortedCars.sort((a, b) => `${a.vendor} ${a.model}`.localeCompare(`${b.vendor} ${b.model}`));
  }

  const addCar = (data) => {
    setCars((draft) => { draft.push({ id: Date.now(), ...data }) });
  };

  const updateCar = (data) => {
    setCars((draft) => {
      const car = draft.find((item) => item.id === editingId);

      if (car) {
          Object.assign(car, data);
      }
    });

    setEditingId(null);
  };

  return (
    <div className="app">
      <section className="app-left">
        <SortControls sortBy={sortBy} onSort={setSortBy} />
        <CarList cars={sortedCars} editingId={editingId} onEdit={setEditingId} />
      </section>

      <section className="app-right">
        <CarForm key={editingId ?? "new"} editingCar={editingCar} onAdd={addCar} onUpdate={updateCar}
          onCancel={() => setEditingId(null)} />
      </section>
    </div>
  );
}
