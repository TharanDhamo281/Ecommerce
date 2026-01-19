import React from "react";
import Carousel from "../components/Carousel";

const Caro = () => {
  return (
    <div style={{width:"400px", height: "600px", position: "relative" }}>
      <Carousel
        baseWidth={300}
        autoplay={true}
        autoplayDelay={3000}
        pauseOnHover={true}
        loop={true}
        round={false}
      />
    </div>
  );
};

export default Caro;
