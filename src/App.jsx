// src/App.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import DatePicker from "./pages/DatePicker";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState({});
  const [cartItems, setCartItems] = useState([]);

  const onNav = (p, data = {}) => {
    setPage(p);
    setPageData(data);
    window.scrollTo(0, 0);
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #3a3d6b 0%, #2d3047 50%, #252840 100%)", fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif" }}>
      <Navbar onNav={onNav} cartCount={cartCount} />

      {page === "home" && <Home onNav={onNav} />}

      {page === "products" && (
        <Products
          onNav={onNav}
          filterTypeInit={pageData.filterType || ""}
        />
      )}

      {page === "detail" && (
        <ProductDetail
          camera={pageData.camera}
          onNav={onNav}
          setCartItems={setCartItems}
        />
      )}

      {page === "datepicker" && (
        <DatePicker
          camera={pageData.camera}
          onNav={onNav}
          setCartItems={setCartItems}
        />
      )}

      {page === "cart" && (
        <Cart
          cartItems={cartItems}
          setCartItems={setCartItems}
          onNav={onNav}
        />
      )}

      {page === "checkout" && (
        <Checkout
          cartItems={cartItems}
          onNav={onNav}
        />
      )}
    </div>
  );
}