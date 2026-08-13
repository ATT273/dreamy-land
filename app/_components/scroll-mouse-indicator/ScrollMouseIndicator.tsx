"use client";

import { Mouse } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollMouseIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-1/2 -translate-1/2 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <Mouse className="opacity-50 animate-bounce text-white size-10" />
    </div>
  );
};

export default ScrollMouseIndicator;
