import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/Footer/Footer";

export default function OrderSummary() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [cart, setCart] = useState(
    state?.cart || []
  );

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      )
      .filter(
        (item) =>
          item.quantity > 0
      );

    setCart(updated);
  };

  const removeItem = (id) => {
    setCart(
      cart.filter(
        (item) =>
          item.id !== id
      )
    );
  };

  const subtotal = cart.reduce(
    (total, item) =>
      total +
      item.price *
        item.quantity,
    0
  );

  const delivery =
    cart.length > 0 ? 40 : 0;

  const finalTotal =
    subtotal + delivery;

  const placeOrder = () => {
    alert(
      "Order placed successfully!"
    );

    setCart([]);

    navigate("/");
  };

  return (
    <>
    <div
      style={{
        maxWidth: "1200px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1
        style={{
          color: "#2e7d32",
          marginBottom: "25px",
        }}
      >
        🧾 Order Summary
      </h1>

      {cart.length === 0 ? (
        <h2>
          Your cart is empty
        </h2>
      ) : (
        <div
          style={{
            display: "flex",
            gap: "25px",
          }}
        >
          {/* PRODUCTS */}

          <div style={{ flex: 2 }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems:
                    "center",
                  background:
                    "white",
                  padding: "15px",
                  marginBottom:
                    "15px",
                  borderRadius:
                    "12px",
                  boxShadow:
                    "0 2px 10px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={
                    item.image
                  }
                  alt={
                    item.name
                  }
                  style={{
                    width:
                      "120px",
                    height:
                      "120px",
                    objectFit:
                      "cover",
                    borderRadius:
                      "10px",
                  }}
                />

                <div
                  style={{
                    flex: 1,
                  }}
                >
                  <h2>
                    {item.name}
                  </h2>

                  <p>
                    Price:
                    ₹
                    {
                      item.price
                    }
                  </p>

                  <p>
                    Total:
                    ₹
                    {item.price *
                      item.quantity}
                  </p>

                  <div
                    style={{
                      display:
                        "flex",
                      alignItems:
                        "center",
                      gap: "10px",
                      marginTop:
                        "10px",
                    }}
                  >
                    <button
                      onClick={() =>
                        decreaseQty(
                          item.id
                        )
                      }
                    >
                      −
                    </button>

                    <span>
                      {
                        item.quantity
                      }
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(
                          item.id
                        )
                      }
                    >
                      +
                    </button>

                    <button
                      onClick={() =>
                        removeItem(
                          item.id
                        )
                      }
                      style={{
                        marginLeft:
                          "20px",
                        background:
                          "red",
                        color:
                          "white",
                        border:
                          "none",
                        padding:
                          "8px",
                        borderRadius:
                          "5px",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* BILL */}

          <div
            style={{
              flex: 1,
              background:
                "white",
              padding:
                "25px",
              borderRadius:
                "12px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
              height:
                "fit-content",
            }}
          >
            <h2>
              Billing Details
            </h2>

            <hr />

            <div
              style={{
                display:
                  "flex",
                justifyContent:
                  "space-between",
              }}
            >
              <span>
                Subtotal
              </span>

              <span>
                ₹
                {subtotal}
              </span>
            </div>

            <div
              style={{
                display:
                  "flex",
                justifyContent:
                  "space-between",
                marginTop:
                  "10px",
              }}
            >
              <span>
                Delivery
              </span>

              <span>
                ₹40
              </span>
            </div>

            <hr />

            <div
              style={{
                display:
                  "flex",
                justifyContent:
                  "space-between",
                fontWeight:
                  "bold",
                fontSize:
                  "22px",
              }}
            >
              <span>
                Total
              </span>

              <span>
                ₹
                {finalTotal}
              </span>
            </div>

            <button
              onClick={
                placeOrder
              }
              style={{
                width:
                  "100%",
                marginTop:
                  "20px",
                padding:
                  "14px",
                background:
                  "#2e7d32",
                color:
                  "white",
                border:
                  "none",
                borderRadius:
                  "10px",
                fontSize:
                  "18px",
              }}
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
    <Footer/>
    </>
  );
}