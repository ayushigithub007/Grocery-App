# 🛒 Fresh Grocery Ordering App

A responsive grocery ordering web application built using React and Vite where users can browse grocery products, filter categories, add items to cart, manage quantities, and place orders.

---

## 📌 Project Overview

Fresh Grocery is a simple grocery delivery application that allows users to:

- Browse grocery products
- Filter products by category
- Add products to cart
- Increase/decrease item quantity
- Remove products from cart
- View live cart item count
- View billing summary
- Place order successfully

The application uses local static product data and does not require backend integration.

---

## 🚀 Tech Stack Used

### Frontend
- React.js
- Vite
- JavaScript
- React Router DOM
- React Icons
- CSS (Inline Styling)

---

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── Header/
│   │   └── Header.jsx
│   │
│   ├── Footer/
│    └── Footer.jsx
│   
│ 
│
├── pages/
│   ├── Home.jsx
│   └── OrderSummary.jsx
│
├── data/
│   └── products.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ✨ Features Implemented

### Product Listing
- Displays grocery items
- Product image display
- Product name
- Category
- Price
- Unit
- Stock status

---

### Category Filter

Users can filter products dynamically:

- All
- Vegetables
- Fruits
- Dairy
- Herbs

---

### Out of Stock Handling

Out-of-stock products:

- Appear faded
- Show "Out Of Stock"
- Disable Add To Cart button

---

### Cart Functionality

- Add items to cart
- Duplicate products increase quantity
- Quantity management (+ / -)
- Remove items
- Live cart item count in header

---

### Order Summary Page

Displays:

- Product image
- Product details
- Quantity controls
- Billing summary
- Subtotal
- Delivery charge ₹40
- Final total

---

### Place Order

- Shows confirmation alert
- Clears cart after order
- Redirects to Home page

---

### Footer

BigBasket-inspired footer with:

- Shop categories
- Help section
- Contact details
- Social media React icons

---

## 📦 Product Data

Local product data includes:

| Product | Category | Price | Unit | Stock |
|-----------|----------|--------|-------|--------|
| Tomatoes | Vegetables | ₹30 | 500g | In Stock |
| Spinach | Vegetables | ₹25 | 250g | In Stock |
| Bananas | Fruits | ₹45 | Dozen | In Stock |
| Apples | Fruits | ₹120 | 1 kg | In Stock |
| Whole Milk | Dairy | ₹60 | 500 ml | In Stock |
| Paneer | Dairy | ₹90 | 200g | Out of Stock |
| Brown Eggs | Dairy | ₹80 | 6 pcs | In Stock |
| Coriander | Herbs | ₹15 | Bunch | In Stock |

---

## ⚙️ Setup Instructions

### Clone repository

```bash
git clone your-github-repository-link
```

### Move into project folder

```bash
cd grocery-app
```

### Install dependencies

```bash
npm install
```

### Install React Icons

```bash
npm install react-icons
```

### Run development server

```bash
npm run dev
```

Open:

```bash
http://localhost:5173
```

---

## 📷 Screenshots

Add screenshots of:

- Home Page
- Product Listing
- Cart
- Order Summary
- Footer

---

## 🔗 GitHub Repository

Add your repository link here:

```bash
https://github.com/ayushigithub007/grocery-app
```

---

## 👩‍💻 Developed By

Ayushi Sharma

Assignment Project — Grocery Ordering Web App