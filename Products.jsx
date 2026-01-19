import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useShop } from "../context/ShopContext";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");
  const [price, setPrice] = useState("");
  const [cartShake, setCartShake] = useState(false);
  const [wishlistShake, setWishlistShake] = useState(false);
  const [loading, setLoading] = useState(true);
  const { addToCart, addToWishlist } = useShop();
  const cartIconRef = useRef(null);
  const wishlistIconRef = useRef(null);

  useEffect(() => {
    // QUICK LOADING - No artificial delay
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    createFlyingAnimation(product.thumbnail, cartIconRef.current, 'cart');
    setCartShake(true);
    setTimeout(() => setCartShake(false), 500); // Reduced from 800ms
    addToCart(product);
  };

  const handleAddToWishlist = (product, e) => {
    e.stopPropagation();
    createFlyingAnimation(product.thumbnail, wishlistIconRef.current, 'wishlist');
    setWishlistShake(true);
    setTimeout(() => setWishlistShake(false), 500); // Reduced from 800ms
    addToWishlist(product);
  };

  const createFlyingAnimation = (imageSrc, targetIcon, type) => {
    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      const flyingImg = img.cloneNode();
      flyingImg.style.cssText = `
        position: fixed;
        width: 60px;
        height: 60px;
        border-radius: 12px;
        object-fit: cover;
        z-index: 10000;
        pointer-events: none;
        box-shadow: 0 10px 30px rgba(209,157,220,0.6);
        ${type === 'cart' ? 'background: linear-gradient(45deg, #10b981, #059669)' : 'background: linear-gradient(45deg, #ec4899, #be185d)'};
        border: 2px solid ${type === 'cart' ? '#10b981' : '#ec4899'};
      `;
      
      document.body.appendChild(flyingImg);
      const rect = flyingImg.getBoundingClientRect();
      const targetRect = targetIcon.getBoundingClientRect();
      const startX = rect.left + rect.width / 2;
      const startY = rect.top + rect.height / 2;
      const endX = targetRect.left + targetRect.width / 2;
      const endY = targetRect.top + targetRect.height / 2;

      flyingImg.animate([
        { transform: `translate(${startX - rect.left}px, ${startY - rect.top}px) scale(1)`, opacity: 1 },
        { transform: `translate(${endX - rect.left}px, ${endY - rect.top}px) scale(0.3) rotate(360deg)`, opacity: 0 }
      ], {
        duration: 800, // Reduced from 1200ms
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }).onfinish = () => document.body.removeChild(flyingImg);
    };
  };

  const filtered = products
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category ? p.category === category : true)
    .filter(p => rating ? p.rating >= rating : true)
    .filter(p => price ? p.price <= price : true);

  const grouped = filtered.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    if (acc[item.category].length < 6) acc[item.category].push(item);
    return acc;
  }, {});

  if (loading) {
    return (
      <>
        <Navbar 
          search={search} 
          setSearch={setSearch}
          cartRef={cartIconRef}
          wishlistRef={wishlistIconRef}
          cartShake={cartShake}
          wishlistShake={wishlistShake}
        />
        <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] pt-24 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#D19DDC]/30 border-t-[#D19DDC] rounded-full animate-spin shadow-lg mx-auto mb-4"></div>
            <p className="text-white font-medium">Loading products...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar 
        search={search} 
        setSearch={setSearch}
        cartRef={cartIconRef}
        wishlistRef={wishlistIconRef}
        cartShake={cartShake}
        wishlistShake={wishlistShake}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1e] to-[#0f0f14] pt-24 overflow-hidden">
        <div className="fixed inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 flex min-h-[calc(100vh-6rem)]">
          <div style={{border:"3px solid white"}} className="w-64 p-6 bg-gradient-to-b from-[#1a1a22]/90 to-[#0f0f14]/90 backdrop-blur-xl border-r border-pink/50 space-y-6 shadow-2xl sticky top-24 h-[calc(100vh-6rem)]">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">🛍️ Filters</h2>
            <select onChange={(e) => setCategory(e.target.value)} className="w-full gradient-input">
              <option style={{color:"black"}}value="">All Categories</option>
              <option style={{color:"black"}} value="smartphones">📱 Phone</option>
              <option style={{color:"black"}} value="laptops">💻 Laptops</option>
              <option style={{color:"black"}} value="fragrances">💎 Fragrances</option>
            </select>
            <select onChange={(e) => setRating(e.target.value)} className="w-full gradient-input">
              <option  style={{color:"black"}} value="">⭐ Rating</option>
              <option style={{color:"black"}}  value="4">4★ & above</option>
              <option style={{color:"black"}} value="3">3★ & above</option>
            </select>
            <select onChange={(e) => setPrice(e.target.value)} className="w-full gradient-input">
              <option style={{color:"black"}} value="">💰 Price</option>
              <option style={{color:"black"}} value="500">Below ₹500</option>
              <option style={{color:"black"}} value="1000">Below ₹1000</option>
            </select>
          </div>

          <div className="flex-1 p-8 space-y-12 overflow-y-auto">
            {Object.keys(grouped).length === 0 ? (
              <div className="text-center py-20">
                <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center backdrop-blur-xl border-2 border-pink-400/30">
                  <span className="text-4xl">🔍</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">No products found</h2>
                <p className="text-gray-400 mb-8">Try changing your filters or search term</p>
              </div>
            ) : (
              Object.keys(grouped).map((cat, catIndex) => (
                <div key={cat} className="animate-fadeInUp" style={{animationDelay: `${catIndex * 100}ms`}}>
                  <h2 className="text-3xl font-black mb-8 relative inline-block group text-amber-50 drop-shadow-2xl">
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {grouped[cat].map((product, index) => (
                      <NavLink 
                        key={product.id} 
                        to={`/product/${product.id}`}
                        className="group relative gradient-card overflow-hidden rounded-3xl p-5 hover:scale-[1.03] hover:rotate-1 active:rotate-0 hover:shadow-[0_25px_50px_rgba(209,157,220,0.5)] hover:shadow-purple-500/30 hover:-translate-y-2 active:translate-y-0 transition-all duration-300 ease-out-back hover:border-purple-400/50 border hover:border-opacity-100"
                        style={{animationDelay: `${index * 100 + catIndex * 50}ms`}}
                      >
                        <div className="image-container mb-4 h-44 rounded-2xl overflow-hidden relative group">
                          <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:brightness-110" />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 -skew-x-12 animate-shimmer"></div>
                          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-cyan-500/30 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300 scale-110"></div>
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-black text-lg leading-tight line-clamp-2 bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent group-hover:from-pink-400 group-hover:to-purple-400 group-hover:scale-[1.02] transition-all duration-300">
                            {product.title}
                          </h3>
                          <div className="flex items-center gap-1">
                            <div className="flex text-yellow-400 text-sm">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5-Math.floor(product.rating))}</div>
                            <span className="font-bold text-green-400 text-xs">({product.rating})</span>
                          </div>
                          <div className="text-xl font-black bg-gradient-to-r from-[#D19DDC] via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg group-hover:scale-105 transition-transform duration-300">
                            ₹{product.price.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex gap-2 pt-4">
                          <button onClick={(e) => handleAddToCart(product, e)} className="gradient-btn-cart flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-2.5 px-3 rounded-lg shadow-xl hover:shadow-emerald-500/50 active:scale-95 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-1 text-xs">
                            🛒 Add
                          </button>
                          <button onClick={(e) => handleAddToWishlist(product, e)} className="gradient-btn-wishlist p-2.5 rounded-lg shadow-xl hover:shadow-pink-500/50 hover:scale-115 active:scale-95 transition-all duration-300 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white hover:rotate-12" title="Add to Wishlist">
                            ❤️
                          </button>
                        </div>
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 0% { transform: translateX(-100%) skewX(-12deg); } 100% { transform: translateX(150%) skewX(-12deg); } }
        .animate-fadeInUp { animation: fadeInUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both; }
        .gradient-card { background: linear-gradient(145deg, rgba(26,26,34,0.95) 0%, rgba(15,15,20,0.98) 50%, rgba(209,157,220,0.15) 100%); backdrop-filter: blur(20px); border: 1px solid rgba(209,157,220,0.2); transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1); }
        .gradient-input { background: linear-gradient(145deg, rgba(26,26,34,0.95) 0%, rgba(209,157,220,0.15) 100%); border: 1px solid rgba(209,157,220,0.4); backdrop-filter: blur(15px); padding: 14px 16px; border-radius: 20px; color: #f5f5f7; font-weight: 500; transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1); }
        .gradient-input:focus { outline: none; box-shadow: 0 0 0 4px rgba(209,157,220,0.3); transform: translateY(-2px); border-color: rgba(209,157,220,0.6); }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </>
  );
};

export default Products;