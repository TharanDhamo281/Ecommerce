import { useShop } from "../context/ShopContext";
import Navbar from "../components/Navbar";
// TOP OF Cart.jsx - ADD THESE IMPORTS:
import { NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
const Cart = () => {
  const { cart, removeFromCart } = useShop();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-black mb-16 bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-2xl text-center">
            🛒 Shopping Cart ({cart.length})
          </h1>
          
          {cart.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-3xl flex items-center justify-center backdrop-blur-xl border-2 border-emerald-400/30">
                <FaShoppingCart className="text-4xl text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
              <NavLink to="/products" className="inline-block bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-black text-xl py-4 px-8 rounded-2xl shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300">
                🛍️ Start Shopping
              </NavLink>
            </div>
          ) : (
            <>
              <div className="space-y-6 mb-12">
                {cart.map((item, i) => (
                  <div key={i} className="gradient-card p-8 rounded-3xl border-2 border-emerald-400/30 backdrop-blur-xl hover:shadow-[0_20px_60px_rgba(16,185,129,0.4)] transition-all duration-500 group">
                    <div className="flex items-start gap-6">
                      <img src={item.thumbnail} alt={item.title} className="w-28 h-28 rounded-2xl object-cover shadow-2xl flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors line-clamp-2">{item.title}</h3>
                        <p className="text-gray-400 mb-2 text-sm">⭐ {item.rating} | {item.brand}</p>
                        <p className="text-green-400 font-bold text-2xl mb-4">₹{item.price.toLocaleString()}</p>
                        <p className="text-gray-300 text-sm mb-4 line-clamp-3">{item.description}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <span>Stock: <span className={`font-bold ${item.stock > 10 ? 'text-emerald-400' : 'text-orange-400'}`}>{item.stock}</span></span>
                          <span>Category: <span className="font-semibold capitalize">{item.category}</span></span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-300 font-bold px-6 py-3 rounded-xl hover:bg-red-500/20 transition-all ml-auto shadow-lg hover:shadow-red-500/30"
                      >
                        × Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 backdrop-blur-xl border border-emerald-400/30 rounded-3xl p-8">
                <div className="flex justify-between items-center text-2xl mb-8">
                  <span className="font-bold text-white">Total:</span>
                  <span className="font-black bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent text-4xl drop-shadow-2xl">
                    ₹{total.toLocaleString()}
                  </span>
                </div>
                <button className=" bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-black text-2xl py-6 px-5 rounded-3xl shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-4 mx-auto">
                  🚀 Proceed to Buy Now
                  <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out; }
        .gradient-card {
          background: linear-gradient(145deg, rgba(26,26,34,0.95) 0%, rgba(15,15,20,0.98) 50%, rgba(209,157,220,0.15) 100%);
          backdrop-filter: blur(20px);
        }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </>
  );
};

export default Cart;
