import { useNavigate } from "react-router-dom";

export default function Header({ totalItems, cart }) {
  const navigate = useNavigate();

  const openCart = () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    navigate("/order-summary", {
      state: { cart },
    });
  };

  return (
    <header
      style={{
        background:
          "linear-gradient(to right,#2e7d32,#4caf50)",
        color: "white",
        padding: "14px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* LEFT SIDE */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <img
          src="https://c8.alamy.com/comp/2A78HE1/fruits-and-vegetables-in-a-basket-2A78HE1.jpg"
          alt="grocery"
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "3px solid white",
          }}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "28px",
            }}
          >
            Fresh Grocery
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: "13px",
            }}
          >
            Fresh groceries delivered fast
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}

      <button
        onClick={openCart}
        style={{
          background: "white",
          color: "#2e7d32",
          padding: "10px 18px",
          borderRadius: "30px",
          border: "none",
          fontWeight: "bold",
          fontSize: "18px",
          cursor: "pointer",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        🛒 Cart ({totalItems})
      </button>
    </header>
  );
}