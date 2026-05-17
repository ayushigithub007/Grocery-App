import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import OrderSummary from "./pages/OrderSummary";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/order-summary" element={<OrderSummary />} />
    </Routes>
  );
}

export default App;