import React, { useRef, useState } from "react";

export default function MagneticButton({ children, onClick, variant = "primary", className = "" }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
      Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
    );
    
    const magneticRadius = 40;
    
    if (distance < magneticRadius) {
      const angle = Math.atan2(e.clientY - buttonCenterY, e.clientX - buttonCenterX);
      const strength = (magneticRadius - distance) / magneticRadius * 15;
      
      setPosition({
        x: Math.cos(angle) * strength,
        y: Math.sin(angle) * strength,
      });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseClasses = {
    primary: "bg-primary text-black hover:bg-white",
    secondary: "border border-white/40 text-white hover:bg-white/10",
  };

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: "transform 0.1s ease-out",
      }}
      className={`font-bold text-base px-12 py-4 rounded-full uppercase tracking-wider transition-colors ${baseClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}