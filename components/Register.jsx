import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Register.css"

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [isLoading, setIsLoading] = useState(false); // ✅ NEW

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true); // ✅ START 5s ANIMATION

    // 5 SECOND PRODUCTS → CART → LOGIN
    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify(form));
      setIsLoading(false);
      navigate("/login");
    }, 5000); // ✅ 5 SECONDS
  };

  // ✅ 5s PRODUCTS → CART ANIMATION
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
        {/* 🌈 MULTI-LAYER GRADIENT BACKGROUND */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-violet-500/25 to-pink-500/20 animate-gradient-1"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 via-orange-500/25 to-maroon-500/20 animate-gradient-2"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400/15 via-violet-400/20 to-red-400/15 animate-gradient-3"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-maroon-500/15 via-orange-400/20 to-rose-400/15 animate-shimmer-main"></div>
          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-red-400/30 via-pink-400/30 to-rose-400/30 rounded-full blur-3xl animate-float-1"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-orange-400/25 via-maroon-400/25 to-violet-400/25 rounded-full blur-3xl animate-float-2"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-violet-400/25 to-orange-400/25 rounded-full blur-3xl animate-float-3"></div>
        </div>

        {/* 🛒 PRODUCTS → CART ANIMATION */}
        <div className="relative z-10 text-center p-8 max-w-4xl mx-auto space-y-12">
          {/* PRODUCTS FLYING IN */}
          <div className="flex justify-center gap-4 mb-12">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl shadow-xl animate-product-1 flex items-center justify-center">
              <span className="text-white font-bold text-sm">📱</span>
            </div>
            <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl shadow-xl animate-product-2 flex items-center justify-center">
              <span className="text-white font-bold text-sm">💻</span>
            </div>
            <div className="w-22 h-22 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl shadow-xl animate-product-3 flex items-center justify-center">
              <span className="text-white font-bold text-sm">💍</span>
            </div>
          </div>

          {/* TARGET CART */}
          <div className="relative mx-auto w-40 h-40 bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl shadow-2xl border-4 border-[#d19ddc]/70 animate-cart-shake">
            {/* Cart Products Inside */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl shadow-lg animate-product-land"></div>
            {/* Cart Handle */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-24 h-8 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full shadow-lg"></div>
            {/* Coins */}
            <div className="absolute bottom-4 left-4 w-4 h-4 bg-gradient-to-r from-gold-400 to-yellow-400 rounded-full animate-coin-bounce"></div>
            <div className="absolute bottom-6 right-6 w-3 h-3 bg-gradient-to-r from-[#d19ddc] to-pink-400 rounded-full animate-coin-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>

          {/* PROGRESS + TIMER */}
          <div className="space-y-4">
            <div className="w-80 h-4 bg-white/20 rounded-full mx-auto overflow-hidden shadow-xl">
              <div className="h-full bg-gradient-to-r from-red-500 via-pink-500 to-violet-500 rounded-full shadow-lg animate-progress-5s"></div>
            </div>
            <p className="text-2xl font-black text-white drop-shadow-2xl bg-gradient-to-r from-[#d19ddc] to-pink-400 bg-clip-text text-transparent">
              Products Added to Cart! <span className="animate-pulse">5s</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ✅ YOUR EXACT CODE + ANIMATIONS
  return (
    <div className="nav">
      <div className="min-h-screen flex items-center justify-center bg-gray-100 
                      shadow[0_8px_24px_rgba(75,65,77,0.35)]
                      backdrop-blur-md animate-page-enter"
           style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 40%, #d19ddc 80%, #16213e 100%)'}}>
        
        {/* 🌈 ANIMATED BACKGROUND LAYERS */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/25 via-violet-500/30 to-pink-500/25 animate-shimmer-h"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 via-orange-500/25 to-maroon-500/20 animate-gradient-bg-1"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 via-rose-400/25 to-violet-400/20 animate-gradient-bg-2"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-maroon-500/15 via-orange-400/20 to-red-400/15 animate-shimmer-v"></div>
          {/* Color Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-red-400/35 via-pink-400/35 to-rose-400/35 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-orange-400/30 via-maroon-400/30 to-violet-400/30 rounded-full blur-3xl animate-float-medium"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-violet-400/30 to-red-400/30 rounded-full blur-3xl animate-float-slow"></div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow w-96 relative z-10 animate-form-slide" 
             style={{backgroundColor:"#fafafa", borderTop:"30px solid #d19ddc"}}>
          {/* LOGO */}
          <p className="text-center mb-6">
            <img
              src={logo}
              alt="CartsPoint Logo"
              className="mx-auto w-100 h-50 object-contain animate-logo-float" 
            />
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              placeholder="Full Name"
              className="w-full p-2 border rounded input-glow"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              placeholder="Email"
              className="w-full p-2 border rounded input-glow"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border rounded input-glow"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button className="w-full p-2 rounded-xl 
                            bg-[#d19ddc]/80 text-black 
                            font-bold italic text-lg
                            shadow-[0_8px_24px_rgba(75,65,77,0.35)]
                            backdrop-blur-md
                            hover:scale-105 transition-all duration-300 btn-glow-pulse">
              Register Cart
            </button>
          </form>

          <br/>
          <p className="text-sm mt-4 text-center link-glow hover:text-amber-50" 
             style={{color:"black",padding:"10px",backgroundColor:"#d19ddc", padding:"2px", borderLeft:"13px ridge black ",borderRight :"12px ridge black"}}>
            <i><b> Already have an account ? </b></i>
            <span 
              className="text-voilet-500 text-1xl text-bold cursor-pointer ml-1"
              onClick={() => navigate("/login")}
              style={{cursor:"pointer"}} >
              <i> Login </i>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
