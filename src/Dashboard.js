import React from "react";

function Status({ stage }) {
  return (
    <div>
      <p>Order Status: {stage}</p>
      <div style={{ width: "100%", background: "#eee" }}>
        <div
          style={{
            width:
              stage === "Delivered"
                ? "100%"
                : stage === "Preparing"
                ? "40%"
                : "70%",
            background: "green",
            height: "8px",
          }}
        ></div>
      </div>
    </div>
  );
}

function OrderItem({ name, price, status }) {
  return (
    <div className="orderItem">
      <h3>{name}</h3>
      <p>₹{price}</p>
      <Status stage={status} />
    </div>
  );
}

export default function Dashboard({ customer, orders }) {
  return (
    <div>
      <h2>Welcome, {customer} 👋</h2>
      {orders.map((o, i) => (
        <OrderItem key={i} name={o.name} price={o.price} status={o.status} />
      ))}
    </div>
  );
}
