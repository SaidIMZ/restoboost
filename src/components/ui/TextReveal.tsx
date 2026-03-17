"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  splitBy?: "words" | "chars";
}

export default function TextReveal({
  children,
  className = "",
  as: Tag = "h2",
  delay = 0,
  splitBy = "words",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const units = splitBy === "words" ? children.split(" ") : children.split("");

  return (
    <Tag ref={ref} className={`${className}`} aria-label={children}>
      {units.map((unit, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotateX: -80, opacity: 0 }}
            animate={
              isInView
                ? {
                    y: "0%",
                    rotateX: 0,
                    opacity: 1,
                  }
                : { y: "110%", rotateX: -80, opacity: 0 }
            }
            transition={{
              duration: 0.7,
              delay: delay + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "bottom center" }}
          >
            {unit}
          </motion.span>
          {splitBy === "words" && i < units.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Tag>
  );
}
