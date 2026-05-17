import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhone,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

export default function Footer() {
  const linkStyle = {
    color: "#d1d5db",
    textDecoration: "none",
    display: "block",
    marginBottom: "10px",
    cursor: "pointer",
    transition: "0.3s",
  };

  const socialStyle = {
    color: "white",
    fontSize: "24px",
    transition: "0.3s",
  };

  return (
    <footer
      style={{
        background: "#1f2937",
        color: "white",
        padding: "50px 60px 20px",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "30px",
          marginBottom: "30px",
        }}
      >
        {/* Brand */}

        <div>
          <h2
            style={{
              color: "#4CAF50",
              marginBottom: "15px",
            }}
          >
            Fresh Grocery
          </h2>

          <p
            style={{
              lineHeight: "1.8",
              color: "#d1d5db",
            }}
          >
            Fresh groceries delivered to
            your doorstep with quality,
            speed and convenience.
          </p>
        </div>

        {/* Categories */}

        <div>
          <h3>Shop Categories</h3>

          <a href="#" style={linkStyle}>
            🥬 Vegetables
          </a>

          <a href="#" style={linkStyle}>
            🍎 Fruits
          </a>

          <a href="#" style={linkStyle}>
            🥛 Dairy
          </a>

          <a href="#" style={linkStyle}>
            🌿 Herbs
          </a>
        </div>

        {/* Help */}

        <div>
          <h3>Customer Help</h3>

          <a href="#" style={linkStyle}>
            About Us
          </a>

          <a href="#" style={linkStyle}>
            Contact Us
          </a>

          <a href="#" style={linkStyle}>
            FAQs
          </a>

          <a href="#" style={linkStyle}>
            Terms & Conditions
          </a>

          <a href="#" style={linkStyle}>
            Privacy Policy
          </a>
        </div>

        {/* Contact */}

        <div>
          <h3>Connect With Us</h3>

          <a
            href="tel:+919876543210"
            style={linkStyle}
          >
            <FaPhone
              style={{
                marginRight: "8px",
              }}
            />
            +91 9876543210
          </a>

          <a
            href="mailto:support@freshgrocery.com"
            style={linkStyle}
          >
            <MdEmail
              style={{
                marginRight: "8px",
              }}
            />
            support@freshgrocery.com
          </a>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            <a
              href="#"
              style={socialStyle}
            >
              <FaFacebook />
            </a>

            <a
              href="#"
              style={socialStyle}
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              style={socialStyle}
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              style={socialStyle}
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <hr
        style={{
          border: "0.5px solid #444",
        }}
      />

      <div
        style={{
          textAlign: "center",
          marginTop: "20px",
          color: "#aaa",
        }}
      >
        © 2026 Fresh Grocery. All Rights
        Reserved.
      </div>
    </footer>
  );
}