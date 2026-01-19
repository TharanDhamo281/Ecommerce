import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import EcommerceBannerSlider from "./EcommerceBannerSlider";
import EcommerceDashboard from "./EcommerceDashboard ";

// import Caro from "./Caro";
// import Caro from "./Caro";   // ✅ CORRECT IMPORT
const Home = () => {

  // //slider
  // const { products } = useAppContext();
  // const [featured, setFeatured] = useState([]);

  // useEffect(() => {
  //   if (Array.isArray(products)) {
  //     setFeatured(products.slice(0, 8)); // Your existing logic
  //   }
  // }, [products]);
//sliders
  return (
    <div className="bg-[#0F0F14] min-h-screen text-[#FAFAFA] px-6 py-16">
<Navbar></Navbar>
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4 mt-7">
          Shop Smarter with{" "}
          <span className="text-4xl font-bold bg-gradient-to-r from-pink-400  to-blue-500 bg-clip-text text-transparent drop-shadow-2xl "style={{marginBottom:"10px"}}>CartsPoint</span>
        </h1>
<br></br><br></br>
        <p className="text-white text-2xl mb-8 mb-3">
        🚚 Why Customers Love CartPoint..</p>
{/* <p className=" text-2xl p-2 mb-1">
✔ Fast & Secure Checkout
✔ Trusted Sellers & Brands
✔ Easy Returns & Refunds<br></br>
✔ 24/7 Customer Support
✔ Safe & Secure Payments</p>
        <br></br> */}

        <button className=" bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl font-semibold p-4 shadow-2xl hover:shadow-pink-500/25 transition-all hover:opacity-90">
          Shop Now
        </button>
      </div>
      

      {/* Products Preview */}
     
     
      {/* <div className="max-w-7xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {[1, 2, 3,4, 5, 6].map((item) => (
          <div
            key={item}
            className="border border-[#2A2A35] rounded-xl p-4 hover:border-[#D19DDC]"
          >
            <div className="h-40 bg-[#2A2A35] rounded-lg mb-4"></div>
            <h3 className="font-semibold mb-1">Product {item}</h3>
            <p className="text-gray-400 text-sm mb-2">
              Simple product description
            </p>
            <button className="text-[#D19DDC] hover:underline">
              View Details →
            </button>
          </div>
        ))}

      </div> */}
      {/* <div>
            <div className="home-container min-h-screen bg-gray-50"> {/* Light bg for e-com */}
      {/* 🔥 NEW: E-commerce Banner Carousel - Full-width hero */}
      
      
      {/* Your existing sections */}
    {/* Remove if redundant */}
      
      {/* <section className="py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
        </div> */} 
<EcommerceBannerSlider/>
<br></br>
<br></br>  


< EcommerceDashboard/>
<br></br>
<p></p>
<Footer/>
 </div>
  );
};

export default Home;
