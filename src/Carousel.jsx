import React, { useState } from "react";

const Carousel = () => {
  const [index, setIndex] = useState(0);

  const images = [
    {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      alt: "Mountain valley at sunrise",
    },
    {
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
      alt: "Starry night sky over snowy peaks",
    },
    {
      src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
      alt: "Misty forest hills in the morning",
    },
  ];

  const handlePrev = () => {
    setIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  if (images.length === 0) {
    return <p>No images to display.</p>;
  }

  const currentImage = images[index];

  return (
    <div>
      <h1>Carousel</h1>
      <div>
        <button type="button" onClick={handlePrev}>
          Prev
        </button>
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          style={{ width: "400px", height: "250px", objectFit: "cover" }}
        />
        <button type="button" onClick={handleNext}>
          Next
        </button>
      </div>
      <p>
        Slide {index + 1} of {images.length}
      </p>
    </div>
  );
};

export default Carousel;