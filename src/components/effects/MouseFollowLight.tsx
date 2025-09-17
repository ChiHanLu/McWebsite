'use client';

import { useEffect, useState } from 'react';

export default function MouseFollowLight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* 主要光源 */}
      <div
        className={`fixed pointer-events-none z-50 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: mousePosition.x - 100,
          top: mousePosition.y - 100,
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(82, 183, 136, 0.3) 0%, rgba(82, 183, 136, 0.1) 40%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(2px)',
          transform: 'translate3d(0, 0, 0)',
        }}
      />
      
      {/* 內層強光 */}
      <div
        className={`fixed pointer-events-none z-50 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: mousePosition.x - 50,
          top: mousePosition.y - 50,
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle, rgba(76, 175, 80, 0.4) 0%, rgba(76, 175, 80, 0.2) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(1px)',
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* 核心光點 */}
      <div
        className={`fixed pointer-events-none z-50 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: mousePosition.x - 15,
          top: mousePosition.y - 15,
          width: '30px',
          height: '30px',
          background: 'radial-gradient(circle, rgba(212, 184, 90, 0.6) 0%, rgba(212, 184, 90, 0.3) 60%, transparent 80%)',
          borderRadius: '50%',
          transform: 'translate3d(0, 0, 0)',
        }}
      />
    </>
  );
}