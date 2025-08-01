import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
}

export default function AnimatedBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const initialParticles: Particle[] = [];
    for (let i = 0; i < 8; i++) {
      initialParticles.push({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 10,
        duration: Math.random() * 10 + 15,
      });
    }
    setParticles(initialParticles);

    const interval = setInterval(() => {
      setParticles(prev => {
        const newParticle: Particle = {
          id: Date.now(),
          x: Math.random() * 100,
          size: Math.random() * 3 + 1,
          delay: 0,
          duration: Math.random() * 10 + 15,
        };
        return [...prev.slice(-7), newParticle];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950" />
      
      {/* Animated Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="particle absolute"
          style={{
            width: `${particle.size * 3}px`,
            height: `${particle.size * 3}px`,
            left: `${particle.x}%`,
          }}
          initial={{ y: "100vh", opacity: 0, rotate: 0 }}
          animate={{ 
            y: "-100vh", 
            opacity: [0, 1, 1, 0],
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
            opacity: {
              times: [0, 0.1, 0.9, 1],
              duration: particle.duration
            }
          }}
        />
      ))}

      {/* Enhanced Geometric Shapes */}
      <motion.div
        className="geometric-shape w-24 h-24 top-20 left-10 opacity-40 rounded-lg"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="geometric-shape w-32 h-32 top-40 right-20 opacity-25 rounded-full"
        animate={{
          y: [0, -25, 0],
          rotate: [0, -180, -360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          delay: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="geometric-shape w-16 h-16 top-60 left-1/3 opacity-35 transform rotate-45"
        animate={{
          y: [0, -20, 0],
          rotate: [45, 225, 405],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="geometric-shape w-28 h-28 bottom-40 right-10 opacity-30 rounded-lg"
        animate={{
          y: [0, -35, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 9,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="geometric-shape w-20 h-20 bottom-20 left-20 opacity-40 rounded-full"
        animate={{
          y: [0, -28, 0],
          rotate: [0, -180, -360],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 7,
          delay: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Additional floating elements */}
      <motion.div
        className="geometric-shape w-12 h-12 top-1/3 left-1/4 opacity-20 rounded-full"
        animate={{
          y: [0, -15, 0],
          x: [0, 10, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 6,
          delay: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="geometric-shape w-14 h-14 bottom-1/3 right-1/4 opacity-25 rounded-lg"
        animate={{
          y: [0, -20, 0],
          x: [0, -15, 0],
          rotate: [0, -360],
        }}
        transition={{
          duration: 8,
          delay: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
