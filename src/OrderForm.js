import React, { useState } from "react";

export default function OrderForm() {
  const [form, setForm] = useState({ name: "", address: "", dish: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    let errs = {};
    if (!form.name) errs.name = "Name required";
    if (!form.address) errs.address = "Address required";
    if (!form.dish) errs.dish = "Please select a dish";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setErrors({});
    } else {
      setErrors(errs);
    }
  };

  return (
    <div>
      <h2>🍱 HSH Food Order Form</h2>
      {submitted ? (
        <p>Order Placed Successfully ✅</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.name}</p>

          <input
            name="address"
            placeholder="Delivery Address"
            onChange={handleChange}
          />
          <p style={{ color: "red" }}>{errors.address}</p>

          <select name="dish" onChange={handleChange}>
            <option value="">--Select Dish--</option>
            <option value="Biryani">Veg Biryani</option>
            <option value="Paneer">Paneer Butter Masala</option>
          </select>
          <p style={{ color: "red" }}>{errors.dish}</p>

          <button type="submit">Place Order</button>
        </form>
      )}
    </div>
  );
}
