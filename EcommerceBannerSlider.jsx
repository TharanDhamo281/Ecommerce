import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ✅ Images DIRECTLY inside code (NO assets, NO imports)
const banners = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80",
    title: "Summer Sale Up to 70% Off!",
    subtitle: "Shop now and save big on top brands",
    cta: "Shop Now",
  },
  {
  id: 2,
  image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=1080&fit=crop&auto=format",
  title: "New Arrivals",
  subtitle: "Discover the latest trends in fashion",
  cta: "Explore",
},

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1920&q=80",
    title: "Gadgets & Tech",
    subtitle: "Best deals on smartphones and more",
    cta: "View Deals",
  },
  {
  id: 4,
  image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop&auto=format",
  title: "Home Essentials",
  subtitle: "Everything for your perfect home",
  cta: "Shop Home",
},

  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80",
    title: "Beauty Deals",
    subtitle: "Glow up with premium skincare",
    cta: "Buy Now",
  },
];

export default function EcommerceBannerSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <div style={{ width: "100%" ,borderRadius:"20px"}} className="p-3 mt-6 mb-3 mr-3 ">
      <Slider {...settings}>
        {banners.map((banner) => (
          <div key={banner.id}>
            <div
              style={{
                height: "70vh",
                backgroundImage: `url(${banner.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
              }}
            >
              {/* Dark overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,0.45)",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: "5%",
                }}
              >
                {/* Content */}
                <div style={{ color: "#fff", maxWidth: "520px" }}>
                  <h2
                    style={{
                      fontSize: "3rem",
                      fontWeight: "bold",
                      marginBottom: "12px",
                    }}
                  >
                    {banner.title}
                  </h2>

                  <p style={{ fontSize: "1.25rem", marginBottom: "20px" }}>
                    {banner.subtitle}
                  </p>

                  <button
                    style={{
                      backgroundColor: "#FFD814",
                      color: "#000",
                      padding: "12px 28px",
                      borderRadius: "6px",
                      fontSize: "1rem",
                      fontWeight: "bold",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {banner.cta}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
