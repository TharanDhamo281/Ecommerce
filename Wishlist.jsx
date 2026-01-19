import { useShop } from "../context/ShopContext";
import Navbar from "../components/Navbar";
import { NavLink } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";  // ✅ FIXED IMPORT

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useShop();

  const handleAddToCartFromWishlist = (item) => {
    addToCart(item);
  };

  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-black mb-16 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl text-center">
            ❤️ Wishlist ({wishlist.length})
          </h1>
          
          {wishlist.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-3xl flex items-center justify-center backdrop-blur-xl border-2 border-pink-400/30">
                <FaHeart className="text-4xl text-pink-400" />  {/* ✅ Now works */}
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Your wishlist is empty</h2>
              <NavLink 
                to="/products" 
                className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-black text-xl py-4 px-8 rounded-2xl shadow-2xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300"
              >
                🛍️ Start Shopping
              </NavLink>
            </div>
          ) : (
            <div className="space-y-6">
              {wishlist.map((item, i) => (
                <div key={i} className="gradient-card p-8 rounded-3xl border-2 border-pink-400/30 backdrop-blur-xl hover:shadow-[0_20px_60px_rgba(236,72,153,0.4)] transition-all duration-500 group">
                  <div className="flex items-start gap-6">
                    <img src={item.thumbnail} alt={item.title} className="w-28 h-28 rounded-2xl object-cover shadow-2xl flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pink-400 transition-colors line-clamp-2">{item.title}</h3>
                      <p className="text-gray-400 mb-2 text-sm">⭐ {item.rating} | {item.brand}</p>
                      <p className="text-green-400 font-bold text-2xl mb-4">₹{item.price.toLocaleString()}</p>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{item.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span>Stock: <span className={`font-bold ${item.stock > 10 ? 'text-emerald-400' : 'text-orange-400'}`}>{item.stock}</span></span>
                        <span>Category: <span className="font-semibold capitalize">{item.category}</span></span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3 ml-auto">
                      <button 
                        onClick={() => handleAddToCartFromWishlist(item)}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold px-8 py-3 rounded-xl shadow-xl hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300"
                      >
                        🛒 Move to Cart
                      </button>
                      <button 
                        onClick={() => removeFromWishlist(item.id)}
                        className="text-red-400 hover:text-red-300 font-bold px-8 py-3 rounded-xl hover:bg-red-500/20 transition-all shadow-lg hover:shadow-red-500/30"
                      >
                        × Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .gradient-card {
          background: linear-gradient(145deg, rgba(26,26,34,0.95) 0%, rgba(15,15,20,0.98) 50%, rgba(209,157,220,0.15) 100%);
          backdrop-filter: blur(20px);
        }
        .line-clamp-2 { 
          display: -webkit-box; 
          -webkit-line-clamp: 2; 
          -webkit-box-orient: vertical; 
          overflow: hidden; 
        }
        .line-clamp-3 { 
          display: -webkit-box; 
          -webkit-line-clamp: 3; 
          -webkit-box-orient: vertical; 
          overflow: hidden; 
        }
      `}</style>
    </>
  );
};

export default Wishlist;
