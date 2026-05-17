import { useState } from "react";
import productsData from "../data/products";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

export default function Home() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = [
    "All",
    "Vegetables",
    "Fruits",
    "Dairy",
    "Herbs",
  ];

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter(
          (item) => item.category === category
        );

  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const totalItems = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <>
      <Header
        totalItems={totalItems}
        cart={cart}
      />

      <div
        style={{
          padding: "30px",
          background: "#f4f7f3",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            marginBottom: "20px",
            color: "#2e7d32",
          }}
        >
          Grocery Products
        </h1>

        {/* CATEGORY FILTER */}

        <div
          style={{
            marginBottom: "25px",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setCategory(cat)
              }
              style={{
                marginRight: "10px",
                padding: "10px 15px",
                border: "none",
                borderRadius: "20px",
                cursor: "pointer",
                background:
                  category === cat
                    ? "#2e7d32"
                    : "#ddd",
                color:
                  category === cat
                    ? "white"
                    : "black",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(260px,1fr))",
            gap: "25px",
          }}
        >
          {filteredProducts.map(
            (product) => (
              <div
                key={product.id}
                style={{
                  background: "#fff",
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.1)",
                  opacity:
                    product.inStock
                      ? 1
                      : 0.5,
                  transition:
                    "0.3s",
                }}
              >
                <img
                  src={
                    product.image
                  }
                  alt={
                    product.name
                  }
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit:
                      "cover",
                  }}
                />

                <div
                  style={{
                    padding: "15px",
                  }}
                >
                  <h3>
                    {
                      product.name
                    }
                  </h3>

                  <p>
                    Category:
                    {" "}
                    {
                      product.category
                    }
                  </p>

                  <p>
                    Price:
                    ₹
                    {
                      product.price
                    }
                  </p>

                  <p>
                    Unit:
                    {" "}
                    {
                      product.unit
                    }
                  </p>

                  <p>
                    Status:
                    {" "}
                    {product.inStock
                      ? "✅ In Stock"
                      : "❌ Out Of Stock"}
                  </p>

                  <button
                    disabled={
                      !product.inStock
                    }
                    onClick={() =>
                      addToCart(
                        product
                      )
                    }
                    style={{
                      width:
                        "100%",
                      marginTop:
                        "10px",
                      padding:
                        "12px",
                      border:
                        "none",
                      borderRadius:
                        "8px",
                      background:
                        product.inStock
                          ? "#2e7d32"
                          : "gray",
                      color:
                        "white",
                      cursor:
                        product.inStock
                          ? "pointer"
                          : "not-allowed",
                    }}
                  >
                    {product.inStock
                      ? "Add To Cart"
                      : "Out Of Stock"}
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
      <Footer/>
    </>
  );
}