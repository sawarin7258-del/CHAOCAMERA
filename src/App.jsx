import { useState } from "react";
import { font } from "./styles";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home          from "./pages/Home";
import Products      from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import DatePicker    from "./pages/DatePicker";
import Cart          from "./pages/Cart";
import Checkout      from "./pages/Checkout";
import Tracking      from "./pages/Tracking";
import Account       from "./pages/Account";
import Login         from "./pages/Login";
import Register      from "./pages/Register";
import Guide         from "./pages/Guide";

export default function App() {
  const [page,      setPage]      = useState("home");
  const [pageData,  setPageData]  = useState({});
  const [cartItems, setCartItems] = useState([]);

  const onNav = (newPage, data = {}) => {
    setPage(newPage);
    setPageData(data);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (page) {
      case "home":      return <Home onNav={onNav} />;
      case "products":  return <Products onNav={onNav} filterTypeInit={pageData.filterType} />;
      case "detail":    return <ProductDetail camera={pageData.camera} onNav={onNav} setCartItems={setCartItems} />;
      case "datepicker":return <DatePicker camera={pageData.camera} onNav={onNav} setCartItems={setCartItems} />;
      case "cart":      return <Cart cartItems={cartItems} setCartItems={setCartItems} onNav={onNav} />;
      case "checkout":  return <Checkout cartItems={cartItems} onNav={onNav} />;
      case "tracking":  return <Tracking onNav={onNav} />;
      case "account":   return <Account onNav={onNav} />;
      case "login":     return <Login onNav={onNav} />;
      case "register":  return <Register onNav={onNav} />;
      case "guide":     return <Guide onNav={onNav} />;
      default:          return <Home onNav={onNav} />;
    }
  };

  return (
    <div style={{ fontFamily: font, background: "#1e2032", minHeight: "100vh" }}>
      <Navbar onNav={onNav} cartCount={cartItems.length} page={page} />
      {renderPage()}
    </div>
  );
}