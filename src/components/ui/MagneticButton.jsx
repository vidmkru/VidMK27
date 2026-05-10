import React, { useRef, useState } from 'react';

export default function MagneticButton({ children, href, target, rel, className }) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const distance = 40;
    const dx = e.clientX - buttonCenterX;
    const dy = e.clientY - buttonCenterY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < distance) {
      const angle = Math.atan2(dy, dx);
      const moveX = Math.cos(angle) * (distance - dist) * 0.5;
      const moveY = Math.sin(angle) * (distance - dist) * 0.5;
      setPosition({ x: moveX, y: moveY });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <a
      ref={buttonRef}
      href={href}
      target={target}
      rel={rel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'transform 0.1s ease-out',
      }}
      className={className}
    >
      {children}
    </a>
  );
}