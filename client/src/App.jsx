import React, { useEffect, useRef, useState } from "react";

const App = () => {
  const [sliderX, setSliderX] = useState(100);
  const [bounds, setBounds] = useState({ min: 0, max: 0 });

  const gameWrapperRef = useRef(null);

  // get container bounds
  useEffect(() => {
    const rect = gameWrapperRef.current.getBoundingClientRect();
    setBounds({
      min: 0,
      max: rect.width - 100, // slider width
    });
  }, []);

  // keyboard movement
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "a") {
        setSliderX((prev) =>
          Math.max(bounds.min, prev - 10)
        );
      }

      if (e.key === "d") {
        setSliderX((prev) =>
          Math.min(bounds.max, prev + 10)
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [bounds]);

  return (
    <main>
      <div ref={gameWrapperRef} className="game-container">
        <div
          className="slider"
          style={{ transform: `translateX(${sliderX}px)` }}
        />
      </div>
    </main>
  );
};

export default App;
