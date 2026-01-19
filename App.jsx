import { Routes, Route } from "react-router-dom";  // ❌ NO BrowserRouter here!
import { ShopProvider } from "./context/ShopContext";
import Register from "./components/Register";
import Login from "./components/Login";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ProductDetail from "./pages/ProductDetail";  // ✅ Add this import
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./App.css";

function App() {
  return (
    <ShopProvider>
      {/* ✅ BrowserRouter is in main.jsx - NO Router here! */}
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />  {/* ✅ Product Detail */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </ShopProvider>
  );
}

export default App;
