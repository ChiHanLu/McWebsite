'use client';

import { useEffect, useState } from 'react';

export default function BackgroundAnimations() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 漸變背景動畫 */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(82, 183, 136, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(76, 175, 80, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(212, 184, 90, 0.05) 0%, transparent 50%)
          `,
          transform: `rotate(${time * 0.1}deg)`,
          transition: 'transform 0.1s ease-out',
        }}
      />

      {/* 森林樹影效果 */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${i * 15 + 5}%`,
              top: '20%',
              width: '2px',
              height: '60%',
              background: `linear-gradient(to bottom, 
                rgba(27, 67, 50, 0.3) 0%, 
                rgba(27, 67, 50, 0.1) 50%, 
                transparent 100%)`,
              transform: `
                skewX(${Math.sin(time * 0.02 + i) * 2}deg) 
                translateY(${Math.sin(time * 0.03 + i) * 5}px)
              `,
              transformOrigin: 'bottom',
              transition: 'transform 0.1s ease-out',
            }}
          />
        ))}
      </div>

      {/* 光斑效果 */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${20 + i * 20}%`,
              top: `${30 + Math.sin(time * 0.02 + i) * 10}%`,
              width: `${80 + Math.cos(time * 0.03 + i) * 20}px`,
              height: `${80 + Math.cos(time * 0.03 + i) * 20}px`,
              background: `radial-gradient(circle, 
                rgba(212, 184, 90, 0.2) 0%, 
                rgba(212, 184, 90, 0.1) 50%, 
                transparent 70%)`,
              filter: 'blur(3px)',
              transform: `
                scale(${1 + Math.sin(time * 0.02 + i) * 0.2})
                translateX(${Math.cos(time * 0.01 + i) * 20}px)
              `,
              transition: 'transform 0.1s ease-out',
            }}
          />
        ))}
      </div>

      {/* 網格線動畫 */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(27, 67, 50, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(27, 67, 50, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: `
            translateX(${Math.sin(time * 0.01) * 10}px)
            translateY(${Math.cos(time * 0.01) * 10}px)
          `,
          transition: 'transform 0.1s ease-out',
        }}
      />
    </div>
  );
}