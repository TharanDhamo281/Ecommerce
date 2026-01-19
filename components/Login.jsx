import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false); // ✅ SMOOTH TRANSITION

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // ✅ 4 SECOND ANIMATION → SMOOTH TRANSITION
    setTimeout(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser && storedUser.email === email && storedUser.password === password) {
        localStorage.setItem("isLoggedIn", true);
      }
      
      // ✅ START SMOOTH FADE OUT
      setIsTransitioning(true);
      
      // ✅ 500ms SMOOTH TRANSITION → Home
      setTimeout(() => {
        setIsLoading(false);
        setIsTransitioning(false);
        navigate("/home");
      }, 500);
    }, 4000);
  };

  // ✅ LOADING ANIMATION (SAME)
  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center relative overflow-hidden bg-black transition-all duration-500 ${
        isTransitioning ? 'animate-smooth-exit' : ''
      }`}>
        {/* 🌈 SAME BACKGROUND */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-violet-500/25 to-pink-500/20 animate-gradient-1"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 via-orange-500/25 to-maroon-500/20 animate-gradient-2"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400/15 via-violet-400/20 to-red-400/15 animate-gradient-3"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-maroon-500/15 via-orange-400/20 to-rose-400/15 animate-shimmer-main"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-red-400/30 via-pink-400/30 to-rose-400/30 rounded-full blur-3xl animate-float-1"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-orange-400/25 via-maroon-400/25 to-violet-400/25 rounded-full blur-3xl animate-float-2"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-violet-400/25 to-orange-400/25 rounded-full blur-3xl animate-float-3"></div>
        </div>

        <div className="relative z-10 text-center p-12 max-w-4xl mx-auto space-y-12">
          {/* 🛒 CENTRAL CART - SAME */}
          <div className="relative mx-auto w-44 h-44 animate-cart-ready">
            <div className="absolute inset-0 w-44 h-44 bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl shadow-2xl border-4 border-[#d19ddc]/70">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-8 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full shadow-lg"></div>
              <div className="absolute -bottom-8 left-6 w-12 h-12 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full shadow-lg border-4 border-gray-600"></div>
              <div className="absolute -bottom-8 right-6 w-12 h-12 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full shadow-lg border-4 border-gray-600"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#d19ddc]/30 to-pink-400/30 rounded-3xl blur-xl animate-pulse"></div>
            </div>
          </div>

          {/* 🛍️ SAME PRODUCT ANIMATIONS */}
          <div className="flex justify-around items-end gap-8 mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl shadow-xl animate-product-fly-1 flex items-center justify-center text-white font-bold">
              📱
            </div>
            <div className="w-18 h-18 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl shadow-xl animate-product-fly-2 flex items-center justify-center text-white font-bold -mt-16">
              💻
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl shadow-xl animate-product-fly-3 flex items-center justify-center text-white font-bold">
              💍
            </div>
          </div>

          <div className="space-y-4">
            <div className="w-80 h-4 bg-white/20 rounded-full mx-auto overflow-hidden shadow-xl">
              <div className="h-full bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 rounded-full shadow-lg animate-progress-1s"></div>
            </div>
            <div className="text-2xl font-black text-white drop-shadow-2xl bg-gradient-to-r from-[#d19ddc] to-pink-400 bg-clip-text text-transparent">
              Products Added! <span className="animate-pulse text-emerald-400">4s</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LOGIN FORM (UNCHANGED + SMOOTH ENTRY)
  return (
    <div className={`nav transition-all duration-500 ${isTransitioning ? 'animate-smooth-exit' : ''}`}>
      <div className="min-h-screen flex items-center justify-center 
                      shadow[0_8px_24px_rgba(75,65,77,0.35)]
                      backdrop-blur-md animate-page-enter"
           style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 40%, #d19ddc 80%, #16213e 100%)'}}>
        
        {/* SAME BACKGROUND EFFECTS */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/25 via-violet-500/30 to-pink-500/25 animate-shimmer-h"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 via-orange-500/25 to-maroon-500/20 animate-gradient-bg-1"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 via-rose-400/25 to-violet-400/20 animate-gradient-bg-2"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-maroon-500/15 via-orange-400/20 to-red-400/15 animate-shimmer-v"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-red-400/35 via-pink-400/35 to-rose-400/35 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-orange-400/30 via-maroon-400/30 to-violet-400/30 rounded-full blur-3xl animate-float-medium"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-violet-400/30 to-red-400/30 rounded-full blur-3xl animate-float-slow"></div>
        </div>

        {/* SAME FORM - NO CHANGES */}
        <div className="bg-white/95 p-10 rounded-3xl shadow-2xl w-96 relative z-20 backdrop-blur-xl border border-white/50 animate-form-float" 
             style={{backgroundColor:"#fafafa", borderTop:"40px solid #d19ddc"}}>
          
          <div className="logo-section text-center mb-10">
            <div className="running-logo-container mx-auto">
              <img 
                src={logo} 
                alt="CartsPoint Logo" 
                className="logo-main animate-running-man-2s" 
                style={{width:"350px", height:"100px"}}
              />
              <div className="running-shadow-large"></div>
              <div className="logo-trail-large"></div>
              <div className="speed-line-1-large"></div>
              <div className="speed-line-2-large"></div>
              <div className="speed-line-3-large"></div>
              <div className="dust-1-large"></div>
              <div className="dust-2-large"></div>
              <div className="dust-3-large"></div>
            </div>
            <h1 className="mt-6 text-3xl font-black bg-gradient-to-r from-[#d19ddc] via-pink-400 to-violet-400 bg-clip-text text-transparent drop-shadow-lg">
              Welcome Back! 🛒
            </h1>
          </div>
<br></br><br></br>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="📧 Email Address"
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-[#d19ddc] focus:outline-none focus:ring-4 focus:ring-[#d19ddc]/20 input-glow text-lg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="🔒 Password"
                className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-[#d19ddc] focus:outline-none focus:ring-4 focus:ring-[#d19ddc]/20 input-glow text-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#d19ddc] to-pink-500 text-white font-black text-xl shadow-2xl hover:shadow-[#d19ddc]/50 hover:scale-[1.02] active:scale-95 transition-all duration-300 btn-glow-pulse flex items-center justify-center gap-3"
            >
              <span>🚀 Login & Shop</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t-2 border-[#d19ddc]/30">
            <p className="text-sm text-center text-gray-700 font-medium">
              Don't have an account?{' '}
              <button 
                onClick={() => navigate("/register")}
                className="text-[#d19ddc] font-bold hover:text-pink-500 transition-all duration-300 hover:underline text-lg"
              >
                Register Now
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
