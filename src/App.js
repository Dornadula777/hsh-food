import Dashboard from "./Dashboard";
import FoodCard from "./FoodCard";
import OrderForm from "./OrderForm";

function App() {
  return (
    <div>
      <Dashboard
        customer="Hishitha"
        orders={[
          { name: "Veg Biryani", price: 120, status: "Preparing" },
          { name: "Paneer Butter Masala", price: 160, status: "Delivered" }
        ]}
      />
      <FoodCard name="Veg Biryani" price={120} spicy={true} />
      <OrderForm />
    </div>
  );
}

export default App;
