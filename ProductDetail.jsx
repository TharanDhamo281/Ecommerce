import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useShop } from "../context/ShopContext";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartShake, setCartShake] = useState(false);
  const [wishlistShake, setWishlistShake] = useState(false);
  const { addToCart, addToWishlist } = useShop();

  useEffect(() => {
    // QUICK LOADING - No artificial delay
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setCartShake(true);
    setTimeout(() => setCartShake(false), 500); // Reduced from 800ms
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
    setWishlistShake(true);
    setTimeout(() => setWishlistShake(false), 500); // Reduced from 800ms
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] pt-24 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#D19DDC]/30 border-t-[#D19DDC] rounded-full animate-spin shadow-lg mx-auto mb-4"></div>
            <p className="text-white font-medium">Loading product...</p>
          </div>
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] pt-24 flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl text-white mb-4">Product not found</h2>
            <button 
              onClick={() => navigate("/products")}
              className="bg-gradient-to-r from-[#D19DDC] to-pink-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition-all"
            >
              ← Back to Products
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar cartShake={cartShake} wishlistShake={wishlistShake} showSearch={false} />
      <div className="pt-24 min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-8 text-gray-400 cursor-pointer group hover:text-[#D19DDC] transition-all" onClick={() => navigate(-1)}>
            <span>← Back to Products</span>
            <div className="w-4 h-4 border-b-2 border-r-2 border-gray-400 group-hover:border-[#D19DDC] rotate-45 -rotate-45 group-hover:-rotate-45 transition-all ml-2"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <img src={product.thumbnail} alt={product.title} className="w-full h-96 rounded-3xl object-cover shadow-2xl group-hover:scale-105 transition-all duration-500 cursor-zoom-in" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
              <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full animate-ping opacity-75"></div>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent mb-4 leading-tight">
                  {product.title}
                </h1>
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-yellow-400 text-xl">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5-Math.floor(product.rating))}</div>
                  <span className="text-xl font-bold text-green-400">({product.rating})</span>
                  <span className="text-sm text-gray-400">|{product.brand}</span>
                </div>
              </div>

              <div className="text-5xl font-black bg-gradient-to-r from-[#D19DDC] via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl mb-8">
                ₹{product.price.toLocaleString()}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">{product.description}</p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <button onClick={handleAddToCart} className="group bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-black text-xl py-5 px-8 rounded-2xl shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden">
                  <span className="flex items-center gap-3">🛒 Add to Cart <div className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping ml-2"></div></span>
                </button>
                <button onClick={handleAddToWishlist} className="group bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-black text-xl py-5 px-8 rounded-2xl shadow-2xl hover:shadow-pink-500/50 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden">
                  <span className="flex items-center gap-3">❤️ Wishlist <div className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping ml-2"></div></span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <span className="text-gray-400">Category:</span>
                  <span className="font-semibold text-white capitalize">{product.category}</span>
                </div>
                <div className="space-y-2">
                  <span className="text-gray-400">Stock:</span>
                  <span className={`font-semibold ${product.stock > 10 ? 'text-emerald-400' : 'text-orange-400'}`}>{product.stock} available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;