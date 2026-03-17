"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";

const COLORS = ["#8B2252", "#D4A574", "#C9956B", "#6A1B3D", "#E8D5C0", "#22c55e", "#f59e0b"];

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  rotation: number;
  delay: number;
  xDrift: number;
  type: "square" | "circle" | "strip";
}

export default function Confetti({ active }: { active: boolean }) {
  const pieces = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: 30 + Math.random() * 40,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 6 + 4,
      rotation: Math.random() * 720 - 360,
      delay: Math.random() * 0.3,
      xDrift: (Math.random() - 0.5) * 200,
      type: (["square", "circle", "strip"] as const)[
        Math.floor(Math.random() * 3)
      ],
    }));
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 pointer-events-none z-[300]">
          {pieces.map((p) => (
            <motion.div
              key={p.id}
              initial={{
                left: `${p.x}%`,
                top: "40%",
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              animate={{
                top: "110%",
                left: `calc(${p.x}% + ${p.xDrift}px)`,
                rotate: p.rotation,
                opacity: [1, 1, 0],
                scale: [0, 1.2, 0.8],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 2.5,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute"
              style={{
                width: p.type === "strip" ? p.size * 0.4 : p.size,
                height: p.type === "strip" ? p.size * 2 : p.size,
                backgroundColor: p.color,
                borderRadius: p.type === "circle" ? "50%" : p.type === "strip" ? "1px" : "2px",
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
