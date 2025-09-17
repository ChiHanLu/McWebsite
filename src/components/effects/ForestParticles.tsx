'use client';

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speedX: number;
  speedY: number;
  color: string;
  type: 'leaf' | 'sparkle' | 'pollen';
}

export default function ForestParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const createParticle = (): Particle => {
      const types: ('leaf' | 'sparkle' | 'pollen')[] = ['leaf', 'sparkle', 'pollen'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      let color = '';
      switch (type) {
        case 'leaf':
          color = '#52B788';
          break;
        case 'sparkle':
          color = '#D4B85A';
          break;
        case 'pollen':
          color = '#FFE55C';
          break;
      }

      return {
        id: Math.random(),
        x: Math.random() * window.innerWidth,
        y: -20,
        size: Math.random() * 6 + 3,
        opacity: Math.random() * 0.6 + 0.2,
        speedX: (Math.random() - 0.5) * 2,
        speedY: Math.random() * 2 + 1,
        color,
        type,
      };
    };

    const initialParticles = Array.from({ length: 15 }, createParticle);
    setParticles(initialParticles);

    const animateParticles = () => {
      setParticles(prevParticles => {
        const updatedParticles = prevParticles.map(particle => ({
          ...particle,
          x: particle.x + particle.speedX,
          y: particle.y + particle.speedY,
          opacity: particle.y > window.innerHeight * 0.8 
            ? particle.opacity * 0.95 
            : particle.opacity,
        })).filter(particle => 
          particle.y < window.innerHeight + 50 && 
          particle.opacity > 0.1 &&
          particle.x > -50 && 
          particle.x < window.innerWidth + 50
        );

        // 添加新粒子
        while (updatedParticles.length < 15) {
          updatedParticles.push(createParticle());
        }

        return updatedParticles;
      });
    };

    const intervalId = setInterval(animateParticles, 100);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            boxShadow: particle.type === 'sparkle' 
              ? `0 0 ${particle.size * 2}px ${particle.color}` 
              : 'none',
            transform: particle.type === 'leaf' 
              ? `rotate(${particle.y * 2}deg)` 
              : 'none',
            transition: 'transform 0.1s ease-out',
          }}
        />
      ))}
    </div>
  );
}