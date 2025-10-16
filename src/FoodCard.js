import React from "react";
import styles from "./FoodCard.module.css";

export default function FoodCard({ name, price, spicy }) {
  return (
    <div className={styles.card}>
      <h3>{name}</h3>
      <p className={styles.price}>₹{price}</p>
      <p style={{ color: spicy ? "red" : "green" }}>
        {spicy ? "🌶️ Spicy" : "🥗 Mild"}
      </p>
      <button className={styles.buyButton}>Add to Cart</button>
    </div>
  );
}
