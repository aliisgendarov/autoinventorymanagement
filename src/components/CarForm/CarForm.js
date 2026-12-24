import React, { useState } from "react";
import "./CarForm.css";

const emptyForm = { model: "", vendor: "", price: "", imageUrl: "" };
const fields = ["model", "vendor", "price", "imageUrl"];

export default function CarForm({ editingCar, onAdd, onUpdate, onCancel }) {
  const [form, setForm] = useState(
    editingCar
      ? {
          model: editingCar.model,
          vendor: editingCar.vendor,
          price: String(editingCar.price),
          imageUrl: editingCar.imageUrl,
        }
      : emptyForm
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      model: form.model.trim(),
      vendor: form.vendor.trim(),
      price: Number(form.price),
      imageUrl: form.imageUrl.trim(),
    };

    if (!data.model || !data.vendor || !data.imageUrl || data.price <= 0) {
      alert("Bütün xanaları düzgün doldurun.");
      return;
    }

    if (editingCar) {
      onUpdate(data);
    } else {
      onAdd(data);
      setForm(emptyForm);
    }
  };

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <label key={field}>
          {field}
          <input
            name={field}
            type={field === "price" ? "number" : "text"}
            value={form[field]}
            onChange={handleChange}
          />
        </label>
      ))}

      <div className="form-buttons">
        <button type="submit" disabled={Boolean(editingCar)}>ADD</button>
        <button type="submit" disabled={!editingCar}>UPDATE</button>
        {editingCar && (
          <button type="button" onClick={onCancel}>Ləğv et</button>
        )}
      </div>
    </form>
  );
}
