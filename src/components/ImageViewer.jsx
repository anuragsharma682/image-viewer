import React, { useState } from "react";
import "../App.css";

const ImageViewer = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="viewer-container">
      
      {/* Main Image */}
      <div className="main-image-container">
        <img
          src={images[currentIndex]}
          alt="Main"
          className="main-image"
        />
      </div>

      {/* Thumbnail Footer */}
      <div className="thumbnail-footer">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`thumb-${index}`}
            className={`thumbnail ${
              currentIndex === index ? "active" : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageViewer;