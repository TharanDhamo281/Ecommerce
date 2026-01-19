import { NavLink } from "react-router-dom";
import { Search, User } from "lucide-react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { useShop } from "../context/ShopContext";

const Navbar = ({ 
  search, 
  setSearch, 
  cartRef, 
  wishlistRef, 
  cartShake, 
  wishlistShake, 
  showSearch = true 
}) => {
  const { cart, wishlist } = useShop();
  const wishlistCount = wishlist.length;
  const cartCount = cart.length;
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-[#0F0F14]/95 backdrop-blur-xl border-b border-[#2A2A35] shadow-[0_10px_40px_rgba(0,0,0,0.5)] sticky top-0 z-50" 
         style={{ borderTop: "5px solid #2a2a35" }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative overflow-hidden">
        
        {/* ✨ LOGO */}
        <div className="navbar-logo group">
          <NavLink to="/" className="text-4xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-[#D19DDC] bg-clip-text text-transparent drop-shadow-2xl animate-logo-float hover:scale-110 transition-all duration-500">
            🛍️ Carts<span className="text-4xl font-black bg-gradient-to-r from-[#D19DDC] via-pink-400 to-purple-400 bg-clip-text text-transparent">Point</span>
          </NavLink>
        </div>

        {/* ✨ SEARCH */}
        {showSearch && (
          <div className="relative w-full max-w-md mx-6 group">
            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-[#15151D]/80 backdrop-blur-xl text-white border-2 border-[#2A2A35]/50 hover:border-[#D19DDC]/50 focus:border-[#D19DDC] focus:outline-none focus:ring-4 focus:ring-[#D19DDC]/20 transition-all duration-500 text-lg font-medium group-hover:shadow-[0_0_30px_rgba(209,157,220,0.3)]"
            />
            <Search size={22} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D19DDC] group-hover:animate-pulse transition-all" />
          </div>
        )}

        {/* ✨ NAV LINKS + ICONS */}
        <div className="flex items-center gap-8 text-white relative">
          <NavLink to="/" className="navbar-link group relative px-4 py-2 rounded-xl hover:bg-[#1A1A22]/50 transition-all duration-300 font-semibold">
            🏠 Home
          </NavLink>
          
          <NavLink to="/products" className="navbar-link group relative px-4 py-2 rounded-xl hover:bg-[#1A1A22]/50 transition-all duration-300 font-semibold">
            🛍️ Products
          </NavLink>

          {/* ❤️ WISHLIST */}
          <div className={`navbar-icon relative ${wishlistShake ? 'animate-shake-heart animate-glow' : 'animate-pulse-slow'}`} ref={wishlistRef}>
            <NavLink to="/wishlist" className="block p-3 rounded-xl hover:bg-pink-500/20 transition-all duration-300 group">
              <FaHeart size={24} className="text-gray-300 group-hover:text-pink-400 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-400 to-rose-400 text-black text-xs w-6 h-6 flex items-center justify-center rounded-xl font-bold shadow-lg animate-bounce">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </NavLink>
          </div>

          {/* 🛒 CART */}
          <div className={`navbar-icon relative ${cartShake ? 'animate-shake-cart animate-glow' : 'animate-pulse-slow'}`} ref={cartRef}>
            <NavLink to="/cart" className="block p-3 rounded-xl hover:bg-emerald-500/20 transition-all duration-300 group">
              <FaShoppingCart size={24} className="text-gray-300 group-hover:text-emerald-400 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-emerald-400 to-green-500 text-black text-xs w-6 h-6 flex items-center justify-center rounded-xl font-bold shadow-lg animate-bounce">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </NavLink>
          </div>

          {/* 👤 PROFILE */}
          <div className="navbar-icon relative group" ref={menuRef}>
            <button className="p-3 rounded-xl hover:bg-[#1A1A22]/50 transition-all duration-300" onClick={() => setOpen(!open)}>
              <User size={26} className="text-gray-300 group-hover:text-[#D19DDC] transition-colors" />
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-64 bg-[#0F0F14]/95 backdrop-blur-xl border border-[#2A2A35] rounded-2xl shadow-2xl z-50 animate-slide-down">
                <div style={{opacity:"1"}} className="p-4 border-b border-[#2A2A35]">
                  <p className="text-lg font-bold bg-gradient-to-r from-[#D19DDC] to-pink-400 bg-clip-text text-transparent">
                    👤 Your Account
                  </p>
                </div><br></br>
                <NavLink to="/orders" className="block px-6 py-3 hover:bg-[#1A1A22] transition-colors rounded-xl mx-2" onClick={() => setOpen(false)}>📦 Track Orders</NavLink>
                <NavLink to="/wishlist" className="block px-6 py-3 hover:bg-[#1A1A22] transition-colors rounded-xl mx-2" onClick={() => setOpen(false)}>❤️ Wishlist</NavLink>
                <NavLink to="/order-history" className="block px-6 py-3 hover:bg-[#1A1A22] transition-colors rounded-xl mx-2" onClick={() => setOpen(false)}>📋 Order History</NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes logo-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(1deg); }
        }
        @keyframes shake-heart {
          0%,100%{transform:translateX(0)rotate(0deg);}
          10%,30%,50%,70%,90%{transform:translateX(-6px)rotate(-6deg);}
          20%,40%,60%,80%{transform:translateX(6px)rotate(6deg);}
        }
        @keyframes shake-cart {
          0%,100%{transform:translateX(0)rotate(0deg);}
          10%,30%,50%,70%,90%{transform:translateX(-10px)rotate(-10deg);}
          20%,40%,60%,80%{transform:translateX(10px)rotate(10deg);}
        }
        @keyframes glow {
          0%,100%{box-shadow:0 0 10px rgba(209,157,220,0.3);}
          50%{box-shadow:0 0 30px rgba(209,157,220,0.8),0 0 50px rgba(209,157,220,0.4);}
        }
        @keyframes pulse-slow {
          0%,100%{transform:scale(1);}
          50%{transform:scale(1.05);}
        }
        @keyframes slide-down {
          from { opacity:0; transform:translateY(-10px); }
          to { opacity:1; transform:translateY(0); }
        }
        .animate-logo-float { animation: logo-float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 1s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
        .navbar-icon:hover { transform:scale(1.1) !important; }
        .navbar-link:hover { color: #D19DDC !important; }
      `}</style>
    </nav>
  );
};

export default Navbar;
